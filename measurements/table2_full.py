"""The warm-up of a Table 2 cell that runs the whole per-size script as a user runs it, with its parts timed.

usage: python table2_full.py <project copy> <script name without .py, e.g. parh_n4> <out.json>

Timers (wrappers only, nothing in the generator changes):
  qhlgen.Generator.generate   wall time of the derivation (the script's "generated in"), and its VC marks
  simulate.Simulator.run      the symbolic simulation
  simulate.states_payload     the states shown in the viewer
  sessions.session_types      the Γ column by the typing rules, with its check against the simulation
  qhlgen.export_js            writing the data file (into the copy's app/proofs)
  script                      wall time of the whole script
Γ check: session_types returns check = {'rows', 'agree', 'conservative'}; an unsound Γ raises AssertionError, which is
recorded. The record is rewritten after every phase, so a killed run leaves what it got to.
"""
import json
import os
import runpy
import sys
import time
import traceback

proj, name, out = sys.argv[1], sys.argv[2], sys.argv[3]
GEN = os.path.join(proj, 'generator')
sys.path.insert(0, GEN)

import qhlgen  # noqa: E402
import sessions  # noqa: E402
import simulate  # noqa: E402

R = {'name': name, 'phases': {}, 'started': time.strftime('%Y-%m-%d %H:%M:%S')}


def dump():
    json.dump(R, open(out, 'w'), indent=1)


def nodes(n):
    yield n
    for k in n['kids']:
        yield from nodes(k)


def timed(label, f, after=None):
    def w(*a, **k):
        t0 = time.perf_counter()
        r = f(*a, **k)
        dt = time.perf_counter() - t0
        R['phases'][label] = R['phases'].get(label, 0.0) + dt
        if after:
            after(r)
        print(f'PHASE {label} {dt:.3f}s', flush=True)
        dump()
        return r
    return w


def gen_after(root):
    vcs = [n for n in nodes(root) if n.get('entail')]
    st = {}
    for n in vcs:
        st[n['status']] = st.get(n['status'], 0) + 1
    R['rule_applications'] = sum(1 for n in nodes(root) if not n.get('entail'))
    R['vc'] = len(vcs)
    R['vc_status'] = st


qhlgen.Generator.generate = timed('generate', qhlgen.Generator.generate, gen_after)
simulate.Simulator.run = timed('simulate', simulate.Simulator.run)
simulate.states_payload = timed('states_payload', simulate.states_payload)
_st = sessions.session_types


def session_types(*a, **k):
    t0 = time.perf_counter()
    try:
        r = _st(*a, **k)
    except Exception as e:  # noqa: BLE001 - an unsound Γ raises AssertionError
        R['phases']['session_types'] = time.perf_counter() - t0
        R['gamma_error'] = f'{type(e).__name__}: {e}'
        R['gamma_traceback'] = traceback.format_exc()[-3000:]
        dump()
        raise
    R['phases']['session_types'] = time.perf_counter() - t0
    c = r.get('check') or {}
    R['gamma'] = {'rows': len(r['rows']), 'checked_rows': len(c.get('rows', {})), 'agree': c.get('agree'),
                  'conservative': c.get('conservative'), 'input_checked': r.get('input'),
                  'conservative_rows': {k: v['coarse'] for k, v in c.get('rows', {}).items() if v['status'] != 'agree'}}
    print(f'PHASE session_types {R["phases"]["session_types"]:.3f}s gamma {R["gamma"]}', flush=True)
    dump()
    return r


sessions.session_types = session_types
qhlgen.export_js = timed('export_js', qhlgen.export_js)
sys.argv = [os.path.join(GEN, 'examples', name + '.py')]
t0 = time.perf_counter()
try:
    runpy.run_path(sys.argv[0], run_name='__main__')
    R['rc'] = 0
except BaseException as e:  # noqa: BLE001
    R['rc'] = 1
    R['error'] = f'{type(e).__name__}: {e}'
    R['traceback'] = traceback.format_exc()[-3000:]
R['script_wall'] = time.perf_counter() - t0
R['finished'] = time.strftime('%Y-%m-%d %H:%M:%S')
dump()
print('SCRIPT', R['rc'], f'{R["script_wall"]:.3f}s', flush=True)
