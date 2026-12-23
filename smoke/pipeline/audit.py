"""Leakage audit. 1) Cut the data off at a date, rebuild, and check no earlier row changes. 2) Check the training windows. 3) Measure what later corrections do to the inputs and the score."""
import numpy as np, pandas as pd, features as F
from sklearn.metrics import roc_auc_score
from features import ROOT, H
from lab import Logit, boot, big, BASE
from model import FEATS
p, x, C, e, coefs, R = pd.read_pickle(ROOT / 'model.pkl'); m, ev = F.events(); real = pd.read_pickle
def cut_test(T):
    T = pd.Timestamp(T); keep = ev[ev.date <= T]
    def read(f, *a):
        d = real(f, *a)
        return d[d.filed <= T] if str(f).endswith(('asfiled.pkl', 'frames_wide.pkl')) else d
    F.pd.read_pickle = read
    try: q, Q = F.panel(m, keep); q, z = F.features(q, Q, keep, m)
    finally: F.pd.read_pickle = real
    q = q.assign(i=range(len(q))).drop_duplicates(['cik', 'acc']).set_index(['cik', 'acc']).i; old = p[p.pub <= T]; j = q.reindex(pd.MultiIndex.from_frame(old[['cik', 'kacc']])).values; ok = ~np.isnan(j); A = x.loc[old.index, FEATS].values[ok].astype(float); B = z[FEATS].values[j[ok].astype(int)].astype(float)
    bad = ~(np.isclose(A, B, rtol=1e-9, atol=1e-12, equal_nan=True)); print(f'cut at {T.date()}: {ok.sum()} of {len(old)} earlier rows rebuilt without later data, {bad.any(1).sum()} changed', {f: int(n) for f, n in zip(FEATS, bad.sum(0)) if n})
    if bad.any(): print(old[ok].loc[bad.any(1), ['cik', 'name', 'pub', 'end', 'src']].head(5).to_string())
for T in ('2017-12-31', '2020-06-30', '2023-03-15'): cut_test(T)
for Y in range(2015, 2027):
    tr = p.pub + H <= pd.Timestamp(Y, 1, 1); assert (p.pub[tr] + pd.Timedelta(days=730)).max() <= pd.Timestamp(Y, 1, 1)
print('training windows: every label used for year Y closed by Jan 1 of Y, 2015 to 2026')
b = ev[ev.form.str.startswith('8-K') & ev['items'].str.contains('4.02', regex=False)]; k = p.merge(b[['cik', 'date', 'form']], on='cik'); k = k[(k.date > k['pub']) & ((k.date - k['pub']).dt.days <= 730)]
orig = k[k.form == '8-K'].groupby('kacc').size(); same = p.merge(b[['cik', 'date']], left_on=['cik', 'pub'], right_on=['cik', 'date']); t = p[p.known & (p.yr >= 2018)]; r = t.score.groupby(t.yr).rank(pct=True); only = t.y.eq(1) & ~t.kacc.isin(orig.index)
print(f'4.02 filed the same day as the 10-K (counted as past, never as a label): {len(same)} rows; 2018+ labels resting only on an amended 8-K: {only.sum()} of {t.y.sum()}; AUC without them {roc_auc_score(t.y[~only], r[~only]):.3f}')
# rows whose numbers all come from the original filing
s = t[t.src == 1]; print('as-filed rows only, 2018+:', len(s), 'rows', s.y.sum(), 'notices, AUC', round(roc_auc_score(s.y, r[s.index]), 3), boot(s.y.values, r[s.index].values, s.cik.values), '| frames rows', round(roc_auc_score(t.y[t.src == 0], r[t.src == 0]), 3))
# same filings, original numbers against latest numbers
pf, xf, _, _ = real(ROOT / 'features_frames.pkl'); j = p[p.src == 1].reset_index()[['index', 'cik', 'acc']].merge(pf.reset_index()[['index', 'cik', 'acc']], on=['cik', 'acc'], suffixes=('', '_f')); a = p.loc[j['index']].reset_index(drop=True); xa, xb = x.loc[j['index']].reset_index(drop=True), xf.loc[j['index_f']].reset_index(drop=True); sa, sb = np.full(len(a), np.nan), np.full(len(a), np.nan)
for Y in range(2015, 2025): tr = p.pub + H <= pd.Timestamp(Y, 1, 1); w = Logit(FEATS).fit(x[tr], p.y[tr]); te = (a.yr == Y).values; sa[te], sb[te] = w.score(xa[te]), w.score(xb[te])
for n, yrs in (('2015-24', range(2015, 2025)), ('2018-24', range(2018, 2025))):
    k = (a.yr.isin(yrs) & a.known).values; ra, rb = (pd.Series(v[k]).groupby(a.yr[k].values).rank(pct=True).values for v in (sa, sb)); y = a.y[k].values
    print(n, k.sum(), 'rows', y.sum(), 'notices. AUC original numbers', round(roc_auc_score(y, ra), 3), 'latest numbers', round(roc_auc_score(y, rb), 3), 'difference', boot(y, rb, a.cik[k].values, s2=ra))
# the exported chance must not depend on any outcome that was still open: scramble those outcomes, refit everything, compare
import model as M
base = M.load(); rng = np.random.default_rng(0)
for Y in (2016, 2019, 2021, 2024):
    q = base[0].copy(); later = q.pub + H > pd.Timestamp(Y, 1, 1); q.loc[later, 'y'] = rng.integers(0, 2, later.sum()); M.load = lambda: (q.copy(),) + base[1:]
    z = M.run()[0]; k = p.yr.between(2015, Y); print(f'chance through {Y}: {later.sum()} open outcomes scrambled, largest change in {k.sum()} exported chances {np.abs(z.prob[k] - p.prob[k]).max():.1e}')
