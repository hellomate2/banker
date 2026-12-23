"""Every reported value of ~110 line items per company, with the filing it came from (companyfacts API).
Frames only keep the latest value for a period. This keeps them all, so features can use what the original 10-K said."""
import gzip, json, time
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import pandas as pd, requests
from fetch_frames import throttle, UA, S, FLOW, INST
ROOT = Path(__file__).parent.parent / 'cache'; OUT = ROOT / 'facts'
MORE = '''RevenuesNetOfInterestExpense InterestAndDividendIncomeOperating InterestExpense InterestIncomeExpenseNet NoninterestIncome NoninterestExpense
PremiumsEarnedNet NetInvestmentIncome RealEstateRevenueNet OperatingLeasesIncomeStatementLeaseRevenue OperatingLeaseLeaseIncome LeaseIncome SalesRevenueServicesNet
HealthCareOrganizationRevenue OilAndGasRevenue ElectricUtilityRevenue RegulatedAndUnregulatedOperatingRevenue RegulatedOperatingRevenue UtilityRevenue
RevenueMineralSales BrokerageCommissionsRevenue InvestmentBankingRevenue RevenueFromRelatedParties CostsAndExpenses BenefitsLossesAndExpenses
InterestAndFeeIncomeLoansAndLeases InterestExpenseOperating ProvisionForLoanAndLeaseLosses ProvisionForLoanLeaseAndOtherLosses
InsuranceCommissionsAndFees RevenuesExcludingInterestAndDividends GainLossOnInvestments InterestAndOtherIncome OtherSalesRevenueNet FinancialServicesRevenue
IncomeTaxExpenseBenefit IncomeTaxesPaidNet IncomeTaxesPaid ResearchAndDevelopmentExpense RestructuringCharges AssetImpairmentCharges
PaymentsToAcquireBusinessesNetOfCashAcquired PaymentsForRepurchaseOfCommonStock ProceedsFromIssuanceOfCommonStock ProceedsFromIssuanceOfLongTermDebt
NetCashProvidedByUsedInFinancingActivities IncreaseDecreaseInAccountsReceivable IncreaseDecreaseInInventories IncreaseDecreaseInAccountsPayable
IncomeLossFromContinuingOperationsBeforeIncomeTaxesExtraordinaryItemsNoncontrollingInterest IncomeLossFromContinuingOperationsBeforeIncomeTaxesMinorityInterestAndIncomeLossFromEquityMethodInvestments
ImpairmentOfLongLivedAssetsHeldForUse AmortizationOfIntangibleAssets OtherNonoperatingIncomeExpense
LiabilitiesAndStockholdersEquity MinorityInterest AccountsPayableCurrent AccruedLiabilitiesCurrent AllowanceForDoubtfulAccountsReceivableCurrent
ContractWithCustomerAssetNetCurrent UnbilledReceivablesCurrent ContractWithCustomerLiabilityCurrent DeferredRevenueCurrent DeferredTaxAssetsValuationAllowance DeferredTaxAssetsNet
UnrecognizedTaxBenefits IntangibleAssetsNetExcludingGoodwill OtherAssetsCurrent OtherAssetsNoncurrent AssetsHeldInTrustNoncurrent AssetsHeldInTrust
CashCashEquivalentsRestrictedCashAndRestrictedCashEquivalents OperatingLeaseRightOfUseAsset CommonStockSharesOutstanding WeightedAverageNumberOfDilutedSharesOutstanding
Deposits LoansAndLeasesReceivableNetReportedAmount PremiumsReceivableAtCarryingValue AccountsNotesAndLoansReceivableNetCurrent AccountsAndOtherReceivablesNetCurrent'''.split()
TAGS = set(FLOW) | set(INST) | set(MORE)
FORMS = ('10-K', '10-K/A', '10-KT', '10-KT/A', '10-Q', '10-Q/A')
def slim(j):
    """{'a': [[accn, form, filed, line items used]], 'f': {tag: [[end, start, value, filing index]]}}"""
    n = Counter(); acc = {}; f = {}
    for tax, tags in j.get('facts', {}).items():
        if tax not in ('us-gaap', 'dei'): continue
        for tag, d in tags.items():
            keep = tag in TAGS or tax == 'dei'; o = []
            for u, vals in d['units'].items():
                seen = set()
                for v in vals:
                    if v['form'] not in FORMS: continue
                    a = v['accn']; i = acc.setdefault(a, [len(acc), v['form'], v['filed']])[0]
                    if tax == 'us-gaap' and a not in seen: seen.add(a); n[a] += 1
                    if keep and u in ('USD', 'shares'): o.append([v['end'], v.get('start'), v['val'], i])
            if o: f[tag] = o
    return {'a': [[a, m, d, n[a]] for a, (_, m, d) in acc.items()], 'f': f}
def go(c):
    p = OUT / f'{c}.json.gz'
    if p.exists(): return 'cached'
    if not hasattr(S, 's'): S.s = requests.Session()
    for _ in range(4):
        throttle(4)   # leave room for anything else on this machine that talks to the SEC
        try: r = S.s.get(f'https://data.sec.gov/api/xbrl/companyfacts/CIK{c:010d}.json', headers=UA, timeout=90)
        except requests.RequestException: time.sleep(3); continue
        if r.status_code in (403, 429): STOP.append(r.status_code); print('SEC said stop:', r.status_code, flush=True)
        if STOP: return 'blocked'
        if r.status_code in (200, 404):
            p.write_bytes(gzip.compress(json.dumps(slim(r.json()) if r.status_code == 200 else None, separators=(',', ':')).encode(), 5)); return r.status_code
        time.sleep(3)
    return 'fail'
STOP = []
if __name__ == '__main__':
    OUT.mkdir(exist_ok=True); p = pd.read_pickle(ROOT / 'panel.pkl')
    have = {int(f.name.split('.')[0]) for f in (ROOT / 'subs').glob('*.json.gz')}
    g = p[p.cik.isin(have)].groupby('cik')['at'].max(); ciks = g[g >= 5e7].sort_values(ascending=False).index.tolist(); print(len(ciks), flush=True)
    with ThreadPoolExecutor(4) as ex: print(Counter(ex.map(lambda c: 'blocked' if STOP else go(c), ciks)))
