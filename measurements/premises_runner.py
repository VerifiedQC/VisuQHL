"""The two premises of the soundness proposition of the paper, checked on the main derivation of one example script.

usage: python premises_runner.py <project copy> <script name without .py> <out.json>

premises.py starts it once for every example. Nothing in the generator changes: the script of the copy runs unmodified,
Generator.generate is wrapped, and the process exits after the first (main) derivation.

Premise 1: every named predicate A satisfies 0 <= A <= I for all values of its arguments.
Premise 2: every gate is unitary for all values of its arguments.
The predicates and gates are those of the specification, the annotations, the program and every assertion of the
derivation tree. "All values" are the values that the argument expressions of these references take when each
classical variable in them takes every value of its declared range, whether or not the derivation reaches that value.
A family is not called at other arguments. A variable without a finite range is listed as not enumerated.

Exact contexts. A gate is classified by qhlgen.classify_gate, a predicate by qhlgen.classify_matrix (0 <= A). For
A <= I a constant matrix is decided by SymPy (I - A >= 0). A matrix with symbols is first tested on 12 random values
of its parameters, the amplitudes of a state scaled to a unit vector. Then SymPy proves the identity r * A*A = tr(A) * A for an integer r read from a
sample. Every eigenvalue of A is then 0 or c = tr(A) / r for every value of the symbols, so A <= I holds exactly when
c <= 1, and c is compared with 1 and with the squared norm of the amplitudes. "proved for a unit state" means that c is
this squared norm. Without this identity the result is numeric evidence.
Numeric contexts (trotter, hubbardlcu, hubbardqsp). Every matrix is evaluated on the samples of the context, and the
result is numeric evidence.
Each instance also records `used`: whether the generator evaluated it during this derivation.
"""
import itertools
import json
import math
import signal
import os
import random
import runpy
import sys
import time

MAIN = __name__ == '__main__'
proj = sys.argv[1] if MAIN else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
name, out = (sys.argv[2], sys.argv[3]) if MAIN else (None, None)
GEN = os.path.join(proj, 'generator')
sys.path.insert(0, GEN)

import numpy as np  # noqa: E402
import sympy as sp  # noqa: E402
import qhlgen  # noqa: E402
from qhlgen import FB, FU, MSum, QCase, QMark, QName, If, Seq, Unitary, While, Assert  # noqa: E402

_generate = qhlgen.Generator.generate


def collect(gen, prog, pre, post, root):
    refs = {}

    def visit(a):
        if isinstance(a, QName):
            refs.setdefault(('predicate', a.name, tuple(a.args)), None)
        elif isinstance(a, FU):
            refs.setdefault(('gate', a.gate, tuple(a.params)), None)
            visit(a.a)
        elif isinstance(a, MSum):
            for _, b in a.branches:
                visit(b)
        elif isinstance(a, QCase):
            visit(a.a1)
            visit(a.a0)
        elif isinstance(a, (FB, QMark)):
            visit(a.a)

    def pair(p):
        if isinstance(p, tuple) and len(p) == 2:
            visit(p[1])

    def tree(n):
        for k in ('pre', 'post', 'lhs', 'rhs'):
            if k in n:
                pair(n[k])
        for kid in n.get('kids', ()):
            tree(kid)

    def walk(s):
        if isinstance(s, Seq):
            for t in s.items:
                walk(t)
        elif isinstance(s, While):
            if s.invariant is not None:
                pair(s.invariant)
            walk(s.body)
        elif isinstance(s, If):
            walk(s.s1)
            walk(s.s0)
        elif isinstance(s, Assert) and s.name in gen.annotations:
            pair(gen.annotations[s.name])
        elif isinstance(s, Unitary):
            refs.setdefault(('gate', s.gate, tuple(s.params)), None)

    pair(pre)
    pair(post)
    tree(root)
    walk(prog)
    return list(refs)


