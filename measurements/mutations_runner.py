"""One derivation of one example script of the project copy with one mutated annotation, for mutations.py.

usage: python mutations_runner.py <project copy> <script name without .py> list <out.json>
       python mutations_runner.py <project copy> <script name without .py> base <out.json>
       python mutations_runner.py <project copy> <script name without .py> <index> <out.json>

The script of the copy runs unmodified up to its first call of Generator.generate, the main derivation. That call is
intercepted: `list` writes the mutants of its annotations (the operators are listed in mutations.py), `base` runs the
derivation as the script gives it, and <index> applies mutant number <index> of that list to the program and the
annotations of the call and runs the derivation on them. The process then writes one JSON record and exits, so nothing
after the first derivation runs (no data file is written, no simulation, no locus analysis). Every mutant runs in a
fresh process, so it sees the context of a fresh run of the script, random number generator included.
"""
import collections
import contextlib
import io
import json
import os
import runpy
import sys
import time
import traceback

proj, name, mode, out = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
GEN = os.path.join(proj, 'generator')
sys.path.insert(0, GEN)

import qhlgen as Q  # noqa: E402
from qhlgen import TRUE, Assert, Bin, Monus, Num, QId, QName, Seq, Stmt, Var  # noqa: E402

MISSING = 'missing'  # the annotation is removed


def walk(s):
    """The statements of s in source order."""
    yield s
    for t in getattr(s, 'items', None) or []:
        yield from walk(t)
    for attr in ('body', 's1', 's0'):
        t = getattr(s, attr, None)
        if isinstance(t, Stmt):
            yield from walk(t)


def var_order(e, acc=None):
    """The variables of a classical expression from left to right, each once."""
    acc = [] if acc is None else acc
    if isinstance(e, Var):
        if e.name not in acc:
            acc.append(e.name)
    for f in ('l', 'r', 'e'):
        x = getattr(e, f, None)
        if x is not None and not isinstance(x, str):
            var_order(x, acc)
    return acc


def counter(loop):
    """The loop counter: the first variable of the bound function (left to right) that the loop body assigns."""
    if loop.rank is None:
        return None
    body = Q.assigned(loop.body)
    return next((v for v in var_order(loop.rank) if v in body), None)


def weaken(c):
    """One comparison made weaker by one step: < to <=, a constant bound moved by one, = to <=."""
    if not isinstance(c, Bin):
        return None
    l, r, op = c.l, c.r, c.op
    if op == '<':
        return Bin('<=', l, r)
    if op == '>':
        return Bin('>=', l, r)
    if op == '<=':
        if isinstance(l, Num):
            return Bin('<=', Num(l.value - 1), r)
        if isinstance(r, Num):
            return Bin('<=', l, Num(r.value + 1))
        return Bin('<=', l, Bin('+', r, Num(1)))
    if op == '>=':
        if isinstance(r, Num):
            return Bin('>=', l, Num(r.value - 1))
        if isinstance(l, Num):
            return Bin('>=', Num(l.value + 1), r)
        return Bin('>=', Bin('+', l, Num(1)), r)
    if op == '=':
        return Bin('<=', l, r)
    return None


def plus1(v):
    return Bin('+', Var(v), Num(1))


def minus1(v):
    return Bin('-', Var(v), Num(1))


def qshift(a, v, step):
    """The variable v in the arguments of the predicate a replaced by step(v); None when v does not occur there."""
    if v is None or not isinstance(a, QName) or v not in Q.qfree(a):
        return None
    return Q.qsubst(a, v, step(v))


def ctext(e):
    return Q.show(e, False)


def qtext(a):
    return Q.qshow(a, False)


def atext(kind, v):
    if v is None or v == MISSING:
        return '(none)'
    if kind == 'bound function':
        return ctext(v)
    return f'({ctext(v[0])}, {qtext(v[1])})'


