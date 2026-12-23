"""All signals, built only from the row's own 10-K, earlier filings, and 8-Ks dated on or before the 10-K."""
import gzip, json
from pathlib import Path
import numpy as np, pandas as pd
import clean, frames_rows
ROOT = Path(__file__).parent.parent / 'cache'
NOW = pd.Timestamp('2026-12-21'); H = pd.DateOffset(months=24)
def events():
    meta, ev = [], []
    for f in sorted((ROOT / 'subs').glob('*.json.gz')):
        try: j = json.loads(gzip.decompress(f.read_bytes()))
        except Exception: continue
        if not j: continue
        c = int(f.name.split('.')[0]); meta.append([c, j['name'], j['sic'], j['sicd'], (j['tick'] or [''])[0], (j['exch'] or [''])[0] or '', j['state']]); ev += [[c] + e for e in j['ev']]
    m = pd.DataFrame(meta, columns='cik name sic sicd tick exch state'.split())
    e = pd.DataFrame(ev, columns='cik form date items acc doc'.split()); e['date'] = pd.to_datetime(e.date)
    return m, e.drop_duplicates(['cik', 'acc']).sort_values('date')
def more_property(p, P):
    """Fill property from its other tags. Whatever is still missing stays missing: treating it as zero once made Tesla look like it owned no factories."""
    from fetch_ppe import TAGS
    for t in TAGS:
        s = frames_rows.load(t, True).set_index(['cik', 'end']).val.astype(float); s.index = pd.MultiIndex.from_arrays([s.index.get_level_values(0), pd.to_datetime(s.index.get_level_values(1))])
        for q, end in ((p, p.end), (P, p.pe)): v = s.reindex(pd.MultiIndex.from_arrays([p.cik, pd.to_datetime(end)])).values; at = q['at'].values; q['ppe'] = np.fmax(q.ppe, np.where(v <= 1.05 * at, v, np.nan))
def panel(m, e, use_facts=True):
    """as-filed rows where companyfacts is cached, frames rows elsewhere"""
    fw = ROOT / 'frames_wide.pkl'
    if not fw.exists(): frames_rows.build(e, set(m.cik)).to_pickle(fw)
    f = pd.read_pickle(fw); f = f[f.acc.notna() & (f.c_Assets > 0)].drop(columns=[c for c in f if c[:2] == 'a_']); f['src'] = 0
    f = f[~f.duplicated(['cik', 'acc'], keep='last')]   # joint filers share an accession number
    key = lambda q: pd.MultiIndex.from_frame(q[['cik', 'acc']]); csic = pd.to_numeric(m.set_index('cik').sic, errors='coerce'); alt = None
    if use_facts: d = pd.read_pickle(ROOT / 'asfiled.pkl'); d['src'] = 1; in_d = key(f).isin(key(d)); alt = f[in_d]; f = pd.concat([d, f[~in_d]], ignore_index=True)
    def neat(f): f = f.sort_values(['cik', 'filed', 'end']).reset_index(drop=True); p, P = clean.tidy(f, f.cik.map(csic).fillna(0)); p['src'] = f.src; p['pub'] = p.filed; more_property(p, P); return p.reset_index(drop=True), P.reset_index(drop=True)
    p, P = neat(f)
    if alt is not None:   # a 10-K that tags profit or sales unusually: borrow those two lines from frames (src 2)
        q, Q = neat(alt); q.index = Q.index = pd.MultiIndex.from_arrays([q.cik, q.acc, q.end]); k = pd.MultiIndex.from_arrays([p.cik, p.acc, p.end])
        for c in ('ni', 'rev'):
            v, V = q[c].reindex(k).values, Q[c].reindex(k).values; w = p[c].isna() & p.src.eq(1) & ~np.isnan(v) & ~p.revsrc.eq('partial') if c == 'rev' else p[c].isna() & p.src.eq(1) & ~np.isnan(v)
            p.loc[w, c] = v[w]; P.loc[w, c] = V[w]; p['filled'] = p.get('filled', 0) + w
        # a filing that dropped its thousands: sales under a thirtieth of the company's previous report while frames still agrees with it
        last = p.groupby('cik').rev.shift(1); v = q['rev'].reindex(k).values; w = p.src.eq(1) & (p.rev < last / 30) & (v > last / 3) & (v < last * 3); p.loc[w, 'rev'] = v[w]; p['filled'] += w; print('sales in the wrong units', int(w.sum()))
        p.loc[p.filled > 0, 'src'] = 2
    return p, P
