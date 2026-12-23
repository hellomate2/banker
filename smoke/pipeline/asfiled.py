"""One row per original 10-K, using only numbers printed in that filing or in filings already public that day.
Columns: c_<tag> this year, p_<tag> last year as restated in the same 10-K, o_<tag> last year as first filed, l_<tag> the latest value on record (audit only)."""
import gzip, json
from bisect import bisect_right
from datetime import date
from multiprocessing import get_context
from pathlib import Path
import numpy as np, pandas as pd
from fetch_facts import TAGS
from fetch_frames import INST
ROOT = Path(__file__).parent.parent / 'cache'
D = lambda s: date.fromisoformat(s).toordinal()
REV = ('RevenueFromContractWithCustomerExcludingAssessedTax', 'RevenueFromContractWithCustomerIncludingAssessedTax', 'Revenues', 'SalesRevenueNet', 'RevenuesNetOfInterestExpense', 'SalesRevenueGoodsNet')
REC = ('AccountsReceivableNetCurrent', 'ReceivablesNetCurrent')
LATE = ('NetIncomeLoss', 'ProfitLoss', 'NetCashProvidedByUsedInOperatingActivities', 'Assets', 'StockholdersEquity', 'RetainedEarningsAccumulatedDeficit') + REV + REC
def company(c):
    try: j = json.loads(gzip.decompress((ROOT / 'facts' / f'{c}.json.gz').read_bytes()))
    except FileNotFoundError: return []
    if not j or not j['f']: return []
    A = [(a, form, D(filed), n) for a, form, filed, n in j['a']]
    ann, first, qtr = {}, {}, {}   # ann[(filing, tag)] = {end: value}; first[(tag, end)] = [(filed, value)]; qtr[tag][(end, days)] = (filed, value)
    for tag, rows in j['f'].items():
        for end, start, v, i in rows:
            e = D(end); n = e - D(start) + 1 if start else 0
            if start is None or 335 <= n <= 395:
                ann.setdefault((i, tag), {})[e] = v
                if A[i][1][:4] == '10-K' and tag in LATE: first.setdefault((tag, e), []).append((A[i][2], v))
            if tag in REV or tag in REC or tag in ('NetIncomeLoss', 'ProfitLoss'):
                if n <= 290:
                    q = qtr.setdefault(tag, {}); k = (e, round(n / 91.3))
                    if k not in q or A[i][2] < q[k][0]: q[k] = (A[i][2], v)
    for v in first.values(): v.sort()
    tags = {}
    for (i, tag) in ann: tags.setdefault(i, []).append(tag)
    qs = [(f, e) for i, (a, form, f, n) in enumerate(A) if form == '10-Q' for e in [max(ann.get((i, 'Assets'), {0: 0}))] if e]
    out = []
    for i, (acc, form, filed, nt) in enumerate(A):
        if form not in ('10-K', '10-KT') or i not in tags: continue
        ends = [e for t in ('NetIncomeLoss', 'ProfitLoss', 'NetCashProvidedByUsedInOperatingActivities') for e in ann.get((i, t), ())]
        ba = ann.get((i, 'Assets'), {}); ends = [e for e in ends if e in ba and e < filed] or [e for e in ba if e < filed]
        if not ends: continue
        E = max(ends); late = [e for e in ba if e < filed]
        if late and max(late) - E > 200: E = max(late)   # a short or oddly tagged year: the balance sheet date is the year end
        r = {'cik': c, 'acc': acc, 'filed': filed, 'end': E, 'ntags': nt}
        for t in tags[i]:
            if t[:6] == 'Entity':
                v = ann[(i, t)]; k = max(v); r['c_' + t] = v[k]; r['e_' + t] = k; continue
            if t not in TAGS: continue
            v = ann[(i, t)]
            if E in v: r['c_' + t] = v[E]
            pe = [e for e in v if 350 <= E - e <= 380]
            if pe: r['p_' + t] = v[pe[0]]; r['pe'] = pe[0]
        for t in LATE:
            f = first.get((t, E))
            if f: r['l_' + t] = f[-1][1]; r['lf_' + t] = f[-1][0]
            if 'pe' in r:
                f = first.get((t, r['pe']))
                if f and f[0][0] < filed: r['o_' + t] = f[0][1]
        # quarters, first-filed values only, all public by the 10-K date
        for t, nm in [(t, 'rev') for t in REV] + [('NetIncomeLoss', 'ni'), ('ProfitLoss', 'ni')]:
            q = qtr.get(t)
            if not q or 'c_' + t not in r: continue
            for tag, base, tot in (('', E, r.get('c_' + t)), ('p', r.get('pe'), r.get('p_' + t))):
                if base is None or tot is None or f'q4{tag}_{nm}' in r: continue
                y = next((v for (e, k), (f, v) in q.items() if k == 3 and 80 <= base - e <= 100 and f <= filed), None)
                if y is not None: r[f'q4{tag}_{nm}'] = tot - y; r[f'q9{tag}_{nm}'] = y
        for t in REC:
            q = qtr.get(t)
            if not q or 'c_' + t not in r or 'rec3' in r: continue
            y = next((v for (e, k), (f, v) in q.items() if k == 0 and 80 <= E - e <= 100 and f <= filed), None)
            if y is not None: r['rec3'] = y
        lag = [f - e for f, e in qs if filed - 400 < f <= filed and f - e < 400]
        if lag: r['qlag'] = max(lag)
        out.append(r)
    # SPAC trust seen in any filing up to that date
    tr = [A[i][2] for (i, t) in ann if t in ('AssetsHeldInTrustNoncurrent', 'AssetsHeldInTrust')]
    ff = min(a[2] for a in A)
    for r in out: r['trust'] = float(any(f <= r['filed'] for f in tr)); r['age'] = r['filed'] - ff
    return out
def build():
    ciks = sorted(int(f.name.split('.')[0]) for f in (ROOT / 'facts').glob('*.json.gz'))
    with get_context('fork').Pool(4) as P: rows = [r for o in P.imap_unordered(company, ciks, 40) for r in o]
    d = pd.DataFrame(rows)
    for k in ('filed', 'end', 'pe', 'e_EntityPublicFloat', 'e_EntityCommonStockSharesOutstanding'):
        if k in d: d[k] = pd.to_datetime(d[k] - date(1970, 1, 1).toordinal(), unit='D')
    return d.sort_values(['cik', 'filed', 'acc']).reset_index(drop=True)
if __name__ == '__main__':
    d = build(); d.to_pickle(ROOT / 'asfiled.pkl'); print(d.shape, d.cik.nunique()); print(d.groupby(d.filed.dt.year).size().to_dict())
