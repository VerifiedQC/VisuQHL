"""The count columns of Table 1, read from the data files in app/proofs of the checkout (read only, no run).

usage: python measurements/counts.py [--json FILE]

Per example: Qubits (len(qubits)), Lines (len(source), the program text with its assertions), Loops (while statements),
Rule appl. (nodes of the tree without entail), VC (nodes with entail), checked and tested (their status), and
Γ rows (types.check.agree, the rows of the Γ column that agree with the symbolic simulation; -- where the example is
not simulated). Annot. comes from the runs (table1.py, summary.json). A line after the totals splits the verification
conditions by kind: entailments of Rule-Conseq (Conseq), distinctness formulas (Dist) and premises φ → t ≥ 0 of
Rule-Loop-tot (arith).
"""
import collections
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
PROOFS = os.path.join(os.path.dirname(HERE), 'app', 'proofs')
ORDER = ['qft', 'rus', 'bell', 'parh', 'cluster', 'qftq', 'iqft', 'qpe', 'trotter', 'bk', 'hubbardlcu', 'hubbardqsp', 'tgate', 'qftloop']


def load(key):
    t = open(os.path.join(PROOFS, key + '.gen.js'), encoding='utf-8').read()
    return json.loads(t[t.index('] = ') + 4:].rstrip().rstrip(';'))


def nodes(n):
    yield n
    for k in n['kids']:
        yield from nodes(k)


def stmts(s):
    yield s
    for t in s.get('items') or []:
        yield from stmts(t)
    for a in ('body', 's1', 's0'):
        if s.get(a):
            yield from stmts(s[a])


rows = {}
for key in ORDER:
    d = load(key)
    ns = list(nodes(d['tree']))
    vcs = [n for n in ns if n.get('entail')]
    st = collections.Counter(n['status'] for n in vcs)
    chk = (d.get('types') or {}).get('check')
    rows[key] = {'qubits': len(d['qubits']), 'lines': len(d['source']), 'loops': sum(1 for s in stmts(d['program']) if s['kind'] == 'while'),
                 'rules': sum(1 for n in ns if not n.get('entail')), 'vc': len(vcs), 'checked': st['checked'], 'tested': st['tested'],
                 'other_marks': {k: v for k, v in st.items() if k not in ('checked', 'tested')},
                 'gamma_rows': chk['agree'] if chk and d.get('states') else None,
                 'kinds': dict(collections.Counter(n['rule'] for n in vcs))}
print(f"{'key':11}{'Qubits':>7}{'Lines':>6}{'Loops':>6}{'Rules':>6}{'VC':>5}{'checked':>8}{'tested':>7}{'Γ rows':>7}")
for k, r in rows.items():
    print(f"{k:11}{r['qubits']:>7}{r['lines']:>6}{r['loops']:>6}{r['rules']:>6}{r['vc']:>5}{r['checked']:>8}{r['tested']:>7}"
          f"{r['gamma_rows'] if r['gamma_rows'] is not None else '--':>7}{'  other marks ' + str(r['other_marks']) if r['other_marks'] else ''}")
tot = {c: sum(r[c] for r in rows.values()) for c in ('lines', 'loops', 'rules', 'vc', 'checked', 'tested')}
tot['gamma_rows'] = sum(r['gamma_rows'] or 0 for r in rows.values())
kinds = collections.Counter()
for r in rows.values():
    kinds.update(r['kinds'])
print(f"{'Total':11}{'':>7}{tot['lines']:>6}{tot['loops']:>6}{tot['rules']:>6}{tot['vc']:>5}{tot['checked']:>8}{tot['tested']:>7}{tot['gamma_rows']:>7}")
print('verification conditions by kind:', dict(kinds))
print('examples with every verification condition checked:', sum(1 for r in rows.values() if r['checked'] == r['vc']))
if '--json' in sys.argv:
    json.dump({'rows': rows, 'total': tot, 'kinds': dict(kinds)}, open(sys.argv[sys.argv.index('--json') + 1], 'w'), indent=1)