def instances(ctx, refs):
    """(kind, name, argument values) -> the references it comes from; and the references that cannot be enumerated."""
    inst, open_ = {}, []
    for kind, nm, args in refs:
        table = ctx.gates if kind == 'gate' else ctx.preds
        if not callable(table[nm]):
            inst.setdefault((kind, nm, ()), set()).add(())
            continue
        args = tuple(qhlgen.unmark(a) for a in args)
        vs = sorted(set().union(*(qhlgen.cfree(a) for a in args))) if args else []
        ranges = [ctx.values(v) for v in vs]
        unbounded = [v for v, r in zip(vs, ranges) if r is None]
        if unbounded:
            open_.append({'kind': kind, 'name': nm, 'unbounded': unbounded})
            continue
        for vals in itertools.product(*ranges):
            env = dict(zip(vs, vals))
            try:
                av = tuple(qhlgen.ceval(a, env) for a in args)
            except Exception as e:  # an argument that has no value in this state
                inst.setdefault((kind, nm, ('?',) + tuple(vals)), set()).add(f'argument error: {type(e).__name__}: {e}')
                continue
            inst.setdefault((kind, nm, av), set())
    return inst, open_


class Timeout(Exception):
    pass


def _alarm(signum, frame):
    raise Timeout()


signal.signal(signal.SIGALRM, _alarm)


def points(ctx, m, k=12):
    """k floating-point values of m: real parameters uniform in [0, 2pi), complex ones random, and the complex ones
    of each declared state (or all of them, when no state is declared) scaled to a unit vector."""
    syms = sorted(m.free_symbols, key=str)
    if not syms:
        return [np.asarray(m.evalf(30), dtype=complex)], 'none'
    groups = [tuple(g) for g in ctx.normalized]
    grouped = {x for g in groups for x in g}
    rest = tuple(x for x in syms if x.is_real is not True and x not in grouped)
    label = 'declared states' if groups and not rest else 'all complex parameters taken as one state'
    if rest:
        groups = groups + [rest]
    f = sp.lambdify(syms, m, 'numpy')
    rng, out = random.Random(1), []
    for _ in range(k):
        val = {x: (rng.uniform(0, 2 * math.pi) if x.is_real else complex(rng.gauss(0, 1), rng.gauss(0, 1))) for x in syms}
        for g in groups:
            nrm = math.sqrt(sum(abs(val[x]) ** 2 for x in g if x in val)) or 1.0
            for x in g:
                if x in val:
                    val[x] /= nrm
        out.append(np.asarray(f(*[val[x] for x in syms]), dtype=complex))
    return out, label


def exact_pred(ctx, m):
    """(lower, upper, note): what is known about 0 <= m and m <= I."""
    n = m.shape[0]
    low = qhlgen.classify_matrix(m, ctx.samples, normalized=ctx.normalized)
    lower = 'illegal: ' + low.detail if low.status == 'illegal' else low.psd if low.hermitian == 'proved' else 'numeric'
    if not m.free_symbols:
        e = qhlgen._exact_psd(sp.eye(n) - m)
        if e is not None:
            return lower, ('proved' if e else 'illegal: I - P is not positive semidefinite'), ''
    pts, label = points(ctx, m)
    hi = max(float(np.linalg.eigvalsh((a + a.conj().T) / 2).max()) for a in pts)
    if hi > 1 + 1e-8:
        return lower, f'illegal: highest eigenvalue {hi:.6g} on a sample ({label})', ''
    # Exact: r * m*m = tr(m) * m for every value of the symbols, with the integer r read from a sample. Every eigenvalue
    # of the Hermitian m is then 0 or c = tr(m) / r, so m <= I holds exactly when c <= 1. The identity is the proof: r
    # is a guess, and a wrong guess makes the identity fail.
    if low.hermitian != 'proved':
        return lower, 'numeric', 'not proved Hermitian'
    a = pts[0]
    t1, t2 = np.trace(a).real, np.trace(a @ a).real
    if t2 < 1e-12:
        return lower, 'numeric', 'zero on the first sample'
    r = round(t1 * t1 / t2)
    tr = m.trace()
    signal.alarm(90)
    try:
        mult = qhlgen._zero_matrix(r * (m * m) - tr * m)
    except Timeout:
        return lower, 'numeric', 'exact test timed out'
    finally:
        signal.alarm(0)
    if not mult:
        return lower, 'numeric', 'not shown to be a multiple of a projector'
    c = tr / r
    amps = [x for x in sorted(m.free_symbols, key=str) if x.is_real is not True]
    cands = [('1', sp.Integer(1))] + [('|' + '|^2+|'.join(map(str, g)) + '|^2', sum(x * sp.conjugate(x) for x in g)) for g in ctx.normalized]
    if amps:
        cands.append(('|' + '|^2+|'.join(map(str, amps)) + '|^2', sum(x * sp.conjugate(x) for x in amps)))
    signal.alarm(90)
    try:
        for lab, s in cands:
            if qhlgen._simplify(sp.expand(c - s)) == 0:
                return lower, ('proved' if lab == '1' else 'proved for a unit state'), f'eigenvalues 0 and c (r * P*P = tr(P) * P with r = {r}), c = {lab}'
    except Timeout:
        return lower, 'numeric', 'exact test timed out'
    finally:
        signal.alarm(0)
    return lower, 'numeric', f'eigenvalues 0 and c (r * P*P = tr(P) * P with r = {r}), c = {sp.simplify(c)}'


