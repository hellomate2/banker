"""Turn the as-filed rows into one tidy panel: pick the right revenue line for each kind of company, repair unit errors, blank what can't be repaired.
Every rule looks only at the filing itself or at the same company's earlier filings."""
from pathlib import Path
import numpy as np, pandas as pd
ROOT = Path(__file__).parent.parent / 'cache'
CONTRACT = ('RevenueFromContractWithCustomerExcludingAssessedTax', 'RevenueFromContractWithCustomerIncludingAssessedTax', 'SalesRevenueNet')
UTIL = ('RegulatedAndUnregulatedOperatingRevenue', 'RegulatedOperatingRevenue', 'ElectricUtilityRevenue', 'UtilityRevenue', 'OilAndGasRevenue', 'HealthCareOrganizationRevenue', 'RealEstateRevenueNet', 'RevenueMineralSales', 'FinancialServicesRevenue', 'OtherSalesRevenueNet')
def col(d, k): return pd.to_numeric(d[k], errors='coerce') if k in d else pd.Series(np.nan, index=d.index)
def first(d, pre, tags):
    s = pd.Series(np.nan, index=d.index)
    for t in tags: s = s.fillna(col(d, pre + t))
    return s
def candidates(d, pre):
    g = lambda t: col(d, pre + t); pos = lambda s: s.where(s > 0)
    lease = pos(g('OperatingLeaseLeaseIncome')).fillna(pos(g('OperatingLeasesIncomeStatementLeaseRevenue'))).fillna(pos(g('LeaseIncome')))
    con = pos(g(CONTRACT[0])).fillna(pos(g(CONTRACT[2]))).fillna(pos(g(CONTRACT[1])));   # net of sales taxes first: tobacco and beer report both
    nii = g('InterestIncomeExpenseNet').fillna(g('InterestAndDividendIncomeOperating') - g('InterestExpense'))
    goods = pos(g('SalesRevenueGoodsNet')); svc = pos(g('SalesRevenueServicesNet'))
    return pd.DataFrame({'net': pos(g('RevenuesNetOfInterestExpense')), 'spread': pos(nii + g('NoninterestIncome')), 'total': pos(g('Revenues')), 'contract': con,
        'lease': pd.concat([con.fillna(0) + lease.where(con.fillna(0) < .6 * lease, 0), lease], axis=1).max(axis=1).where(lease.notna()), 'premium': (pos(g('PremiumsEarnedNet')) + g('NetInvestmentIncome').fillna(0) + g('InsuranceCommissionsAndFees').fillna(0)).pipe(pos),
        'goods': goods.fillna(0).add(svc.fillna(0)).where(goods.notna() | svc.notna()), 'industry': pd.concat([pos(g(t)) for t in UTIL], axis=1).max(axis=1), 'gross': pos(g('InterestAndDividendIncomeOperating') + g('NoninterestIncome').fillna(0))}, index=d.index)