def sector(s):
    s = np.asarray(s, int); o = np.full(len(s), 13)
    for lo, hi, k in ((2000, 3200, 8), (3200, 3400, 10), (3400, 4000, 7), (3900, 4000, 8), (5000, 6000, 8), (4000, 4800, 12), (4800, 5000, 11), (6000, 6300, 0), (6300, 6500, 1), (6500, 6800, 2), (7370, 7380, 3), (3570, 3580, 6), (3600, 3700, 6), (3800, 3840, 6), (3840, 3860, 5), (8000, 8100, 5), (0, 1500, 10), (2400, 2500, 10), (2600, 2700, 10), (2800, 2900, 10), (2700, 2800, 13), (1300, 1400, 9), (2900, 3000, 9), (2830, 2837, 4), (8731, 8732, 4)): o[(s >= lo) & (s < hi)] = k
    return o
def features(p, P, e, m):
    r = lambda a, b: (a / b.where(b.abs() > 0)).replace([np.inf, -np.inf], np.nan); a, pa = p['at'], P['at']; x = pd.DataFrame(index=p.index)
    pos = lambda s: s.where(s > 0)
    x['accruals'] = r(p.ni - p.cfo, (a + pa) / 2)
    x['rec_gap'] = r(p.rec - P.rec, P.rec.where(P.rec > .01 * pa)) - r(p.rev - P.rev, pos(P.rev)); x['dso_days'] = 365 * (r(p.rec, pos(p.rev)) - r(P.rec, pos(P.rev)))
    x['inv_gap'] = r(p.inv - P.inv, P.inv.where(P.inv > .01 * pa)) - r(p.rev - P.rev, pos(P.rev)); x['paper_profit'] = ((p.ni > 0) & (p.cfo < 0)).astype(float)
    x['margin_drop'] = r(P.gp, P.rev) - r(p.gp, p.rev); x['soft_assets'] = r(a - p.ppe - p.cash, a); x['goodwill'] = r(p.gw.fillna(0), a)
    x['rev_growth'] = r(p.rev - P.rev, pos(P.rev)); x['asset_growth'] = r(a - pa, pa); x['liab'] = r(p['lt'], a); x['deficit'] = -r(p.re, a); x['loss'] = (p.ni < 0).astype(float); x['sbc'] = r(p.sbc, pos(p.rev))
    g = p.groupby('cik'); pf = g['float'].shift(1).where((p.end - g['end'].shift(1)).dt.days.between(300, 430))
    x['runup'] = np.log(r(p.float, pf).clip(.01, 100)); x['size'] = np.log(a)
    dsri = r(r(p.rec, p.rev), r(P.rec, P.rev)); gmi = r(r(P.gp, P.rev), r(p.gp, p.rev)); aq = lambda q: 1 - r(q.act + q.ppe, q['at']); aqi = r(aq(p), aq(P)); sgi = r(p.rev, P.rev)
    dr = lambda q: r(q.dep, q.dep + q.ppe); depi = r(dr(P), dr(p)); sgai = r(r(p.sga, p.rev), r(P.sga, P.rev)); lvgi = r(r(p['lt'], a), r(P['lt'], pa)); cl = lambda s, lo=0, hi=5: s.clip(lo, hi).fillna(1)
    x['mscore'] = -4.84 + .92*cl(dsri) + .528*cl(gmi) + .404*cl(aqi) + .892*cl(sgi) + .115*cl(depi) - .172*cl(sgai) + 4.679*x.accruals.clip(-1, 1).fillna(0) - .327*cl(lvgi); x.loc[sgi.isna() | x.accruals.isna(), 'mscore'] = np.nan
    # landlords and utilities reading as almost all 'soft' only means their property sits under a tag we don't read
    x.loc[np.isin(sector(pd.to_numeric(p.cik.map(m.set_index('cik').sic), errors='coerce').fillna(0)), [2, 11]) & (x.soft_assets > .9), 'soft_assets'] = np.nan
    # ---- filing events on or before the 10-K date
    D = lambda s: s.values.astype('datetime64[D]').astype(int); asof = D(p.pub); ck = p.cik.values
    by = lambda mask: {c: np.sort(D(q.date)) for c, q in e[mask].groupby('cik')}; it = lambda s: e.form.str.startswith('8-K') & e['items'].str.contains(s, regex=False)
    def per(d, fn, empty=0.):
        o = np.full(len(p), float(empty))
        for i, (c, t) in enumerate(zip(ck, asof)):
            v = d.get(c)
            if v is not None: o[i] = fn(v, t)
        return o
    cnt = lambda d, lo, hi: per(d, lambda v, t: np.searchsorted(v, t + hi, 'right') - np.searchsorted(v, t - lo, 'right'))
    aud, bad, ex, nt, ka, dl, im, sh = by(it('4.01')), by(it('4.02')), by(it('5.02')), by(e.form.isin(['NT 10-K', 'NT 10-Q'])), by(e.form == '10-K/A'), by(it('3.01')), by(it('2.06')), by(it('5.06'))
    x['auditor'] = np.minimum(cnt(aud, 730, 0), 3); x['prior_restate'] = np.minimum(cnt(bad, 1095, 0), 2); x['exec'] = np.minimum(cnt(ex, 365, 0), 10); x['late_file'] = np.minimum(cnt(nt, 730, 0), 5); x['amended'] = np.minimum(cnt(ka, 730, 0), 3); x['listing'] = np.minimum(cnt(dl, 730, 0), 3)
    p['y'] = (cnt(bad, 0, 730) > 0).astype(int); p['known'] = p.pub + H <= NOW
    # ---- candidate signals
    x['lag'] = (p.pub - p.end).dt.days.clip(20, 400).astype(float); x['lag_slip'] = (x.lag - x.lag.groupby(p.cik).shift(1)).clip(-120, 200)
    x['late_recent'] = np.minimum(cnt(nt, 200, 0), 2); x['auditor_recent'] = np.minimum(cnt(aud, 365, 0), 2); x['restate_recent'] = np.minimum(cnt(bad, 365, 0), 1); x['impair'] = np.minimum(cnt(im, 730, 0), 2)
    x['exec_burst'] = per(ex, lambda v, t: max([np.searchsorted(v, min(d + 60, t), 'right') - k for k, d in enumerate(v) if t - 365 < d <= t] or [0])).clip(0, 6)
    x['spac'] = (cnt(sh, 1460, 0) > 0).astype(float)   # 8-K Item 5.06, change in shell status. A trust-account tag was dropped: MetLife and Exelon use it too
    k = by(e.form.isin(['10-K', '10-KT'])); x['young'] = per(k, lambda v, t: np.searchsorted(v, t, 'right') <= 3 and t - v[0] < 1200 and v[0] > 14975)   # first 10-K after 2011, so history isn't cut off by the data
    lg = lambda s, n=1: s.groupby(p.cik).shift(n); roa = r(p.ni, a).clip(-2, 2); x['roa_swing'] = pd.concat([roa, lg(roa), lg(roa, 2), lg(roa, 3)], axis=1).std(axis=1); x['loss_streak'] = x.loss * (1 + lg(x.loss).fillna(0) * (1 + lg(x.loss, 2).fillna(0)))
    acc = x.accruals.clip(-1, 1); x['accr3'] = pd.concat([acc, lg(acc), lg(acc, 2)], axis=1).mean(axis=1); x['growth3'] = np.log(r(a, lg(a, 3)).clip(.05, 20)); x['deal'] = r(p.gw.fillna(0) - P.gw.fillna(0), a).clip(-1, 1); x['wrote_down'] = ((p.gwimp > 0) | (p.imp > .01 * a)).astype(float)
    x['price_book'] = np.log(r(p.float, pos(p['eq'])).clip(.01, 100)); x['float_size'] = np.log(pos(p.float)); x['cash_burn'] = -r(p.cfo, a).clip(-1, 1); x['turnover'] = r(p.rev, a).clip(0, 5); x['issued'] = (x.asset_growth - r(p.ni, pa)).clip(-2, 5); x['cur_ratio'] = r(p.act, pos(p.lct)).clip(0, 20)
    sec = pd.Series(sector(pd.to_numeric(p.cik.map(m.set_index('cik').sic), errors='coerce').fillna(0)), p.index); p['sect'] = sec; yr = p.pub.dt.year
    # against the same industry's reports filed in the 12 months before (never after)
    for f, s in (('rel_accr', acc), ('rel_growth', x.rev_growth.clip(-1, 5)), ('rel_dso', 365 * r(p.rec, pos(p.rev)).clip(0, 5)), ('rel_margin', r(p.gp, pos(p.rev)).clip(-1, 1)), ('rel_liab', x.liab.clip(0, 3))):
        med = s.groupby([sec, yr]).median(); base = pd.Series([med.get((c, y - 1), np.nan) for c, y in zip(sec, yr)], p.index); x[f] = s - base
    # share of the industry's reports 1 to 2 years back that had already drawn a notice by this filing's January
    first_bad = per(bad, lambda v, t: next((d for d in v if d > t), 10 ** 6), 10 ** 6); jan = np.array([np.datetime64(f'{y}-01-01').astype('datetime64[D]').astype(int) for y in yr]); o = {}
    for y in sorted(yr.unique()):
        J = np.datetime64(f'{y}-01-01').astype('datetime64[D]').astype(int); w = (asof < J - 0) & (asof >= J - 730) & (a >= 5e7).values; hit = (first_bad <= J) & (first_bad <= asof + 730); tot = hit[w].mean() if w.any() else 0
        for c in range(14): q = w & (sec.values == c); o[c, y] = (hit[q].sum() + 40 * tot) / (q.sum() + 40) / tot if q.any() and tot else np.nan
    x['sector_heat'] = [o[c, y] for c, y in zip(sec, yr)]
    # ---- only for rows with as-filed quarterly detail
    x['ntags'] = np.log(pos(p.ntags)); q4 = lambda t, y: r(t, pos(t + y)); x['q4_load'] = (q4(p.q4_rev, p.q9_rev) - q4(p.q4p_rev, p.q9p_rev)).clip(-1, 1)
    x['q4_shock'] = (r(p.q4_ni, a) - r(p.q9_ni, a) / 3).clip(-1, 1); x['rec_q4'] = (r(p.rec, a) - r(p.rec3, a)).clip(-1, 1); x['q_late'] = (p.qlag > 46).astype(float).where(p.qlag.notna())
    rv = pd.concat([((p['pp_' + k] - p['o_' + k]).abs() / pa) for k in ('NetIncomeLoss', 'StockholdersEquity', 'NetCashProvidedByUsedInOperatingActivities')], axis=1).max(axis=1); x['revised'] = (rv > .002).astype(float).where(rv.notna())
    return p, x