def numeric(ctx, kind, nm, av):
    rng = random.Random(0)
    worst_u, lo, hi = 0.0, float('inf'), float('-inf')
    table = ctx.gates if kind == 'gate' else ctx.preds
    f = table[nm]
    k = max(1, ctx.samples)
    for i in range(k):
        S = ctx.draw(rng, i + 1)
        m = np.asarray(f(S, *av) if callable(f) else f, dtype=complex)
        if kind == 'gate':
            worst_u = max(worst_u, float(np.abs(m.conj().T @ m - np.eye(m.shape[0])).max()))
        else:
            ev = np.linalg.eigvalsh((m + m.conj().T) / 2)
            lo, hi = min(lo, float(ev.min())), max(hi, float(ev.max()))
            worst_u = max(worst_u, float(np.abs(m - m.conj().T).max()))
    if kind == 'gate':
        return {'unitary': 'numeric' if worst_u <= 1e-8 else f'illegal: |U^dag U - I| = {worst_u:.3g}', 'samples': k}
    return {'lower': 'numeric' if lo >= -1e-8 and worst_u <= 1e-8 else f'illegal: lowest eigenvalue {lo:.3g}',
            'upper': 'numeric' if hi <= 1 + 1e-8 else f'illegal: highest eigenvalue {hi:.6g}', 'min': lo, 'max': hi, 'samples': k}


def generate(self, prog, pre, post):
    root = _generate(self, prog, pre, post)
    ctx = self.ctx
    t0 = time.time()
    used = set(ctx.legal)  # the instances that the generator evaluated in this run
    matrix_notes = ctx.matrix_notes()  # the matrices of this derivation that SymPy did not prove legal
    refs = collect(self, prog, pre, post, root)
    inst, open_ = instances(ctx, refs)
    rows = []
    for (kind, nm, av), errs in sorted(inst.items(), key=lambda kv: (kv[0][0], kv[0][1], str(kv[0][2]))):
        row = {'kind': kind, 'name': nm, 'args': [str(a) for a in av], 'used': (kind, nm, tuple(av)) in used}
        if errs - {()}:
            row['error'] = sorted(e for e in errs if e != ())
            rows.append(row)
            continue
        try:
            if ctx.sampler is not None:
                row.update(numeric(ctx, kind, nm, av))
            elif kind == 'gate':
                leg = qhlgen.classify_gate(ctx.gate_matrix(nm, av), ctx.samples, normalized=ctx.normalized)
                row['unitary'] = leg.holds if leg.status != 'illegal' else 'illegal: ' + leg.detail
            else:
                p = ctx.preds[nm]
                row['lower'], row['upper'], row['note'] = exact_pred(ctx, sp.Matrix(p(*av) if callable(p) else p))
        except Exception as e:  # a member of the family that is not defined for these arguments
            row['error'] = [f'{type(e).__name__}: {e}'[:300]]
        rows.append(row)
    json.dump({'example': name, 'numeric_context': ctx.sampler is not None, 'status_counts': qhlgen.summarize(root),
               'matrix_notes': matrix_notes,
               'normalized': [[str(x) for x in g] for g in ctx.normalized], 'params': [str(p) for p in ctx.params],
               'cvars': {k: (list(v) if isinstance(v, (tuple, list)) else v) for k, v in ctx.cvars.items()},
               'references': len(refs), 'not_enumerated': open_, 'instances': rows, 'seconds': round(time.time() - t0, 2)},
              open(out, 'w'), indent=1)
    sys.stdout.flush()
    os._exit(0)


if MAIN:
    qhlgen.Generator.generate = generate
    script = os.path.join(GEN, 'examples', name + '.py')
    sys.argv = [script]
    os.chdir(os.path.join(GEN, 'examples'))
    runpy.run_path(script, run_name='__main__')