def revenue(d, sic):
    c, q = candidates(d, 'c_'), candidates(d, 'p_'); pick = pd.Series(None, index=d.index, dtype=object)
    bank = sic.between(6000, 6199); broker = sic.between(6210, 6299); ins = sic.between(6300, 6399); prop = sic.between(6500, 6799)
    def take(mask, k): m = mask & pick.isna() & c[k].notna(); pick[m] = k
    # a 'total' far above contract revenue and above the company's whole balance sheet is a typo in the filing (IonQ, fiscal 2022)
    typo = (c.total > 30 * c.contract) & (c.total > col(d, 'c_Assets')) & (c.contract > 0) & ~sic.between(6000, 6799); c.loc[typo, 'total'] = np.nan
    # banks and brokers: the headline is revenue after interest expense
    take(bank | broker, 'net'); take(bank, 'spread'); take(broker & c.total.isna(), 'spread')
    # insurers: 'Revenues' is the total. Contract revenue is only their fee business
    take(ins & ~(c.total < .5 * c.premium), 'total'); take(ins, 'premium')
    # everyone else: if the filing's own costs + operating income pin the total down, use the line that matches
    imp = (col(d, 'c_CostsAndExpenses') + col(d, 'c_OperatingIncomeLoss')).fillna(col(d, 'c_GrossProfit') + first(d, 'c_', ('CostOfRevenue', 'CostOfGoodsAndServicesSold', 'CostOfGoodsSold')))
    W = c[['total', 'contract', 'goods', 'industry', 'lease']]; gap = W.sub(imp, axis=0).abs().div(imp.where(imp > 0), axis=0); gap = gap.where(W.ge(.5 * W.max(axis=1), axis=0)); best = gap.min(axis=1); hit = best < .02
    pick[pick.isna() & hit] = gap[hit].idxmin(axis=1).reindex(pick.index)[pick.isna() & hit]
    # property: rent sits outside contract revenue, so a lone contract figure is too small
    take(prop & c.total.isna(), 'lease')
    # the named industry line only counts for that industry (a cruise line's 'oil and gas revenue' is a side business)
    own = sic.between(4900, 4999) | sic.between(1300, 1399) | sic.between(8000, 8099) | sic.between(6500, 6799) | sic.between(6100, 6299) | (sic == 1000); c.loc[~own, 'industry'] = np.nan
    big = c.contract > c.total; take(big | c.total.isna(), 'contract'); take(c.total.notna(), 'total'); take(c.net.notna(), 'net')
    for k in ('industry', 'goods', 'premium', 'spread', 'gross', 'lease'): take(c[k].notna(), k)
    # a pick under half of what costs + operating income imply is a sub-line: use the implied total
    got = pd.Series(np.where(pick.notna(), c.values[np.arange(len(d)), np.maximum(c.columns.get_indexer(pick.fillna('net')), 0)], np.nan), d.index)
    ce = col(d, 'c_CostsAndExpenses') + col(d, 'c_OperatingIncomeLoss'); pe = col(d, 'p_CostsAndExpenses') + col(d, 'p_OperatingIncomeLoss'); fin = sic.between(6000, 6499)
    low = ~fin & (ce > 0) & ~(got >= .5 * ce); c['implied'], q['implied'] = ce, pe.where(pe > 0); pick[low] = 'implied'
    # bank with only a fee or partial line: no honest total can be built, so show none
    j = c.columns.get_indexer(pick.fillna('net')); i = np.arange(len(d)); ok = pick.notna().values
    r, rp = pd.Series(np.where(ok, c.values[i, j], np.nan), d.index), pd.Series(np.where(ok, q.values[i, j], np.nan), d.index)
    A = col(d, 'c_Assets'); part = ((broker | bank) & pick.isin(['industry', 'contract']) & (r < .005 * A)) | (bank & (r < .015 * A) & pick.isin(['total', 'contract', 'goods', 'industry'])) | (bank & pick.eq('contract') & (r < .1 * A)) | (ins & pick.eq('contract') & (r < .1 * A))
    r[part] = np.nan; rp[part] = np.nan; pick[part] = 'partial'
    rp = rp.where((rp > r / 300) & (rp < r * 300) | r.isna())
    return r, rp, pick
