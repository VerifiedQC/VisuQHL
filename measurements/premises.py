"""The two premises of the soundness proposition of the paper, checked for every example.

usage: python measurements/premises.py --out DIR [--python PY] [--keep-copy] [example ...]

The project is copied into a temporary directory (common.copy_project), and premises_runner.py runs once for each
example script of the copy. Results go to DIR: <name>.json for each example, premises.json with one summary per example,
and premises.txt, a table with the columns below. No time is measured here.

Columns of premises.txt. `proof`: finished when the derivation has no tested, failed or open verification condition
and SymPy proved every matrix that it evaluates legal (no matrix note).
`gates` and `predicates`: the instances that satisfy the premise with an exact proof, out of all instances; an
instance is a gate or a named predicate at one value of its arguments. `result`:
  proved                    every instance is proved
  proved for a unit state   as above, where a predicate is at most I exactly when the input amplitudes have norm 1
  numeric                   every instance holds, some on floating-point samples only
  not for all values        some member of a family is not defined, or does not satisfy the premise
`not reached`: the instances among them that the derivation never evaluates.
"""
import argparse
import collections
import json
import os
import subprocess
import sys

import common

HERE = os.path.dirname(os.path.abspath(__file__))


def verdict(r):
    if 'error' in r:
        return 'undefined'
    if r['kind'] == 'gate':
        return r['unitary'].split(':')[0]
    lo, up = r['lower'].split(':')[0], r['upper'].split(':')[0]
    if 'illegal' in (lo, up):
        return 'illegal'
    if lo == 'proved' and up in ('proved', 'proved for a unit state'):
        return up
    return 'numeric'


def summary(d):
    c = collections.Counter((r['kind'], verdict(r)) for r in d['instances'])
    bad = [r for r in d['instances'] if verdict(r) in ('undefined', 'illegal')]
    vs = {v for _, v in c}
    result = ('not for all values' if bad or d['not_enumerated'] else 'numeric' if 'numeric' in vs else
              'proved for a unit state' if 'proved for a unit state' in vs else 'proved')
    exact = ('proved', 'proved for a unit state')
    n = {k: sum(v for (kind, _), v in c.items() if kind == k) for k in ('gate', 'predicate')}
    ok = {k: sum(v for (kind, w), v in c.items() if kind == k and w in exact) for k in ('gate', 'predicate')}
    st = d['status_counts']
    return {'example': d['example'], 'finished': not any(st.get(k) for k in ('tested', 'fails', 'hole')) and not d['matrix_notes'],
            'numeric_context': d['numeric_context'], 'gates': n['gate'], 'gates_proved': ok['gate'],
            'predicates': n['predicate'], 'predicates_proved': ok['predicate'], 'result': result,
            'not_reached': sum(1 for r in d['instances'] if not r['used']),
            'not_satisfied': [{'kind': r['kind'], 'name': r['name'], 'args': r['args'], 'used': r['used'],
                               'why': verdict(r)} for r in bad],
            'not_enumerated': d['not_enumerated']}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', required=True)
    ap.add_argument('--python', default=sys.executable)
    ap.add_argument('--keep-copy', action='store_true')
    ap.add_argument('examples', nargs='*')
    a = ap.parse_args()
    out = common.outdir(a.out)
    names = a.examples or common.EXAMPLES
    copy = common.copy_project()
    rows = []
    try:
        for name in names:
            f = os.path.join(out, name + '.json')
            if os.path.exists(f):
                os.remove(f)
            r = subprocess.run([a.python, os.path.join(HERE, 'premises_runner.py'), copy, name, f], capture_output=True,
                               text=True, env=common.run_env(), timeout=common.LIMIT)
            if not os.path.exists(f):
                sys.exit(f'{name}: no result (exit {r.returncode}): {(r.stderr or "").strip().splitlines()[-1:]}')
            rows.append(summary(json.load(open(f))))
            print(name, rows[-1]['result'], flush=True)
    finally:
        common.remove_copy(copy, a.keep_copy)
    json.dump(rows, open(os.path.join(out, 'premises.json'), 'w'), indent=1)
    lines = [f'{"example":<12} {"proof":<9} {"gates":>9} {"predicates":>11} {"not reached":>12}  result']
    for s in rows:
        lines.append(f'{s["example"]:<12} {"finished" if s["finished"] else "tested":<9} '
                     f'{str(s["gates_proved"]) + "/" + str(s["gates"]):>9} '
                     f'{str(s["predicates_proved"]) + "/" + str(s["predicates"]):>11} {s["not_reached"]:>12}  {s["result"]}')
    fin = [s for s in rows if s['finished']]
    lines.append('')
    lines.append(f'finished proofs: {len(fin)}; of these, every instance proved: '
                 f'{sum(1 for s in fin if s["result"] in ("proved", "proved for a unit state"))} '
                 f'({sum(1 for s in fin if s["result"] == "proved for a unit state")} for a unit input state)')
    open(os.path.join(out, 'premises.txt'), 'w').write('\n'.join(lines) + '\n')
    print('\n'.join(lines))


if __name__ == '__main__':
    main()