def build(gen, prog, pre, post):
    """Every mutant of every annotation of this derivation, in a fixed order: for each loop (program order) its loop
    invariant and its bound function, then the intermediate assertions (program order). Each entry: the annotation, the
    operator, the new value (MISSING for a removed annotation) and, for a mutant that is not run, the reason."""
    lps = Q.loops(prog)
    asserts = [s for s in walk(prog) if isinstance(s, Assert)]
    outline = [pre] + [gen.annotations[s.name] for s in asserts] + [post]  # pre, the assertions in order, post
    muts = []

    def add(kind, target, line, index, ops, orig):
        seen = []
        for op, new in ops:
            m = {'kind': kind, 'target': target, 'line': line, 'index': index, 'operator': op,
                 'before': atext(kind, orig), 'after': None, 'skip': None, 'new': new}
            if new is None:
                m['skip'] = 'not applicable'
            else:
                m['after'] = atext(kind, new)
                if new == orig:
                    m['skip'] = 'unchanged'
                elif new in seen:
                    m['skip'] = 'duplicate'
                else:
                    seen.append(new)
            muts.append(m)

    for i, lp in enumerate(lps):
        v = counter(lp)
        target = f'loop {i + 1} (line {lp.line}, counter {v})'
        if lp.invariant is not None:
            phi, a = lp.invariant
            parts = Q.conj_parts(phi) if phi != TRUE else []
            ops = []
            for k in range(len(parts)):
                ops.append((f'inv-drop-conjunct-{k + 1}', (Q.conj(*(parts[:k] + parts[k + 1:])), a)))
            for k, c in enumerate(parts):
                w = weaken(c)
                ops.append((f'inv-weaken-conjunct-{k + 1}', None if w is None else (Q.conj(*(parts[:k] + [w] + parts[k + 1:])), a)))
            ops.append(('inv-shift-counter-classical', (Q.csubst(phi, v, plus1(v)), a) if v is not None and v in Q.cfree(phi) else None))
            ops.append(('inv-classical-true', (TRUE, a)))
            ops.append(('inv-quantum-I', (phi, QId())))
            for op, step in (('inv-shift-counter-quantum+1', plus1), ('inv-shift-counter-quantum-1', minus1)):
                b = qshift(a, v, step)
                ops.append((op, None if b is None else (phi, b)))
            if len(lps) > 1:  # the quantum part of the next loop's invariant (cyclic)
                other = lps[(i + 1) % len(lps)].invariant
                swap = other[1] if other is not None else None
            else:  # one loop: the quantum part of the precondition
                swap = pre[1]
            ops.append(('inv-quantum-swap', None if swap is None else (phi, swap)))
            ops.append(('inv-missing', MISSING))
            add('loop invariant', target, lp.line, i, ops, lp.invariant)
        if lp.rank is not None:
            t = lp.rank
            ops = [('bound-constant-0', Num(0)),
                   ('bound-counter', Var(v) if v is not None else None),
                   ('bound-minus-1', Bin('-', t, Num(1))),
                   ('bound-missing', MISSING)]
            add('bound function', target, lp.line, i, ops, t)
    for j, s in enumerate(asserts):
        ann = gen.annotations[s.name]
        phi, a = ann
        args_vars = [x for t in (a.args if isinstance(a, QName) else ()) for x in var_order(t)]
        ops = [('assert-next', outline[j + 2]),
               ('assert-previous', outline[j]),
               ('assert-shift-argument+1', (phi, Q.qsubst(a, args_vars[0], plus1(args_vars[0]))) if args_vars else None),
               ('assert-true-I', (TRUE, QId())),
               ('assert-missing', MISSING)]
        add('intermediate assertion', f'assert {s.name} (line {s.line})', s.line, j, ops, ann)
    for n, m in enumerate(muts):
        m['id'] = f'{name}:{n}:{m["kind"].replace(" ", "-")}:{m["index"] + 1}:{m["operator"]}'
    return muts


def remove_stmt(prog, target):
    """Remove the statement object target from the sequence that holds it."""
    for s in walk(prog):
        if isinstance(s, Seq) and any(t is target for t in s.items):
            s.items = [t for t in s.items if t is not target]
            return
    raise ValueError('statement not found in a sequence')


def apply(m, gen, prog):
    new = None if m['new'] == MISSING else m['new']
    if m['kind'] == 'loop invariant':
        Q.loops(prog)[m['index']].invariant = new
    elif m['kind'] == 'bound function':
        Q.loops(prog)[m['index']].rank = new
    else:
        s = [t for t in walk(prog) if isinstance(t, Assert)][m['index']]
        ann = dict(gen.annotations)
        if new is None:  # the user deletes the assert statement and its entry
            remove_stmt(prog, s)
            del ann[s.name]
        else:
            ann[s.name] = new
        gen.annotations = ann


def nodes(n):
    yield n
    for k in n['kids']:
        yield from nodes(k)


def rel(path):
    path = os.path.abspath(path)
    if path.startswith(os.path.abspath(proj) + os.sep):
        return os.path.relpath(path, proj)
    parts = path.split(os.sep)
    return parts[parts.index('site-packages') + 1] if 'site-packages' in parts else os.path.basename(path)


