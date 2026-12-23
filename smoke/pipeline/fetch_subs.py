"""Filing history per company: SIC, ticker, exchange and the 8-K item codes / late-filing notices we use as events."""
import gzip, json, sys, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import pandas as pd, requests
from fetch_frames import throttle, UA, S
ROOT = Path(__file__).parent.parent / 'cache'; OUT = ROOT / 'subs'; OUT.mkdir(exist_ok=True)
KEEP = ('10-K', '10-KT', 'NT 10-K', 'NT 10-Q', '10-K/A')
def get(u):
    if not hasattr(S, 's'): S.s = requests.Session()
    for _ in range(4):
        throttle(8)
        try: r = S.s.get(u, headers=UA, timeout=60)
        except requests.RequestException: time.sleep(3); continue
        if r.status_code == 200: return r.json()
        if r.status_code in (403, 429): raise SystemExit(f'blocked {r.status_code}')
        if r.status_code == 404: return None
        time.sleep(3)
def ev(f):
    o = []
    for form, d, items, acc, doc in zip(f['form'], f['filingDate'], f['items'], f['accessionNumber'], f['primaryDocument']):
        if form in KEEP or (form in ('8-K', '8-K/A') and any(i in items for i in ('4.01', '4.02', '5.02', '2.06', '3.01'))): o.append([form, d, items, acc, doc])
    return o
def go(c):
    p = OUT / f'{c}.json.gz'
    if p.exists(): return
    j = get(f'https://data.sec.gov/submissions/CIK{c:010d}.json')
    if not j: p.write_bytes(gzip.compress(b'null')); return
    e = ev(j['filings']['recent'])
    for f in j['filings']['files']:
        if f['filingTo'] >= '2011-01-01':
            x = get('https://data.sec.gov/submissions/' + f['name'])
            if x: e += ev(x)
    p.write_bytes(gzip.compress(json.dumps({'name': j['name'], 'sic': j['sic'], 'sicd': j['sicDescription'], 'tick': j['tickers'], 'exch': j['exchanges'], 'state': j.get('stateOfIncorporation'), 'fye': j.get('fiscalYearEnd'), 'ev': e}).encode()))
if __name__ == '__main__':
    p = pd.read_pickle(ROOT / 'panel.pkl')
    # biggest first so the build can start on the names that matter
    g = p[p.rev > 0].groupby('cik').agg(n=('end', 'size'), a=('at', 'max'))
    ciks = g[(g.n >= 2) & (g.a > 2e7)].sort_values('a', ascending=False).index.tolist(); print(len(ciks), flush=True)
    with ThreadPoolExecutor(8) as ex: list(ex.map(go, ciks))
    print('done', len(list(OUT.iterdir())))
