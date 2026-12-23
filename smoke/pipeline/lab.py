"""Walk-forward engine shared by the model and the experiments. Trains for year Y only on 10-Ks whose 24-month window closed by Jan 1 of Y."""
import numpy as np, pandas as pd, warnings
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.metrics import roc_auc_score
from features import H
warnings.filterwarnings('ignore')
BASE = 'accruals rec_gap dso_days inv_gap paper_profit margin_drop soft_assets goodwill rev_growth asset_growth liab deficit loss sbc runup size mscore auditor prior_restate exec late_file amended listing'.split()
FLAGS = set('paper_profit loss auditor prior_restate exec late_file amended listing late_recent auditor_recent restate_recent impair exec_burst spac young loss_streak wrote_down q_late revised'.split())
YN = {'paper_profit', 'loss', 'spac', 'young', 'wrote_down', 'q_late', 'revised'}
TAIL = 'accruals rec_gap dso_days rev_growth asset_growth lag_slip roa_swing issued q4_load q4_shock rel_growth'.split()
def transform(x, ref, F):
    """continuous signals become their rank among training rows, centred on 0; missing is neutral"""
    o = np.zeros((len(x), len(F)))
    for i, f in enumerate(F):
        v = x[f].values.astype(float)
        if f in FLAGS: o[:, i] = np.nan_to_num(v if f in YN else np.log1p(v))
        else: s = np.sort(ref[f].dropna().values); z = np.searchsorted(s, v) / max(len(s), 1) - .5; o[:, i] = np.where(np.isnan(v), 0, z)
    T = [i for i, f in enumerate(F) if f in TAIL]
    return np.hstack([o, 4 * o[:, T] ** 2]), T
class Logit:
    def __init__(s, F, C=.05, years=None): s.F, s.C, s.years = F, C, years
    def fit(s, x, y, w=None): s.ref = x; X, s.T = transform(x, x, s.F); s.mu = X.mean(0); s.m = LogisticRegression(C=s.C, max_iter=3000).fit(X, y, w); s.b = s.m.coef_[0]; return s
    def score(s, x): return s.m.decision_function(transform(x, s.ref, s.F)[0])
    def push(s, x):
        c = (transform(x, s.ref, s.F)[0] - s.mu) * s.b; k = c[:, :len(s.F)].copy()
        for a, t in enumerate(s.T): k[:, t] += c[:, len(s.F) + a]
        return k
class Boost:
    """additive=True: one shape per signal and no interactions, so pushes are exact"""
    def __init__(s, F, mono={}, additive=True, it=150, lr=.05, leaf=4, mn=150, l2=10, seeds=1): s.F, s.mono, s.additive, s.kw, s.seeds = F, mono, additive, dict(max_iter=it, learning_rate=lr, max_leaf_nodes=leaf, min_samples_leaf=mn, l2_regularization=l2), seeds
    def fit(s, x, y, w=None):
        F = s.F; s.use = [f for f in F if x[f].notna().sum() > 500]
        s.ms = [HistGradientBoostingClassifier(random_state=k, monotonic_cst=[s.mono.get(f, 0) for f in s.use], interaction_cst='no_interactions' if s.additive else None, max_features=1. if s.seeds == 1 else .5, early_stopping=False, **s.kw).fit(x[s.use].values, y, w) for k in range(s.seeds)]
        s.x0 = x[s.use]; s.mean = None; return s
    def score(s, x): return np.mean([m.decision_function(x[s.use].values) for m in s.ms], 0)
    def push(s, x):
        assert s.additive; ref = np.nanmedian(s.x0.values, 0); base = lambda A: np.mean([m.decision_function(A) for m in s.ms], 0); f0 = base(ref[None])[0]; k = np.zeros((len(x), len(s.F)))
        for j, f in enumerate(s.use):
            A = np.tile(ref, (len(x), 1)); A[:, j] = x[f].values; B = np.tile(ref, (len(s.x0), 1)); B[:, j] = s.x0[f].values; k[:, s.F.index(f)] = base(A) - base(B).mean()
        return k
class Mean:
    def __init__(s, *ms): s.ms = ms
    def fit(s, x, y, w=None): [m.fit(x, y, w) for m in s.ms]; s.sd = [m.score(x).std() for m in s.ms]; return s
    def score(s, x): return np.mean([m.score(x) for m in s.ms], 0)
def walk(p, x, make, years, xe=None):
    """returns score and within-year rank for the rows of the given scoring years"""
    out = pd.Series(np.nan, p.index); xe = x if xe is None else xe
    for Y in years:
        tr = (p.pub + H <= pd.Timestamp(Y, 1, 1)); te = p.yr == Y; m = make().fit(x[tr], p.y[tr]); out[te] = m.score(xe[te])
    return out
def boot(y, s, g, n=500, seed=0, s2=None):
    """95% interval for AUC (or the AUC gain of s over s2) from resampling whole companies"""
    rng = np.random.default_rng(seed); u, inv = np.unique(g, return_inverse=True); W = [np.bincount(rng.integers(0, len(u), len(u)), minlength=len(u))[inv] for _ in range(n)]
    def run(s):
        k = np.argsort(s, kind='stable'); ys, ss = y[k], s[k]; a, b = np.searchsorted(ss, ss, 'left'), np.searchsorted(ss, ss, 'right'); o = []
        for w in W: w = w[k]; c = np.concatenate([[0], np.cumsum(w * (1 - ys))]); o.append((w * ys * (c[a] + c[b]) / 2).sum() / (w * ys).sum() / c[-1])
        return np.array(o)
    d = run(s) - (run(s2) if s2 is not None else 0); return np.percentile(d, [2.5, 97.5]).round(3).tolist()
def big(p): return p.float.between(1e9, 5e10)
def report(p, x, s, years, ci=False):
    t = p[p.yr.isin(years) & p.known & s.notna()]; r = s[t.index].groupby(t.yr).rank(pct=True); y = t.y.values; auc = lambda k: round(roc_auc_score(t.y[k], r[k]), 3) if t.y[k].sum() else np.nan
    q = pd.qcut(x['size'][t.index], 5, labels=False); w = [(roc_auc_score(t.y[q == i], r[q == i]), t.y[q == i].sum()) for i in range(5)]; b = big(t)
    o = dict(auc=round(roc_auc_score(y, r), 3), size5=round(sum(a * n for a, n in w) / sum(n for _, n in w), 3), big=auc(b), cap10=round(y[r >= .9].sum() / y.sum(), 3), n=len(t), fires=int(y.sum()), bigfires=int(t.y[b].sum()))
    if ci: o['auc_ci'] = boot(y, r.values, t.cik.values); o['big_ci'] = boot(t.y[b].values, r[b].values, t.cik[b].values)
    return o
