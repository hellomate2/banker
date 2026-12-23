"""Train the walk-forward model, calibrate it, evaluate it, and keep each signal's push for export.
Choices (signals, C) were made on 2015 to 2017 scoring years only. See README."""
import json
import numpy as np, pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score
from features import ROOT, NOW, H, load
from lab import BASE, Logit, boot, big
FEATS = BASE + '''lag lag_slip late_recent auditor_recent restate_recent impair exec_burst spac young
roa_swing loss_streak accr3 growth3 deal wrote_down issued price_book float_size cash_burn turnover cur_ratio
rel_accr rel_growth rel_dso rel_margin rel_liab sector_heat'''.split()
YEARS = range(2015, 2027)
lo = lambda q: np.log(q / (1 - q))
def run():
    p, x, e, P = load(); p['score'] = p['pct'] = p['prob'] = p['raw'] = np.nan; C = np.full((len(p), len(FEATS)), np.nan); coefs, cal = {}, {}
    for Y in YEARS:
        cut = pd.Timestamp(Y, 1, 1); tr = p.pub + H <= cut; te = p.yr == Y; m = Logit(FEATS).fit(x[tr], p.y[tr]); s = m.score(x[te]); pv = np.sort(m.score(x[p.yr == Y - 1]))
        assert p.pub[tr].max() + H <= cut and p.pub[te].min() >= cut
        p.loc[te, 'score'] = s; p.loc[te, 'pct'] = np.searchsorted(pv, s) / len(pv); C[te.values] = m.push(x[te]); coefs[Y] = m.b
        # chance of a notice in 24 months: the model's own probability, refitted on earlier out-of-sample scores once 150 of their notices are in
        p.loc[te, 'raw'] = 1 / (1 + np.exp(-s)); done = p.score.notna() & tr; a, b = 0., 1.
        if p.y[done].sum() >= 150: q = LogisticRegression(C=1e6).fit(p.score[done].values[:, None], p.y[done]); a, b = float(q.intercept_[0]), float(q.coef_[0, 0])
        p.loc[te, 'prob'] = 1 / (1 + np.exp(-(a + b * s))); cal[Y] = [round(a, 3), round(b, 3)]
    return p, x, C, e, coefs, cal
def evaluate(p, x, cal):
    t = p[p.score.notna() & p.known].copy(); X = x.loc[t.index]; pr = lambda s: s.groupby(t.yr).rank(pct=True)
    t['lr'] = pr(t.score); t['ms'] = pr(X.mscore).fillna(.5); t['sz'] = pr(-X['size']); t['acc'] = pr(X.accruals).fillna(.5); R = {}
    top = lambda y, s, q=.9: y[s >= q].mean() / y.mean(); cap = lambda y, s, q=.9: y[s >= q].sum() / y.sum()
    for nm, d in (('select 2015-17', t[t.yr <= 2017]), ('test 2018+', t[t.yr >= 2018]), ('test 2018+ no prior restaters', t[(t.yr >= 2018) & (X.prior_restate == 0)]), ('all', t)):
        y = d.y.values; R[nm] = {'n': len(d), 'companies': int(d.cik.nunique()), 'fires': int(y.sum()), 'base': round(y.mean(), 4)}
        for c in ('lr', 'ms', 'acc', 'sz'):
            s = d[c].values; R[nm][c] = {'auc': round(roc_auc_score(y, s), 3), 'lift10': round(top(y, s), 2), 'cap10': round(cap(y, s), 3), 'rate10': round(y[s >= .9].mean(), 4), 'low50': round(y[s < .5].mean(), 4)}
        R[nm]['lr']['auc_ci'] = boot(y, d.lr.values, d.cik.values)
    d = t[t.yr >= 2018]; b = d[big(d)]; q5 = pd.qcut(X['size'].loc[d.index], 5); w = [(roc_auc_score(g.y, g.lr), g.y.sum()) for _, g in d.groupby(q5)]; R['within_size_auc'] = round(sum(a * n for a, n in w) / sum(n for _, n in w), 3)
    f = b.pct >= .9; R['pitch_range'] = {'n': len(b), 'fires': int(b.y.sum()), 'auc': round(roc_auc_score(b.y, b.lr), 3), 'auc_ci': boot(b.y.values, b.lr.values, b.cik.values), 'size_auc': round(roc_auc_score(b.y, b.sz), 3), 'base': round(b.y.mean(), 4), 'rate_flagged': round(b.y[f].mean(), 4), 'n_flagged': int(f.sum()), 'fires_flagged': int(b.y[f].sum())}
    f = d.pct >= .9; R['live_rule'] = {'flagged_share': round(f.mean(), 4), 'caught': round(d.y[f].sum() / d.y.sum(), 4), 'rate_flagged': round(d.y[f].mean(), 4), 'rate_rest': round(d.y[~f].mean(), 4)}
    R['deciles'] = d.groupby(np.minimum((d.lr * 10).astype(int), 9)).y.mean().round(4).tolist(); R['by_year'] = {int(k): [round(roc_auc_score(g.y, g.lr), 3), int(g.y.sum()), len(g)] for k, g in t.groupby('yr') if g.y.sum() > 3}
    def table(d, c): return [[round(g[c].mean(), 4), round(g.y.mean(), 4), len(g), int(g.y.sum())] for _, g in d.groupby(pd.qcut(d[c], 10, labels=False))]
    R['calibration'] = {'said': round(d.prob.mean(), 4), 'happened': round(d.y.mean(), 4), 'deciles': table(d, 'prob'), 'raw_said': round(d.raw.mean(), 4), 'by_year': {int(k): [round(g.prob.mean(), 4), round(g.y.mean(), 4)] for k, g in d.groupby('yr')}, 'brier': round(((d.prob - d.y) ** 2).mean(), 5), 'brier_base': round(((d.y.mean() - d.y) ** 2).mean(), 5), 'fit': cal, 'big': [round(b.prob.mean(), 4), round(b.y.mean(), 4)]}
    return R
if __name__ == '__main__':
    p, x, C, e, coefs, cal = run(); R = evaluate(p, x, cal); pd.to_pickle((p, x, C, e, coefs, R), ROOT / 'model.pkl'); print(json.dumps(R, indent=1, default=float))
    print({f: round(float(v), 2) for f, v in sorted(zip(FEATS, coefs[2026]), key=lambda z: -abs(z[1]))})
