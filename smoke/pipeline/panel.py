"""Join frames into one row per company per fiscal year end."""
import gzip, json, re
from pathlib import Path
import pandas as pd, numpy as np
ROOT = Path(__file__).parent.parent / 'cache'
def load(tag, inst):
    out = []
    for p in ROOT.glob(f'frames/{tag}_CY*.json.gz'):
        if p.name.endswith('I.json.gz') != inst: continue
        out += json.loads(gzip.decompress(p.read_bytes()))
    d = pd.DataFrame(out, columns=['cik', 'end', 'val', 'accn', 'start'])
    return d.drop_duplicates(['cik', 'end'], keep='last')
def series(tags, inst, idx):
    s = pd.Series(np.nan, index=idx)
    for t in tags:
        d = load(t, inst).set_index(['cik', 'end'])['val'].astype(float)
        s = s.fillna(d.reindex(idx))
    return s
def build():
    ni = load('NetIncomeLoss', False); pl = load('ProfitLoss', False)
    base = pd.concat([ni, pl]).drop_duplicates(['cik', 'end'])
    idx = pd.MultiIndex.from_frame(base[['cik', 'end']]).sort_values()
    F = lambda *t: series(t, False, idx); I = lambda *t: series(t, True, idx)
    p = pd.DataFrame(index=idx)
    p['ni'] = F('NetIncomeLoss', 'ProfitLoss')
    p['rev'] = F('RevenueFromContractWithCustomerExcludingAssessedTax', 'RevenueFromContractWithCustomerIncludingAssessedTax', 'Revenues', 'SalesRevenueNet', 'SalesRevenueGoodsNet')
    # 'Revenues' is the total when a filer reports both; contract revenue can be a subset
    p['rev'] = pd.concat([p['rev'], F('Revenues')], axis=1).max(axis=1)
    p['cogs'] = F('CostOfRevenue', 'CostOfGoodsAndServicesSold', 'CostOfGoodsSold')
    p['gp'] = F('GrossProfit').fillna(p.rev - p.cogs)
    p['cfo'] = F('NetCashProvidedByUsedInOperatingActivities', 'NetCashProvidedByUsedInOperatingActivitiesContinuingOperations')
    p['sga'] = F('SellingGeneralAndAdministrativeExpense', 'GeneralAndAdministrativeExpense')
    p['dep'] = F('DepreciationDepletionAndAmortization', 'DepreciationAmortizationAndAccretionNet', 'DepreciationAndAmortization', 'Depreciation')
    p['sbc'] = F('ShareBasedCompensation'); p['gwimp'] = F('GoodwillImpairmentLoss'); p['capex'] = F('PaymentsToAcquirePropertyPlantAndEquipment'); p['opinc'] = F('OperatingIncomeLoss')
    p['at'] = I('Assets'); p['act'] = I('AssetsCurrent'); p['lct'] = I('LiabilitiesCurrent')
    p['eq'] = I('StockholdersEquity', 'StockholdersEquityIncludingPortionAttributableToNoncontrollingInterest')
    p['lt'] = I('Liabilities').fillna(p['at'] - p['eq'])
    p['rec'] = I('AccountsReceivableNetCurrent', 'ReceivablesNetCurrent'); p['inv'] = I('InventoryNet'); p['ppe'] = I('PropertyPlantAndEquipmentNet')
    p['cash'] = I('CashAndCashEquivalentsAtCarryingValue'); p['re'] = I('RetainedEarningsAccumulatedDeficit'); p['gw'] = I('Goodwill')
    p['debt'] = I('LongTermDebtNoncurrent').add(I('LongTermDebtCurrent', 'DebtCurrent'), fill_value=0).fillna(I('LongTermDebt'))
    a = pd.concat([load('Assets', True)]).set_index(['cik', 'end'])['accn']; p['accn'] = a.reindex(idx)
    p = p[p['at'] > 0].reset_index(); p['end'] = pd.to_datetime(p.end)
    f = load('EntityPublicFloat', True); f['end'] = pd.to_datetime(f.end); f = f[f.val > 0].sort_values('end')
    p = pd.merge_asof(p.sort_values('end'), f[['cik', 'end', 'val']].rename(columns={'end': 'fdate', 'val': 'float'}), left_on='end', right_on='fdate', by='cik', tolerance=pd.Timedelta(days=300), direction='backward')
    return p.sort_values(['cik', 'end'])
if __name__ == '__main__':
    p = build(); p.to_pickle(ROOT / 'panel.pkl')
    print(p.shape, p.cik.nunique()); print(p.notna().mean().round(2).to_dict())
    print(p.groupby(p.end.dt.year).size().to_dict())
    print(p[p.cik.isin([320193, 1831097])].tail(12)[['cik', 'end', 'rev', 'ni', 'cfo', 'at', 'rec', 'float']].to_string())