def universe(p, m):
    sic = pd.to_numeric(p.sic, errors='coerce').fillna(0)
    ok = (sic != 6770) & (sic != 6189) & (sic != 0) & (p['at'] >= 5e7) & ((p.rev > 0) | p.revsrc.eq('partial')) & (p.pub <= NOW) & (p.pub >= '2011-01-01') & (p.ni.notna()) & ((p.pub - p.end).dt.days <= 500)
    ok &= p.kdoc.notna(); first = p[ok].drop_duplicates(['cik', 'end'], keep='first').index; return p.index.isin(first)
def load(use_facts=True):
    m, e = events(); p, P = panel(m, e, use_facts); p, x = features(p, P, e, m); p = p.merge(m, on='cik', how='left'); k = e.drop_duplicates('acc').set_index('acc').doc; p['kacc'] = p.acc; p['kdoc'] = p.acc.map(k)
    ok = universe(p, m); p['yr'] = p.pub.dt.year; return p[ok].reset_index(drop=True), x[ok].reset_index(drop=True), e, P[ok].reset_index(drop=True)
if __name__ == '__main__':
    import time; t = time.time(); p, x, e, P = load(); pd.to_pickle((p, x, e, P), ROOT / 'features.pkl'); print(p.shape, x.shape, p.cik.nunique(), round(time.time() - t)); print(p.groupby('yr').y.agg(['size', 'sum']).T.to_string()); print(x.notna().mean().round(2).to_dict()); print(p.groupby('src').size())
    p, x, e, P = load(False); pd.to_pickle((p, x, e, P), ROOT / 'features_frames.pkl'); print('frames only', p.shape)