KS = np.array([0, -3, -6, -9, 3, 6, 9])
def floats(d, eq, ni, sic):
    """Public float in the right units. Tries each power of 1000 and keeps the one that best fits the implied share price, the size of the balance sheet
    and the company's own three earlier floats. Each clue's penalty is capped, so one bad share count can't decide it. Unchanged unless clearly beaten."""
    v = col(d, 'c_EntityPublicFloat').where(lambda s: s > 0).values.astype(float); cover = col(d, 'c_EntityCommonStockSharesOutstanding').values.astype(float); dil = col(d, 'c_WeightedAverageNumberOfDilutedSharesOutstanding').values.astype(float)
    at = np.maximum(col(d, 'c_Assets').values.astype(float), 1e6); sick = ((eq <= 0) | (ni < -.15 * at)).values; heavy = (sic.between(6000, 6799) | sic.between(4900, 4999)).values; cik = d.cik.values; out = np.full(len(d), np.nan); kk = np.zeros(len(d), int); hist = []; last = None
    lv = np.log10(v); cover, dil = (np.log10(np.where(q > 0, q, np.nan)) for q in (cover, dil)); at = np.log10(at); cl = [(cover, 1.2, .7, 3), (dil, 1.2, .7, 3), (at, -.2, .65, 14)]
    pr = lambda x, mu, sd, cap: np.nan_to_num(np.minimum(((x - mu) / sd) ** 2 / 2, cap))
    for i in range(len(d)):   # in filing order, so each float is judged only by the ones before it
        if cik[i] != last: hist = []; last = cik[i]
        if not v[i] > 0: continue
        pen = np.where(KS == 0, 0., 2.5) + (np.abs(KS) > 6)
        cl[2] = (at, -.5, .45, 14) if heavy[i] else (at, -.2, .65, 14)   # banks, insurers, property and utilities rarely trade far from book
        for ref, mu, sd, cap in cl: pen += pr(lv[i] + KS - ref[i], mu, sd, cap)
        if hist: pen += pr(lv[i] + KS - np.median(hist[-3:]), 0, .4, 9)
        # scaling needs proof. Up: the company's own unrepaired floats, or an implied share price under a cent. Down: a float over 15x assets (4x for asset-heavy businesses)
        near = hist and abs(lv[i] + KS[KS > 0][:, None] - np.array(hist[-3:])[None]).min(1) < .4
        price = lv[i] - np.fmax(cover[i], dil[i]) if max(np.nan_to_num(cover[i]), np.nan_to_num(dil[i])) > 0 else 0
        if not (np.any(near) or (price < -2 and not sick[i] and v[i] < 5e6)): pen[KS > 0] += 30
        pen[(KS > 0) & (lv[i] + KS - at[i] > .85)] += 30   # and never to more than 7x assets
        if lv[i] - at[i] < (.6 if heavy[i] else 1.18): pen[KS < 0] += 30
        b = int(pen.argmin()); x = lv[i] + KS[b]
        # still impossible after the best shift: over $6T, or 1000x away from assets with no history to back it
        if x > 12.78 or (abs(x - at[i]) > 3 and not (hist and abs(x - np.median(hist[-3:])) < 1)): kk[i] = 99; continue
        # a figure still under 0.1% of assets, or an unproven one the evidence wanted to rescale, stays but isn't used as history
        out[i] = v[i] * 10. ** KS[b]; kk[i] = KS[b]
        if x - at[i] > -2.5: hist.append(x)
    return pd.Series(out, d.index), pd.Series(kk, d.index)