def relation(ctx, new, old):
    """How the mutated classical part relates to the original under the declared ranges (Z3)."""
    fwd = Q.check_classical(ctx, old, new)[0] == 'proved'   # the original implies the mutant
    back = Q.check_classical(ctx, new, old)[0] == 'proved'  # the mutant implies the original
    return 'equivalent' if fwd and back else 'weaker' if fwd else 'stronger' if back else 'incomparable'


def short(s, n=400):
    s = ' '.join(str(s).split())
    return s if len(s) <= n else s[:n] + ' ...'


def write(rec):
    with open(out, 'w') as f:
        json.dump(rec, f, indent=1, ensure_ascii=False)
    sys.stdout.flush()
    os._exit(0)


_gen = Q.Generator.generate


def generate(self, prog, pre, post):
    muts = build(self, prog, pre, post)
    if mode == 'list':
        write([{k: v for k, v in m.items() if k != 'new'} for m in muts])
    m, orig = None, [lp.invariant for lp in Q.loops(prog)]
    if mode != 'base':
        m = muts[int(mode)]
        assert m['skip'] is None, m['id']
        apply(m, self, prog)
    numeric = self.ctx.sampler is not None
    buf = io.StringIO()
    t0 = time.perf_counter()
    root, err = None, None
    try:
        with contextlib.redirect_stdout(buf):
            root = _gen(self, prog, pre, post)
    except Exception as e:  # noqa: BLE001  the generator stops with an error
        err = e
    wall = time.perf_counter() - t0
    rec = {'example': name, 'mode': mode, 'numeric_context': numeric, 'wall': wall,
           'warnings': [short(l, 300) for l in buf.getvalue().splitlines() if l.startswith('warning')]}
    if m is not None:
        rec.update({k: v for k, v in m.items() if k not in ('new', 'skip')})
    if err is not None:
        tb = traceback.extract_tb(err.__traceback__)
        mine = [f for f in tb if os.path.abspath(f.filename).startswith(os.path.abspath(proj) + os.sep)]
        rec.update({'outcome': 'error', 'error_class': type(err).__name__, 'error_message': short(err),
                    'raised_in': f'{rel(tb[-1].filename)}:{tb[-1].name}' if tb else '',
                    'last_project_frame': f'{rel(mine[-1].filename)}:{mine[-1].name}' if mine else '',
                    'in_example_code': any(rel(f.filename).startswith(os.path.join('generator', 'examples')) for f in tb[1:])})
        write(rec)
    ns = list(nodes(root))
    vcs = [n for n in ns if n.get('entail')]
    st = dict(collections.Counter(n['status'] for n in vcs))
    rule_holes = [n for n in ns if not n.get('entail') and n['status'] == 'hole']
    fails = [n for n in vcs if n['status'] == 'fails']
    holes = rule_holes + [n for n in vcs if n['status'] == 'hole']
    if fails:
        outcome = 'fails'
    elif holes:
        outcome = 'hole only'
    elif st.get('tested') and not numeric:
        outcome = 'tested only'  # an exact example with a sampled condition: not a proof, not refuted
    else:
        outcome = 'passes all checks'
    rec.update({
        'outcome': outcome, 'rule_applications': len(ns) - len(vcs), 'rule_holes': len(rule_holes), 'vc': len(vcs),
        'vc_status': st, 'checked': st.get('checked', 0), 'tested': st.get('tested', 0), 'fails': st.get('fails', 0),
        'hole': st.get('hole', 0), 'loop_rules': dict(collections.Counter(n['rule'] for n in ns if n['rule'] in ('Loop-tot', 'Loop-par'))),
        'partial_correctness': any(n['rule'] == 'Loop-par' for n in ns),
        'matrix_notes': self.ctx.matrix_notes(),
    })
    if fails:
        f = fails[0]
        rec['first_counterexample'] = {'rule': f['rule'], 'lhs': short(Q.text_pair(self, f['lhs']), 300),
                                       'rhs': short(Q.text_pair(self, f['rhs']), 300), 'note': short(f['note'])}
    if holes:
        causes = []
        for n in holes:
            c = short(n['note'] or n['rule'], 300)
            if c not in causes:
                causes.append(c)
        rec['hole_causes'] = causes[:6]
    if m is not None and m['kind'] == 'loop invariant' and m['new'] != MISSING and m['new'][0] != orig[m['index']][0]:
        rec['classical_relation'] = relation(self.ctx, m['new'][0], orig[m['index']][0])
    write(rec)


Q.Generator.generate = generate
sys.argv = [os.path.join(GEN, 'examples', name + '.py')]
runpy.run_path(sys.argv[0], run_name='__main__')
with open(out, 'w') as f:
    json.dump({'example': name, 'mode': mode, 'outcome': 'no derivation', 'note': 'the script never called generate'}, f)
