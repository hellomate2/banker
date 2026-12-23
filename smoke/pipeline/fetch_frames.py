"""Download XBRL 'frames' (one fact, every filer, one period) from data.sec.gov. Cached; stays under the SEC's 10 req/s cap."""
import json, gzip, threading, time, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import requests
OUT = Path(__file__).parent.parent / 'cache' / 'frames'; OUT.mkdir(parents=True, exist_ok=True)
UA = {'User-Agent': 'smoke-detector-student-research/1.0', 'Accept-Encoding': 'gzip'}
FLOW = '''RevenueFromContractWithCustomerExcludingAssessedTax RevenueFromContractWithCustomerIncludingAssessedTax Revenues SalesRevenueNet SalesRevenueGoodsNet
CostOfRevenue CostOfGoodsAndServicesSold CostOfGoodsSold GrossProfit NetIncomeLoss ProfitLoss NetCashProvidedByUsedInOperatingActivities
NetCashProvidedByUsedInOperatingActivitiesContinuingOperations SellingGeneralAndAdministrativeExpense GeneralAndAdministrativeExpense
DepreciationDepletionAndAmortization DepreciationAmortizationAndAccretionNet DepreciationAndAmortization Depreciation ShareBasedCompensation
GoodwillImpairmentLoss PaymentsToAcquirePropertyPlantAndEquipment OperatingIncomeLoss'''.split()
INST = '''Assets AssetsCurrent Liabilities LiabilitiesCurrent StockholdersEquity StockholdersEquityIncludingPortionAttributableToNoncontrollingInterest
AccountsReceivableNetCurrent ReceivablesNetCurrent InventoryNet PropertyPlantAndEquipmentNet CashAndCashEquivalentsAtCarryingValue
LongTermDebt LongTermDebtNoncurrent LongTermDebtCurrent DebtCurrent RetainedEarningsAccumulatedDeficit Goodwill'''.split()
jobs = [('us-gaap', t, f'CY{y}') for t in FLOW for y in range(2010, 2027)]
jobs += [('us-gaap', t, f'CY{y}Q{q}I') for t in INST for y in range(2010, 2027) for q in range(1, 5) if (y, q) < (2026, 4)]
jobs += [('dei', 'EntityPublicFloat', f'CY{y}Q{q}I') for y in range(2010, 2027) for q in range(1, 5) if (y, q) < (2026, 4)]
lock, nxt = threading.Lock(), [0.0]
def throttle(rate=7):
    with lock:
        w = max(0, nxt[0] - time.time()); nxt[0] = max(nxt[0], time.time()) + 1 / rate
    time.sleep(w)
S = threading.local()
def go(j):
    tax, tag, per = j; p = OUT / f'{tag}_{per}.json.gz'
    if p.exists(): return 'cached'
    if not hasattr(S, 's'): S.s = requests.Session()
    for k in range(4):
        throttle()
        try: r = S.s.get(f'https://data.sec.gov/api/xbrl/frames/{tax}/{tag}/USD/{per}.json', headers=UA, timeout=60)
        except requests.RequestException: time.sleep(3); continue
        if r.status_code in (200, 404):
            d = [[x['cik'], x['end'], x['val'], x['accn'], x.get('start')] for x in r.json()['data']] if r.status_code == 200 else []
            p.write_bytes(gzip.compress(json.dumps(d).encode())); return r.status_code
        if r.status_code in (403, 429): return f'blocked {r.status_code}'
        time.sleep(3)
    return 'fail'
if __name__ == '__main__':
    from collections import Counter
    with ThreadPoolExecutor(6) as ex: print(len(jobs), Counter(ex.map(go, jobs)))
