"""Pack the city's data. Usage: export.py [output path], default app/src/data.ts
Row: [month, percentile*1000, revenue, net income, operating cash flow, receivables, public float, M-score, fiscal year, why[], chance of a notice in 24 months (0 to 1), source (1 = numbers as first filed, 0 = latest on record)]"""
import base64, json, math, sys, zlib
from pathlib import Path
import numpy as np, pandas as pd
from features import ROOT
from lab import FLAGS
from model import FEATS
p, x, C, e, coefs, R = pd.read_pickle(ROOT / 'model.pkl')
SECT = ['Banks and capital', 'Insurance', 'Real estate', 'Software', 'Biotech and pharma', 'Health care', 'Chips and hardware', 'Industrials', 'Consumer and retail', 'Energy', 'Materials', 'Utilities and telecom', 'Transport', 'Services and media']
def sect(s):
    s = int(s)
    if 2830 <= s <= 2836 or s == 8731: return 4
    if 1300 <= s < 1400 or 2900 <= s < 3000: return 9
    if s < 1500 or 2400 <= s < 2500 or 2600 <= s < 2700 or 2800 <= s < 2900 or 3200 <= s < 3400: return 10
    if 2700 <= s < 2800: return 13
    if 2000 <= s < 3200 or 3900 <= s < 4000 or 5000 <= s < 6000: return 8
    if 3570 <= s < 3580 or 3600 <= s < 3700 or 3800 <= s < 3840: return 6
    if 3840 <= s < 3860 or 8000 <= s < 8100: return 5
    if s < 4000: return 7
    if s < 4800: return 12
    if s < 5000: return 11
    if s == 6798 or 6500 <= s < 6600: return 2
    if 6300 <= s < 6500: return 1
    if s < 7000: return 0
    if 7370 <= s < 7380: return 3
    return 13
mon = lambda d: (d.year - 2015) * 12 + d.month - 1
# a push is only shown if the value itself says something: no 'missing', and no 'nothing happened' on a yes/no or count signal
sayable = lambda f, v: not pd.isna(v) and (f not in FLAGS or v > 0)
M = lambda v: None if pd.isna(v) else (round(v / 1e6) if abs(v) >= 1e8 else round(v / 1e6, 1))
s = p[p.pct.notna()].sort_values(['cik', 'pub']); s = s.assign(pos=p.index.get_indexer(s.index)); XR = x.to_dict('records')
co = []
bad = e[e.form.str.startswith('8-K') & e['items'].str.contains('4.02', regex=False) & (e.date >= '2015-01-01')]; bad = {c: g for c, g in bad.groupby('cik')}; none = e.iloc[:0]
for cik, g in s.groupby('cik', sort=False):
    g0 = g.iloc[-1]; rows = []
    for _, r in g.iterrows():
        c = C[int(r.pos)]; X = XR[int(r.pos)]; o = [i for i in np.argsort(-c) if sayable(FEATS[i], X[FEATS[i]])]
        why = [[int(i), round(float(c[i]) * 100), float(f'{X[FEATS[i]]:.3g}')] for i in o if c[i] > .04][:5]
        rows.append([mon(r['pub']), round(float(r.pct) * 1000), M(r.rev), M(r.ni), M(r.cfo), M(r.rec), M(r.float), None if pd.isna(X['mscore']) else round(float(X['mscore']), 2), int(r.end.year), why, round(float(r['prob']), 4), int(r.src == 1)])
    X = pd.Series(XR[int(g0.pos)])
    chk = [int(X['exec'] >= 4), int(X.auditor > 0), int(bool(g0.ni > 0 and g0.cfo < .5 * g0.ni)), int(bool(X.runup > math.log(1.5) and X.rev_growth < .05)), int(X.late_file > 0 or X.prior_restate > 0)]
    f = []
    b = bad.get(cik, none); last = None
    for _, r in b.iterrows():
        if last is not None and (r.date - last).days < 120: continue   # amendments to the same event
        q = g[g['pub'] < r.date]
        if len(q) and (r.date - q.iloc[-1]['pub']).days < 500: f.append([mon(r.date), round(float(q.iloc[-1].pct) * 1000), r.acc, r.doc]); last = r.date
    k = f"{g0.kacc.replace('-', '')}/{g0.kdoc}"
    co.append([g0['name'], g0.tick or '', int(cik), sect(g0.sic), g0.sicd, M(g['at'].max()), rows, f, k, chk, g0.end.strftime('%b %Y')])
co.sort(key=lambda c: -c[5])
d = {'asof': 'December 21, 2026', 'sect': SECT, 'feats': FEATS, 'co': co, 'eval': R}
class E(json.JSONEncoder):
    def default(self, o): return o.item() if hasattr(o, 'item') else str(o)
b = json.dumps(d, separators=(',', ':'), cls=E, allow_nan=False).encode(); z = zlib.compress(b, 9)
out = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT.parent / 'app' / 'src' / 'data.ts'; out.write_text('export default "' + base64.b64encode(z).decode() + '"\n')
n = sum(len(c[7]) for c in co); hot = sum(f[1] >= 900 for c in co for f in c[7])
print(len(co), 'companies', len(b) // 1000, 'kB raw', len(z) // 1000, 'kB packed; fires', n, 'already smoking', hot)