def tidy(d, sic):
    d = d.sort_values(['cik', 'filed']).copy(); sic = sic.reindex(d.index); p = d.reindex(columns=['cik', 'end', 'filed', 'acc', 'ntags', 'pe', 'trust', 'age', 'qlag']); P = pd.DataFrame(index=d.index)
    S = {'ni': ('NetIncomeLoss', 'ProfitLoss'), 'cogs': ('CostOfRevenue', 'CostOfGoodsAndServicesSold', 'CostOfGoodsSold'), 'cfo': ('NetCashProvidedByUsedInOperatingActivities', 'NetCashProvidedByUsedInOperatingActivitiesContinuingOperations'),
        'sga': ('SellingGeneralAndAdministrativeExpense', 'GeneralAndAdministrativeExpense'), 'dep': ('DepreciationDepletionAndAmortization', 'DepreciationAmortizationAndAccretionNet', 'DepreciationAndAmortization', 'Depreciation'),
        'sbc': ('ShareBasedCompensation',), 'gwimp': ('GoodwillImpairmentLoss',), 'imp': ('AssetImpairmentCharges', 'ImpairmentOfLongLivedAssetsHeldForUse'), 'at': ('Assets',), 'act': ('AssetsCurrent',), 'lct': ('LiabilitiesCurrent',), 'eq': ('StockholdersEquity', 'StockholdersEquityIncludingPortionAttributableToNoncontrollingInterest'),
        'rec': ('AccountsReceivableNetCurrent', 'ReceivablesNetCurrent', 'AccountsAndOtherReceivablesNetCurrent', 'AccountsNotesAndLoansReceivableNetCurrent'), 'inv': ('InventoryNet',), 'ppe': ('PropertyPlantAndEquipmentNet',), 'cash': ('CashAndCashEquivalentsAtCarryingValue', 'CashCashEquivalentsRestrictedCashAndRestrictedCashEquivalents'),
        're': ('RetainedEarningsAccumulatedDeficit',), 'gw': ('Goodwill',), 'intan': ('IntangibleAssetsNetExcludingGoodwill',), 'acq': ('PaymentsToAcquireBusinessesNetOfCashAcquired',), 'issue': ('ProceedsFromIssuanceOfCommonStock',), 'shares': ('WeightedAverageNumberOfDilutedSharesOutstanding',),
        'va': ('DeferredTaxAssetsValuationAllowance',), 'defrev': ('ContractWithCustomerLiabilityCurrent', 'DeferredRevenueCurrent'), 'unbilled': ('ContractWithCustomerAssetNetCurrent', 'UnbilledReceivablesCurrent'), 'allow': ('AllowanceForDoubtfulAccountsReceivableCurrent',), 'mi': ('MinorityInterest',), 'tax': ('IncomeTaxExpenseBenefit',), 'liab': ('Liabilities',), 'utb': ('UnrecognizedTaxBenefits',), 'fin': ('NetCashProvidedByUsedInFinancingActivities',), 'opinc': ('OperatingIncomeLoss',), 'restr': ('RestructuringCharges',), 'intexp': ('InterestExpense',)}
    for k, t in S.items(): p[k] = first(d, 'c_', t); P[k] = first(d, 'p_', t)
    p['rev'], P['rev'], p['revsrc'] = revenue(d, sic)
    # assets must agree with the other side of the balance sheet; if they don't, trust the side nearest last year
    ls = col(d, 'c_LiabilitiesAndStockholdersEquity'); off = (p['at'] / ls - 1).abs() > .02; near = (np.log(ls / P['at'])).abs() < (np.log(p['at'] / P['at'])).abs(); p['at_fix'] = off & near; p.loc[p.at_fix, 'at'] = ls
    for q in (p, P): q['gp'] = first(d, 'c_' if q is p else 'p_', ('GrossProfit',)).fillna(q.rev - q.cogs); q['lt'] = q.liab.fillna(q['at'] - q['eq'])
    # one line item typed in the wrong units: 300x away from last year's figure in the same filing while total assets are not
    p['unit_fix'] = 0
    jump = np.log10(p['at'] / P['at']).abs()
    for k in ('ni', 'rev', 'cfo', 'rec', 'inv', 'gp', 'cogs', 'sbc', 'gw', 're', 'ppe', 'cash', 'lt', 'eq', 'sga', 'dep'):
        a, b = p[k].abs(), P[k].abs(); L = np.log10(a.where(a > 0) / b.where(b > 0)); wrong = (L.sub(L.round()).abs() < .35) & (L.abs().round().isin([3, 6])) & (jump < 1)
        hi = wrong & (L > 0) & (a > 3 * p['at']); hj = wrong & (L < 0) & (b > 3 * P['at']); p.loc[hi, k] = p.loc[hi, k] / 10 ** L[hi].round(); P.loc[hj, k] = P.loc[hj, k] / 10 ** (-L[hj].round()); p['unit_fix'] += (hi | hj)
        # nothing on a balance sheet can exceed total assets by this much
        if k in ('rec', 'inv', 'gw', 'ppe', 'cash'):
            x = p[k] > 1.05 * p['at']; p.loc[x, k] = np.nan; p['unit_fix'] += x; P.loc[P[k] > 1.05 * P['at'], k] = np.nan
    # flows that dwarf total assets were typed in thousands or millions too many: step down by 1000 until they fit
    for k, lim in (('rev', 200), ('ni', 20), ('cfo', 20)):
        for q in (p, P):
            for _ in range(3): x = q[k].abs() > lim * q['at']; q.loc[x, k] /= 1000; p['unit_fix'] += x if q is p else 0
    p['float'], p['float_k'] = floats(d, p['eq'], p.ni, sic); p['float_raw'] = col(d, 'c_EntityPublicFloat')
    for k in ('q4_rev', 'q9_rev', 'q4p_rev', 'q9p_rev', 'q4_ni', 'q9_ni', 'q4p_ni', 'q9p_ni', 'rec3'): p[k] = col(d, k)
    for k in ('NetIncomeLoss', 'Assets', 'StockholdersEquity', 'RetainedEarningsAccumulatedDeficit', 'NetCashProvidedByUsedInOperatingActivities'): p['o_' + k] = col(d, 'o_' + k); p['pp_' + k] = col(d, 'p_' + k)
    return p, P
