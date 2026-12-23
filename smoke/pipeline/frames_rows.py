"""Fallback rows for companies whose companyfacts file isn't cached: same columns as asfiled.py, but from frames, so values are the latest on record.
a_<tag> says whether the value's accession is the original 10-K."""
import gzip, json
from pathlib import Path
import pandas as pd
from fetch_frames import FLOW, INST
ROOT = Path(__file__).parent.parent / 'cache'
def load(tag, inst, ciks=None):
    out = []
    for p in sorted(ROOT.glob(f'frames/{tag}_CY*.json.gz')):
        if p.name.endswith('I.json.gz') == inst: out += json.loads(gzip.decompress(p.read_bytes()))
    d = pd.DataFrame(out, columns=['cik', 'end', 'val', 'accn', 'start'])
    if ciks is not None: d = d[d.cik.isin(ciks)]
    return d.drop_duplicates(['cik', 'end'], keep='last')
def build(e, ciks):
    base = pd.concat([load(t, False, ciks)[['cik', 'end']] for t in ('NetIncomeLoss', 'ProfitLoss')]).drop_duplicates()
    d = base.sort_values(['cik', 'end']).reset_index(drop=True); ds = pd.to_datetime(d.end); d['dt'] = ds
    k = e[e.form.isin(['10-K', '10-KT'])][['cik', 'date', 'acc']].sort_values('date')
    q = pd.merge_asof(d.reset_index().sort_values('dt'), k, left_on='dt', right_on='date', by='cik', direction='forward', tolerance=pd.Timedelta(days=500)).set_index('index')
    d['filed'] = q.date; d['acc'] = q.acc
    prev = d[['cik', 'dt', 'end']].rename(columns={'dt': 'pe', 'end': 'pend'}).sort_values('pe'); d['tgt'] = d.dt - pd.Timedelta(days=365)
    q = pd.merge_asof(d[['cik', 'tgt']].reset_index().sort_values('tgt'), prev, left_on='tgt', right_on='pe', by='cik', direction='nearest', tolerance=pd.Timedelta(days=16)).set_index('index'); d['pe'] = q.pe; d['pend'] = q.pend
    A, B = pd.MultiIndex.from_frame(d[['cik', 'end']]), pd.MultiIndex.from_frame(d[['cik', 'pend']]); o = {}
    for t in FLOW + INST:
        s = load(t, t in INST, ciks).set_index(['cik', 'end']); v = s.val.astype(float); o['c_' + t] = v.reindex(A).values; o['p_' + t] = v.reindex(B).values; o['a_' + t] = s.accn.reindex(A).values
    d = pd.concat([d, pd.DataFrame(o)], axis=1); f = load('EntityPublicFloat', True, ciks); f['fd'] = pd.to_datetime(f.end); f = f[f.val > 0].sort_values('fd')
    q = pd.merge_asof(d[['cik', 'dt']].reset_index().sort_values('dt'), f[['cik', 'fd', 'val', 'accn']], left_on='dt', right_on='fd', by='cik', tolerance=pd.Timedelta(days=300)).set_index('index'); d['c_EntityPublicFloat'] = q.val; d['a_EntityPublicFloat'] = q.accn
    return d.drop(columns=['end', 'pend', 'tgt']).rename(columns={'dt': 'end'})
