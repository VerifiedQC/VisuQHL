"""qhlgen: generate QHL+ derivation sketches, with holes.

Given a program, a specification and loop annotations, qhlgen applies the QHL+ proof rules backwards and checks every
verification condition: classical implications with Z3, quantum operator inequalities with SymPy (NumPy in a numeric context).
Rule keys: Skip, Ass, Init, Uni, MeasΣ (QEDIA's all-outcome Axiom-Meas), Seq, Cond, Conseq, Loop-tot. Derivations are for total
correctness, so a loop without a bound function (`rank`) is a hole.
Whatever cannot be generated or checked becomes a hole. Holes are expected; this is not a verifier.
"""
from __future__ import annotations

import itertools
import json
import math
import numbers
import random
import re
from dataclasses import dataclass, fields, is_dataclass

import mpmath
import sympy as sp
import z3

# ---------------------------------------------------------------- classical expressions


@dataclass(frozen=True)
class Var:
    name: str


@dataclass(frozen=True)
class Num:
    value: int

    def __post_init__(self):
        # Fixed-width scalar arithmetic can wrap before an argument reaches a predicate.
        if isinstance(self.value, bool) or not isinstance(self.value, numbers.Integral):
            raise TypeError('Num requires an integer')
        object.__setattr__(self, 'value', int(self.value))


@dataclass(frozen=True)
class BoolC:
    value: bool


@dataclass(frozen=True)
class Bin:
    op: str  # + - * = != < <= > >= and or
    l: object
    r: object


@dataclass(frozen=True)
class Not:
    e: object


@dataclass(frozen=True)
class Monus:  # natural-number subtraction
    l: object
    r: object


@dataclass(frozen=True)
class CHole:
    reason: str = ''


@dataclass(frozen=True)
class Dist:  # Ying's distinctness formula Dist(q̄), eq. (2): the qubit references denote different qubits
    qs: tuple


@dataclass(frozen=True)
class Mark:  # display only: what a substitution inserted (cls 'sb') or the variable it replaced ('sbx')
    e: object
    cls: str = 'sb'


def unmark(e):
    if isinstance(e, Mark):
        return unmark(e.e)
    if isinstance(e, Bin):
        return Bin(e.op, unmark(e.l), unmark(e.r))
    if isinstance(e, Not):
        return Not(unmark(e.e))
    if isinstance(e, Monus):
        return Monus(unmark(e.l), unmark(e.r))
    if isinstance(e, Dist):
        return Dist(tuple(QRef(q.arr, unmark(q.idx)) if isinstance(q, QRef) else q for q in e.qs))
    return e


TRUE = BoolC(True)
FALSE = BoolC(False)
CMP = ('=', '!=', '<', '<=', '>', '>=')


def csubst(e, x, v):
    if isinstance(e, Var):
        return v if e.name == x else e
    if isinstance(e, Mark):
        return Mark(csubst(e.e, x, v), e.cls)
    if isinstance(e, Bin):
        return Bin(e.op, csubst(e.l, x, v), csubst(e.r, x, v))
    if isinstance(e, Not):
        return Not(csubst(e.e, x, v))
    if isinstance(e, Monus):
        return Monus(csubst(e.l, x, v), csubst(e.r, x, v))
    if isinstance(e, Dist):
        return Dist(tuple(ref_subst(q, x, v) for q in e.qs))
    return e


def csimp(e):
    """Fold the parts of a classical expression that have no variables left, e.g. after a measurement
    outcome has been substituted: (1 = 1 and s = 0) becomes s = 0, (0 = 1 and ...) becomes false."""
    if isinstance(e, Not):
        x = csimp(e.e)
        return BoolC(not x.value) if isinstance(x, BoolC) else Not(x)
    if isinstance(e, Monus):
        l, r = csimp(e.l), csimp(e.r)
        return Num(max(l.value - r.value, 0)) if isinstance(l, Num) and isinstance(r, Num) else Monus(l, r)
    if isinstance(e, Mark):
        return Mark(csimp(e.e), e.cls)
    if isinstance(e, Dist):  # decided once no subscript has a variable left, or when no two references can clash
        if not dist_pairs(e.qs):
            return TRUE
        return e if any(ref_free(q) for q in e.qs) else BoolC(dist_holds(e, {}))
    if isinstance(e, Bin):
        l, r = csimp(e.l), csimp(e.r)
        g = lambda t: t.e if isinstance(t, Mark) and isinstance(t.e, (Num, BoolC)) else t  # noqa: E731
        if e.op in ('and', 'or'):
            l, r = (g(l) if g(l) in (TRUE, FALSE) else l), (g(r) if g(r) in (TRUE, FALSE) else r)
        if e.op == 'and':
            if FALSE in (l, r):
                return FALSE
            return r if l == TRUE else l if r == TRUE else Bin('and', l, r)
        if e.op == 'or':
            if TRUE in (l, r):
                return TRUE
            return r if l == FALSE else l if r == FALSE else Bin('or', l, r)
        if isinstance(g(l), (Num, BoolC)) and isinstance(g(r), (Num, BoolC)):
            v = ceval(Bin(e.op, g(l), g(r)), {})
            return BoolC(v) if isinstance(v, bool) else Num(v)
        return Bin(e.op, l, r)
    return e


def cfree(e):
    if isinstance(e, Var):
        return {e.name}
    if isinstance(e, Dist):
        return set().union(*[ref_free(q) for q in e.qs])
    if isinstance(e, Mark):
        return cfree(e.e)
    if isinstance(e, (Bin, Monus)):
        return cfree(e.l) | cfree(e.r)
    if isinstance(e, Not):
        return cfree(e.e)
    return set()


def chole(e):
    if isinstance(e, CHole):
        return True
    if isinstance(e, Mark):
        return chole(e.e)
    if isinstance(e, (Bin, Monus)):
        return chole(e.l) or chole(e.r)
    if isinstance(e, Not):
        return chole(e.e)
    return False


def conj(*es):
    parts = []
    for e in es:
        if isinstance(e, Bin) and e.op == 'and':
            parts.extend(conj_parts(e))
        else:
            parts.append(e)
    out = []
    for p in parts:
        if p == TRUE or p in out:
            continue
        if p == FALSE:
            return FALSE
        out.append(p)
    if not out:
        return TRUE
    acc = out[0]
    for p in out[1:]:
        acc = Bin('and', acc, p)
    return acc


def conj_parts(e):
    if isinstance(e, Bin) and e.op == 'and':
        return conj_parts(e.l) + conj_parts(e.r)
    return [e]


def ceval(e, env):
    if isinstance(e, Mark):
        return ceval(e.e, env)
    if isinstance(e, Dist):
        return dist_holds(e, env)
    if isinstance(e, Num):
        return e.value
    if isinstance(e, BoolC):
        return e.value
    if isinstance(e, Var):
        v = env[e.name]
        # Only the quantum state may remain symbolic in a concrete execution.
        # In particular, SymPy's structural equality j == 0 is not a guard evaluation.
        if isinstance(v, bool) or not isinstance(v, numbers.Integral):
            raise HoleError(f'{e.name} needs a concrete integer for classical evaluation')
        return int(v)
    if isinstance(e, Not):
        return not ceval(e.e, env)
    if isinstance(e, Monus):
        return max(ceval(e.l, env) - ceval(e.r, env), 0)
    a, b = ceval(e.l, env), ceval(e.r, env)
    if e.op == '^' and (not isinstance(b, numbers.Integral) or b < 0):
        raise HoleError(f'expected a nonnegative integer exponent, got {b}')
    return {
        '+': lambda: a + b, '-': lambda: a - b, '*': lambda: a * b, '^': lambda: a ** b,
        '=': lambda: a == b, '!=': lambda: a != b, '<': lambda: a < b, '<=': lambda: a <= b,
        '>': lambda: a > b, '>=': lambda: a >= b, 'and': lambda: a and b, 'or': lambda: a or b,
    }[e.op]()


POW_MAX = 64  # a variable exponent is given to Z3 exactly, as a case split over 0..POW_MAX, once that range is proved


def _z3_powers(base):
    """base^0 .. base^POW_MAX: Python integers for a constant base, otherwise products that share their prefixes."""
    if z3.is_int_value(base):
        b = base.as_long()
        return [z3.IntVal(b ** k) for k in range(POW_MAX + 1)]
    out = [z3.IntVal(1)]
    for _ in range(POW_MAX):
        out.append(out[-1] * base)
    return out


def to_z3(e, env, exact=frozenset()):
    """The Z3 term of a classical expression. A power b ^ e whose exponent is not a constant is encoded exactly only
    when e is in `exact`, the exponents that pow_ranges has proved to lie in 0..POW_MAX from the hypotheses of the
    formula at hand: it is then a case split over e = 0..POW_MAX, whose last branch cannot be reached. Any other such
    power raises PowRangeError. A power cannot be represented by a fresh integer until its exponent is
    known to be nonnegative. In particular, it cannot justify its own range check."""
    if isinstance(e, CHole):
        raise HoleError('classical part is a hole')
    if isinstance(e, Mark):
        return to_z3(e.e, env, exact)
    if isinstance(e, Dist):
        ps = [to_z3(p, env, exact) for p in dist_pairs(e.qs)]
        return z3.BoolVal(True) if not ps else ps[0] if len(ps) == 1 else z3.And(*ps)
    if isinstance(e, Num):
        return z3.IntVal(e.value)
    if isinstance(e, BoolC):
        return z3.BoolVal(e.value)
    if isinstance(e, Var):
        return env(e.name)
    if isinstance(e, Not):
        return z3.Not(to_z3(e.e, env, exact))
    if isinstance(e, Monus):
        d = to_z3(e.l, env, exact) - to_z3(e.r, env, exact)
        return z3.If(d > 0, d, 0)
    if isinstance(e, Bin) and e.op == '^':
        base = to_z3(e.l, env, exact)
        ex = unmark(e.r)
        if isinstance(ex, Num):
            if ex.value < 0:
                raise HoleError(f'negative exponent {ex.value}: not an integer power')
            out = z3.IntVal(1)
            for _ in range(ex.value):
                out = out * base
            return out
        if ex in exact:
            k_z3 = to_z3(ex, env, exact)
            powers = _z3_powers(base)
            out = z3.IntVal(0)  # not reached: the exponent was proved to lie in 0..POW_MAX
            for k in range(POW_MAX, -1, -1):
                out = z3.If(k_z3 == k, powers[k], out)
            return out
        raise PowRangeError([ex])
    a, b = to_z3(e.l, env, exact), to_z3(e.r, env, exact)
    return {
        '+': lambda: a + b, '-': lambda: a - b, '*': lambda: a * b,
        '=': lambda: a == b, '!=': lambda: a != b, '<': lambda: a < b, '<=': lambda: a <= b,
        '>': lambda: a > b, '>=': lambda: a >= b, 'and': lambda: z3.And(a, b), 'or': lambda: z3.Or(a, b),
    }[e.op]()


def _exponents(e, acc=None):
    """The non-constant exponents of the powers in a classical formula, inner ones first, without repeats."""
    acc = [] if acc is None else acc
    if isinstance(e, Mark):
        _exponents(e.e, acc)
    elif isinstance(e, Dist):
        for p in dist_pairs(e.qs):
            _exponents(p, acc)
    elif isinstance(e, Not):
        _exponents(e.e, acc)
    elif isinstance(e, (Bin, Monus)):
        _exponents(e.l, acc)
        _exponents(e.r, acc)
        if isinstance(e, Bin) and e.op == '^' and not isinstance(unmark(e.r), Num) and unmark(e.r) not in acc:
            acc.append(unmark(e.r))
    return acc


def pow_ranges(ctx, hyps, goals=()):
    """Which variable exponents in the formulas hyps and goals lie in 0..POW_MAX in every classical state that
    satisfies the hypotheses: the conjunction of hyps and the declared domains of every variable involved. Nothing is
    added to the hypotheses. Returns (exact, unproved): exact can go to to_z3, unproved is the list of the others.

    Use only conjuncts whose powers were already proved in range. Omitting any other conjunct weakens
    the hypotheses, so even an exponent occurring inside an assumption cannot justify its own encoding."""
    forms = list(hyps) + list(goals)
    pending = []
    for f in forms:
        for x in _exponents(f):
            if x not in pending:
                pending.append(x)
    exact = set()
    if not pending:
        return frozenset(), []
    dom = ctx.domain_constraints(set().union(*[cfree(f) for f in forms]))
    conjuncts = [(h, set(_exponents(h))) for f in hyps for h in conj_parts(f)]
    progress = True
    while pending and progress:
        progress = False
        hz = dom + [to_z3(h, ctx.zvar, exact) for h, deps in conjuncts if deps <= exact]
        for x in list(pending):
            try:
                xz = to_z3(x, ctx.zvar, frozenset(exact))
            except PowRangeError:  # a power inside the exponent is not proved yet
                continue
            sol = z3.Solver()
            sol.add(*hz)
            sol.add(z3.Not(z3.And(xz >= 0, xz <= POW_MAX)))
            if sol.check() == z3.unsat:
                exact.add(x)
                pending.remove(x)
                progress = True
    return frozenset(exact), pending


PREC = {'or': 1, 'and': 2, 'not': 3, 'cmp': 4, '+': 5, '-': 5, '*': 6, '^': 7}
HTML_OPS = {'and': ' ∧ ', 'or': ' ∨ ', '=': ' = ', '!=': ' ≠ ', '<': ' &lt; ', '<=': ' ≤ ',
            '>': ' &gt; ', '>=': ' ≥ ', '+': ' + ', '-': ' − ', '*': '·'}
TEXT_OPS = dict(HTML_OPS, **{'<': ' < ', '>': ' > '})


def show(e, html=True, names=None, prec=0):
    names = names or {}
    if e in names:
        return names[e]
    ops = HTML_OPS if html else TEXT_OPS
    if isinstance(e, Mark):
        inner = show(e.e, html, names, prec)
        return f'<span class="{e.cls}">{inner}</span>' if html else inner
    if isinstance(e, Var):
        return e.name
    if isinstance(e, Num):
        return f'({e.value})' if e.value < 0 and prec > PREC['^'] else str(e.value)
    if isinstance(e, BoolC):
        return 'true' if e.value else 'false'
    if isinstance(e, CHole):
        return '?'
    if isinstance(e, Dist):
        return f'Dist({", ".join(ref_show(q, html) for q in e.qs)})'
    if isinstance(e, Not):
        return '¬' + show(e.e, html, names, PREC['cmp'] + 1)  # ¬(m = 1), never ¬m = 1
    if isinstance(e, Monus):
        s = show(e.l, html, names, 5) + ' ∸ ' + show(e.r, html, names, 6)
        return f'({s})' if prec > 5 else s
    if e.op == '^':  # 2<sup>l + 1</sup>
        base = show(e.l, html, names, PREC['^'] + 1)
        exponent = show(e.r, html, names, 0)
        s = f'{base}<sup>{exponent}</sup>' if html else f'{base}^({exponent})'
        return f'({s})' if prec > PREC['^'] else s
    p = PREC['cmp'] if e.op in CMP else PREC[e.op]
    s = show(e.l, html, names, p) + ops[e.op] + show(e.r, html, names, p + (0 if e.op in ('and', 'or') else 1))
    return f'({s})' if prec > p or (e.op in ('and', 'or') and prec == PREC['not']) else s


# ---------------------------------------------------------------- quantum predicates


@dataclass(frozen=True)
class QName:
    name: str
    args: tuple = ()


@dataclass(frozen=True)
class QId:
    pass


@dataclass(frozen=True)
class QHole:
    reason: str = ''


@dataclass(frozen=True)
class QRef:  # q[e]: an element of qubit array q whose subscript e is a classical expression
    arr: str
    idx: object


def ref_subst(q, x, v):
    return QRef(q.arr, csubst(q.idx, x, v)) if isinstance(q, QRef) else q


def ref_free(q):
    return cfree(q.idx) if isinstance(q, QRef) else set()


def ref_show(q, html=True):
    return f'{q.arr}[{show(q.idx, html)}]' if isinstance(q, QRef) else q


def _ref_parts(q):
    """(array, subscript) for q[e] or a fixed element written 'q[3]'; (name, None) for a simple variable."""
    if isinstance(q, QRef):
        return q.arr, q.idx
    m = re.fullmatch(r'(.+)\[(0|-?[1-9][0-9]*)\]', q)
    return (m.group(1), Num(int(m.group(2)))) if m else (q, None)


def dist_pairs(qs):
    """Dist(qs) pair by pair: two elements of one array need different subscripts, and a simple variable
    may not occur twice. Different arrays are always different qubits."""
    out = []
    for i in range(len(qs)):
        for j in range(i + 1, len(qs)):
            (a1, s1), (a2, s2) = _ref_parts(qs[i]), _ref_parts(qs[j])
            if a1 == a2 and (s1 is None) == (s2 is None):
                out.append(FALSE if s1 is None else Bin('!=', s1, s2))
    return out


def dist_holds(e, env):
    names = [ref_name(q, env) for q in e.qs]
    return len(set(names)) == len(names)


def ref_name(q, env):
    """The qubit that q denotes in the classical state env."""
    return f'{q.arr}[{ceval(q.idx, env)}]' if isinstance(q, QRef) else q


@dataclass(frozen=True)
class FU:  # U(t)† A U(t) on qubits qs; t are classical expressions (gate parameters)
    gate: str
    qs: tuple
    a: object
    params: tuple = ()


@dataclass(frozen=True)
class FB:  # Σ_n |n⟩⟨0| A |0⟩⟨n| on q  (precondition of q := |0⟩)
    q: str
    a: object


@dataclass(frozen=True)
class MSum:  # Σ_i M_i† A_i M_i  (summed measurement rule)
    meas: str
    qs: tuple
    branches: tuple  # ((outcome, A_outcome), ...)


@dataclass(frozen=True)
class QCase:  # if cond then a1 else a0
    cond: object
    a1: object
    a0: object


@dataclass(frozen=True)
class QMark:  # display only: the case branch that a substituted measurement outcome selected
    a: object


def qsubst(a, x, v):
    if isinstance(a, QName):
        return QName(a.name, tuple(csubst(t, x, v) for t in a.args))
    if isinstance(a, FU):
        return FU(a.gate, tuple(ref_subst(q, x, v) for q in a.qs), qsubst(a.a, x, v), tuple(csubst(t, x, v) for t in a.params))
    if isinstance(a, FB):
        return FB(ref_subst(a.q, x, v), qsubst(a.a, x, v))
    if isinstance(a, MSum):
        return MSum(a.meas, tuple(ref_subst(q, x, v) for q in a.qs), tuple((i, qsubst(b, x, v)) for i, b in a.branches))
    if isinstance(a, QCase):
        c = csimp(csubst(a.cond, x, unmark(v)))
        a1, a0 = qsubst(a.a1, x, v), qsubst(a.a0, x, v)
        picked = isinstance(v, Mark) and v.cls == 'sb'  # display: show which branch the value selected
        if c == TRUE:
            return QMark(a1) if picked else a1
        if a1 == a0:
            return a1
        if c == FALSE:
            return QMark(a0) if picked else a0
        return QCase(csimp(csubst(a.cond, x, v)) if isinstance(v, Mark) else c, a1, a0)
    if isinstance(a, QMark):
        return QMark(qsubst(a.a, x, v))
    return a


def qfree(a):
    if isinstance(a, QName):
        return set().union(*[cfree(t) for t in a.args]) if a.args else set()
    if isinstance(a, FU):
        return qfree(a.a).union(*[ref_free(q) for q in a.qs], *[cfree(t) for t in a.params])
    if isinstance(a, FB):
        return qfree(a.a) | ref_free(a.q)
    if isinstance(a, MSum):
        return set().union(*[qfree(b) for _, b in a.branches], *[ref_free(q) for q in a.qs])
    if isinstance(a, QCase):
        return cfree(a.cond) | qfree(a.a1) | qfree(a.a0)
    if isinstance(a, QMark):
        return qfree(a.a)
    return set()


def wd(a):
    """The classical condition under which the quantum predicate formula a is well-defined (Ying, Def. 4.4):
    every gate, measurement and initialisation inside it acts on different qubits."""
    if isinstance(a, FU):
        return conj(csimp(Dist(tuple(a.qs))), wd(a.a))
    if isinstance(a, MSum):
        return conj(csimp(Dist(tuple(a.qs))), *[wd(b) for _, b in a.branches])
    if isinstance(a, (FB, QMark)):
        return wd(a.a)
    if isinstance(a, QCase):
        w1, w0 = wd(a.a1), wd(a.a0)
        return w1 if w1 == w0 else csimp(Bin('or', conj(a.cond, w1), conj(Not(a.cond), w0)))
    return TRUE


def qhole(a):
    if isinstance(a, QHole):
        return True
    if isinstance(a, (FU, FB)):
        return qhole(a.a)
    if isinstance(a, MSum):
        return any(qhole(b) for _, b in a.branches)
    if isinstance(a, QCase):
        return qhole(a.a1) or qhole(a.a0)
    if isinstance(a, QMark):
        return qhole(a.a)
    return False


class Display:
    """How names are printed. inline: name -> (html, text) printed instead of the name, or a function
    (shown arguments, html) -> text for gates with parameters and predicates with arguments.
    defs: name -> html definition; in HTML output such names can be clicked to show it."""

    def __init__(self, inline=None, defs=None):
        self.inline = inline or {}
        self.defs = defs or {}

    def nm(self, name, label, html):
        if html and name in self.defs:
            return f'<span class="nm" data-def="{name}">{label}</span>'
        return label

    def gate(self, name, html, params=()):
        v = self.inline.get(name)
        if callable(v):
            return v(list(params), html)
        if v is not None:
            return v[0 if html else 1]
        return self.nm(name, name if not params else f'{name}({", ".join(params)})', html)


PLAIN = Display()


def qshow(a, html=True, disp=PLAIN):
    sup = (lambda s: f'<sup>{s}</sup>') if html else (lambda s: s)
    sub = (lambda s: f'<sub>{s}</sub>') if html else (lambda s: '_' + s)

    def inner(b):
        s = qshow(b, html, disp)
        core = b.a if isinstance(b, QMark) else b
        atomic = isinstance(core, (QId, QHole)) or (isinstance(core, QName) and core.name not in disp.inline)
        if atomic:
            return s
        return f'(<span class="sub">{s}</span>)' if html else f'({s})'

    if isinstance(a, QMark):
        s = qshow(a.a, html, disp)
        return f'<span class="sb">{s}</span>' if html else s
    if isinstance(a, QName):
        if a.name in disp.inline:
            v = disp.inline[a.name]
            return v([show(t, html) for t in a.args], html) if callable(v) else v[0 if html else 1]
        label = a.name if not a.args else f'{a.name}({", ".join(show(t, html) for t in a.args)})'
        return disp.nm(a.name, label, html)
    if isinstance(a, QId):
        return 'I'
    if isinstance(a, QHole):
        return '?'
    if isinstance(a, FU):
        g = disp.gate(a.gate, html, [show(t, html) for t in a.params])
        if a.qs:
            g = f'{g}[{", ".join(ref_show(q, html) for q in a.qs)}]'
        return f'{g}{sup("†")}{inner(a.a)}{g}'
    if isinstance(a, FB):
        body = qshow(a.a, html, disp)
        atomic = isinstance(a.a, (QId, QHole)) or (isinstance(a.a, QName) and a.a.name not in disp.inline)
        return f'{disp.nm("F_B", "F" + sub("B"), html)}[{ref_show(a.q, html)}]({body if atomic or not html else f"<span class=\"sub\">{body}</span>"})'
    if isinstance(a, MSum):
        m = disp.nm(a.meas, a.meas, html)
        targets = '[' + ', '.join(ref_show(q, html) for q in a.qs) + ']'
        return ' + '.join(f'{m}{sub(str(i))}{targets}{sup("†")}{inner(b)}{m}{sub(str(i))}{targets}'
                          for i, b in a.branches) or '0'
    if isinstance(a, QCase):
        kw = (lambda w: f'<b>{w}</b>') if html else (lambda w: w)
        part = (lambda b: f'<span class="sub">{qshow(b, html, disp)}</span>') if html else (lambda b: qshow(b, html, disp))
        return f'({kw("if")} {show(a.cond, html)} {kw("then")} {part(a.a1)} {kw("else")} {part(a.a0)})'
    raise TypeError(a)


class HoleError(Exception):
    pass


class QubitRangeError(HoleError):
    """A formula or a named predicate refers to a qubit that the program does not have, such as q[-1] for q[s − 1] at
    s = 0, in a classical state that a check evaluates. Generation stops, as for every HoleError raised outside a
    check. The message names the qubit, and on its way up gets the formula or the named predicate that refers to it
    (qeval, qeval_np, Context.pred), the classical values (check_quantum, _check_numeric) and the verification
    condition (Generator.entail). Other exceptions of a script are not turned into this error."""


def _not_qubits(names):
    return (f'{names[0]} is not a qubit of this program' if len(names) == 1 else
            f'{", ".join(names)} are not qubits of this program')


def qubit_index(qubits, name):
    """The position of the qubit `name` in the list `qubits`. A name that is not in the list raises QubitRangeError
    with that name, where list.index would raise a ValueError without it. For the operators that example scripts
    build for their named predicates."""
    if name not in qubits:
        raise QubitRangeError(_not_qubits([name]))
    return qubits.index(name)


def _qubit_names(ctx, qs, env, what):
    """The qubits that the references qs denote in the classical state env. One that the program does not have raises
    QubitRangeError, which names it and `what`, the part of the formula that refers to it."""
    names = tuple(ref_name(q, env) for q in qs)
    missing = [n for n in names if n not in ctx.qubits]
    if missing:
        refs = ', '.join(ref_show(q, False) for q in qs)
        raise QubitRangeError(f'{_not_qubits(missing)} (in {what.format(refs)})')
    return names


class RangeError(Exception):
    """A bit, a bounded integer or a nat can leave its declared domain, or the value analysis cannot show that it
    stays there (see check_domains). Every check assumes the declared domains, so generation stops."""


class IllegalMatrixError(Exception):
    """A named predicate is not a QHL+ predicate: its matrix is not Hermitian, not positive semidefinite, or not at most
    I (see classify_matrix). QHL+ asks every predicate to be an effect, 0 ≤ A ≤ I, so generation stops.
    Also raised for a gate that is not unitary and a measurement that is not complete (classify_gate,
    classify_measurement): the rules and is_identity assume both. Also raised for a matrix with a non-finite entry
    (nan, inf; in SymPy nan, oo, -oo or zoo), for a numeric sample with a non-finite value, and for a matrix whose size
    does not fit its qubits: 2^k × 2^k for a gate or measurement operator on k qubits, 2^n × 2^n for a predicate of a
    program with n qubits (Context.check_size)."""


class PowRangeError(HoleError):
    """Z3 cannot be given b ^ e exactly: the exponent e is not shown to lie in 0..POW_MAX (see pow_ranges)."""

    def __init__(self, exponents):
        self.exponents = list(exponents)
        shown = ', '.join(show(x, False) for x in self.exponents)
        super().__init__(f'exponent{"s" if len(self.exponents) > 1 else ""} {shown} not shown to lie in 0..{POW_MAX}')


# ---------------------------------------------------------------- programs


@dataclass
class Stmt:
    line: int


@dataclass
class Skip(Stmt):
    pass


@dataclass
class Assert(Stmt):  # a proof annotation between statements: the assertion that holds here
    name: str = ''


@dataclass
class Assign(Stmt):
    x: str = ''
    e: object = None


@dataclass
class Init(Stmt):
    q: object = ''  # a qubit name, or QRef q[e] whose subscript e is a classical expression


@dataclass
class Unitary(Stmt):
    gate: str = ''
    qs: tuple = ()
    params: tuple = ()  # classical expressions, e.g. l in CR(l)[q[l], q[1]]


@dataclass
class Measure(Stmt):
    x: str = ''
    meas: str = ''
    qs: tuple = ()


@dataclass
class Seq(Stmt):
    items: list = None


@dataclass
class If(Stmt):
    b: object = None
    s1: object = None
    s0: object = None
    end_line: int = 0


@dataclass
class While(Stmt):
    b: object = None
    body: object = None
    end_line: int = 0
    invariant: tuple = None  # (phi, A)
    rank: object = None


def _check_source_expressions(ctx, *roots):
    """Check source expressions before reachability, including specs, subscripts and annotations.
    Holes are generated internally for missing annotations. In source assertions, matching
    placeholders could bypass both sides of a syntactic equality check.
    Negative powers leave the integer language. Check inside out, independently of the formulas
    being validated. The upper bound on variable exponents applies only to SMT case splits.
    """
    seen = set()

    def visit(node):
        if isinstance(node, (CHole, QHole)):
            raise HoleError(node.reason or 'placeholder in a source expression')
        if isinstance(node, (tuple, list)):
            for item in node:
                visit(item)
        elif is_dataclass(node):
            for field in fields(node):
                visit(getattr(node, field.name))
            if isinstance(node, Bin) and node.op == '^' and node.r not in seen:
                exponent = node.r
                status, _ = check_classical(ctx, TRUE, Bin('<=', Num(0), exponent))
                if status != 'proved':
                    raise HoleError(f'exponent {show(exponent, False)} not shown to be nonnegative '
                                    'over the declared ranges')
                seen.add(exponent)

    visit(roots)


def check_view_lines(prog):
    """Line-keyed exports need an unambiguous source location for every step, including joins."""
    seen = set()

    def visit(s):
        if isinstance(s, Seq):
            for t in s.items:
                visit(t)
            return
        for line in ([s.line, s.end_line] if isinstance(s, (If, While)) else [s.line]):
            if line in seen:
                raise ValueError(f'line {line}: put each statement, fi and od on a separate line for the viewer')
            seen.add(line)
        if isinstance(s, If):
            visit(s.s1)
            visit(s.s0)
        elif isinstance(s, While):
            visit(s.body)
    visit(prog)


def stmt_lines(s):
    if isinstance(s, Assert):
        return []
    if isinstance(s, Seq):
        return sorted(set().union(*[set(stmt_lines(t)) for t in s.items]))
    if isinstance(s, While):
        return sorted({s.line, s.end_line} | set(stmt_lines(s.body)))
    if isinstance(s, If):
        return sorted({s.line, s.end_line} | set(stmt_lines(s.s1)) | set(stmt_lines(s.s0)))
    return [s.line]


def pshow(s, html=True, disp=PLAIN):
    kw = (lambda w: f'<b>{w}</b>') if html else (lambda w: w)
    ket0 = '|0⟩'
    if isinstance(s, Skip):
        return kw('skip')
    if isinstance(s, Assign):
        return f'{s.x} := {show(s.e, html)}'
    if isinstance(s, Init):
        return f'{ref_show(s.q, html)} := {ket0}'
    if isinstance(s, Unitary):
        return f'{disp.gate(s.gate, html, [show(t, html) for t in s.params])}[{", ".join(ref_show(q, html) for q in s.qs)}]'
    if isinstance(s, Measure):
        return f'{s.x} := {disp.nm(s.meas, s.meas, html)}[{", ".join(ref_show(q, html) for q in s.qs)}]'
    if isinstance(s, Assert):
        return ''
    if isinstance(s, Seq):  # assertions are not program text; a part that is only assertions ({ assert P }) shows nothing
        return '; '.join(p for p in (pshow(t, html, disp) for t in s.items if not isinstance(t, Assert)) if p)
    if isinstance(s, If):
        return (f'{kw("if")} {show(s.b, html)} {kw("then")} {pshow(s.s1, html, disp)} '
                f'{kw("else")} {pshow(s.s0, html, disp)} {kw("fi")}')
    if isinstance(s, While):
        body = pshow(s.body, html, disp)
        return f'{kw("while")} {show(s.b, html)} {kw("do")} {f"<span class=\"sub\">{body}</span>" if html else body} {kw("od")}'
    raise TypeError(s)


# ---------------------------------------------------------------- parser

TOKEN_RE = re.compile(r"""
    (?P<ws>[ \t\r]+) | (?P<nl>\n) | (?P<comment>\#[^\n]*) |
    (?P<ket>\|0>) |
    (?P<op>:=|<=|>=|!=|<>|[;()\[\],=<>+\-*{}^]) |
    (?P<num>\d+) | (?P<id>[A-Za-z_][A-Za-z_0-9']*)
""", re.X)


def tokenize(text):
    toks, line, pos = [], 1, 0
    while pos < len(text):
        m = TOKEN_RE.match(text, pos)
        if not m:
            raise SyntaxError(f'line {line}: cannot read {text[pos:pos + 12]!r}')
        kind = m.lastgroup
        if kind == 'nl':
            line += 1
        elif kind not in ('ws', 'comment'):
            toks.append((kind, m.group(), line))
        pos = m.end()
    toks.append(('eof', '', line))
    return toks


class Parser:
    def __init__(self, text):
        self.t = tokenize(text)
        self.i = 0

    def peek(self, k=0):
        return self.t[self.i + k][1]

    def kind(self, k=0):
        return self.t[self.i + k][0]

    def line(self):
        return self.t[self.i][2]

    def next(self):
        tok = self.t[self.i]
        self.i += 1
        return tok[1]

    def expect(self, v):
        if self.peek() != v:
            raise SyntaxError(f'line {self.line()}: expected {v!r}, found {self.peek()!r}')
        self.next()

    # expressions
    def expr(self):
        l = self.and_()
        while self.peek() == 'or':
            self.next()
            l = Bin('or', l, self.and_())
        return l

    def and_(self):
        l = self.not_()
        while self.peek() == 'and':
            self.next()
            l = Bin('and', l, self.not_())
        return l

    def not_(self):
        if self.peek() == 'not':
            self.next()
            return Not(self.not_())
        return self.cmp()

    def cmp(self):
        l = self.add()
        if self.peek() in ('=', '!=', '<>', '<', '<=', '>', '>='):
            op = self.next()
            return Bin('!=' if op == '<>' else op, l, self.add())
        return l

    def add(self):
        l = self.mul()
        while self.peek() in ('+', '-'):
            l = Bin(self.next(), l, self.mul())
        return l

    def mul(self):
        l = self.power()
        while self.peek() == '*':
            self.next()
            l = Bin('*', l, self.power())
        return l

    def power(self):  # b ^ e, right-associative, binds tighter than *
        b = self.atom()
        if self.peek() == '^':
            self.next()
            return Bin('^', b, self.power())
        return b

    def atom(self):
        k, v = self.kind(), self.peek()
        if k == 'num':
            self.next()
            return Num(int(v))
        if v in ('true', 'false'):
            self.next()
            return BoolC(v == 'true')
        if v == 'monus':
            self.next()
            self.expect('(')
            a = self.expr()
            self.expect(',')
            b = self.expr()
            self.expect(')')
            return Monus(a, b)
        if v == '(':
            self.next()
            e = self.expr()
            self.expect(')')
            return e
        if v == '-':
            self.next()
            return Bin('-', Num(0), self.atom())
        if k == 'id':
            self.next()
            return Var(v)
        raise SyntaxError(f'line {self.line()}: unexpected {v!r}')

    # statements
    def program(self):
        s = self.seq()
        if self.kind() != 'eof':
            raise SyntaxError(f'line {self.line()}: unexpected {self.peek()!r}')
        return s

    def seq(self):
        line = self.line()
        items = [self.stmt()]
        while self.peek() == ';':
            self.next()
            if self.peek() in ('od', 'fi', 'else', '}') or self.kind() == 'eof':
                break
            items.append(self.stmt())
        return items[0] if len(items) == 1 else Seq(line, items)

    def qref(self):
        name = self.next()
        if self.peek() == '[':
            self.next()
            idx = self.expr()
            self.expect(']')
            return f'{name}[{idx.value}]' if isinstance(idx, Num) else QRef(name, idx)
        return name

    def indexed_target(self):
        """Does a subscripted name start an assignment, as in q[l + 1] := |0⟩? Looks past the matching ']' for ':='.
        A gate application such as H[q[l]] has none."""
        if self.peek(1) != '[':
            return False
        depth, k = 0, 1
        while self.kind(k) != 'eof':
            v = self.peek(k)
            depth += (v == '[') - (v == ']')
            if depth == 0:
                return self.peek(k + 1) == ':='
            k += 1
        return False

    def idlist(self):
        self.expect('[')
        qs = [self.qref()]
        while self.peek() == ',':
            self.next()
            qs.append(self.qref())
        self.expect(']')
        return tuple(qs)

    def stmt(self):
        line, v = self.line(), self.peek()
        if v == '{':
            self.next()
            s = self.seq()
            self.expect('}')
            return s if isinstance(s, Seq) else Seq(line, [s])
        if v == 'skip':
            self.next()
            return Skip(line)
        if v == 'assert':
            self.next()
            return Assert(line, self.next())
        if v == 'if':
            self.next()
            b = self.expr()
            self.expect('then')
            s1 = self.seq()
            self.expect('else')
            s0 = self.seq()
            end = self.line()
            self.expect('fi')
            return If(line, b, s1, s0, end)
        if v == 'while':
            self.next()
            b = self.expr()
            self.expect('do')
            body = self.seq()
            end = self.line()
            self.expect('od')
            return While(line, b, body, end)
        if self.kind() == 'id':
            name = self.qref() if self.indexed_target() else self.next()
            if self.peek() == ':=':
                self.next()
                if self.kind() == 'ket':
                    self.next()
                    return Init(line, name)  # q[e] := |0⟩ with any classical subscript e, like a gate's qubits
                if isinstance(name, QRef):
                    raise SyntaxError(f'line {line}: only a qubit can be subscripted by an expression, in {ref_show(name, False)} := |0⟩')
                if self.kind() == 'id' and self.peek(1) == '[':
                    meas = self.next()
                    return Measure(line, name, meas, self.idlist())
                return Assign(line, name, self.expr())
            if self.peek() == '(':  # a gate with parameters: U(e1, ..., ek)[q1, ..., qn]
                self.next()
                params = [self.expr()]
                while self.peek() == ',':
                    self.next()
                    params.append(self.expr())
                self.expect(')')
                return Unitary(line, name, self.idlist(), tuple(params))
            if self.peek() == '[':
                return Unitary(line, name, self.idlist())
        raise SyntaxError(f'line {line}: cannot parse a statement at {v!r}')


def parse_program(text):
    return Parser(text).program()


def parse_expr(text):
    p = Parser(text)
    e = p.expr()
    if p.kind() != 'eof':
        raise SyntaxError(f'unexpected {p.peek()!r} in {text!r}')
    return e


def is_identity(a):
    """a is I by construction: U†IU = I, F_B(I) = I, a complete measurement sums M_i†IM_i to I. Generation stops on a
    gate that is not unitary or a measurement that is not complete (Context.gate, Context.measurement)."""
    if isinstance(a, QId):
        return True
    if isinstance(a, (FU, FB, QMark)):
        return is_identity(a.a)
    if isinstance(a, MSum):
        return all(is_identity(b) for _, b in a.branches)
    if isinstance(a, QCase):
        return is_identity(a.a1) and is_identity(a.a0)
    return False


def assigned(s):
    """The classical variables a statement may change."""
    if isinstance(s, (Assign, Measure)):
        return {s.x}
    if isinstance(s, Seq):
        return set().union(*[assigned(t) for t in s.items])
    if isinstance(s, If):
        return assigned(s.s1) | assigned(s.s0)
    if isinstance(s, While):
        return assigned(s.body)
    return set()


def stmt_cfree(s):
    """Every classical variable a statement mentions: assigned, read, in a subscript or gate parameter, or in a
    loop invariant or bound function."""
    if isinstance(s, Assign):
        return {s.x} | cfree(s.e)
    if isinstance(s, Measure):
        return {s.x}.union(*[ref_free(q) for q in s.qs])
    if isinstance(s, Init):
        return ref_free(s.q)
    if isinstance(s, Unitary):
        return set().union(*[ref_free(q) for q in s.qs], *[cfree(t) for t in s.params])
    if isinstance(s, Seq):
        return set().union(*[stmt_cfree(t) for t in s.items])
    if isinstance(s, If):
        return cfree(s.b) | stmt_cfree(s.s1) | stmt_cfree(s.s0)
    if isinstance(s, While):
        out = cfree(s.b) | stmt_cfree(s.body)
        if s.invariant is not None:
            out |= cfree(s.invariant[0]) | qfree(s.invariant[1])
        if s.rank is not None:
            out |= cfree(s.rank)
        return out
    return set()


def loops(s):
    if isinstance(s, While):
        return [s] + loops(s.body)
    if isinstance(s, Seq):
        return [w for t in s.items for w in loops(t)]
    if isinstance(s, If):
        return loops(s.s1) + loops(s.s0)
    return []


# ---------------------------------------------------------------- context: semantics of names


def _domain_problem(d):
    """Why d is not a declared domain, or '' when it is one: 'bit', 'nat', 'int', or a pair (lo, hi) (tuple or list) of
    Python integers with lo ≤ hi. An undeclared variable is an 'int' (Context.domain)."""
    if isinstance(d, str) and d in ('bit', 'nat', 'int'):
        return ''
    if isinstance(d, (tuple, list)) and len(d) == 2 and all(isinstance(x, int) and not isinstance(x, bool) for x in d):
        return '' if d[0] <= d[1] else f'the range ({d[0]}, {d[1]}) is empty: its lower bound is above its upper bound'
    return f"the domain {d!r} is not 'bit', 'nat', 'int' or a pair (lo, hi) of integers"


class Context:
    """Qubits, classical variables and the meaning of every gate, measurement and predicate name."""

    def __init__(self, qubits, cvars, gates, meas, preds, params, samples=12, seed=7, sampler=None, normalized=()):
        """With a sampler the context is numeric: gates, measurement operators and predicates are functions
        of a sample S = sampler(rng) (and of their classical arguments) that return numpy arrays, and every
        quantum verification condition is tested in floating point on `samples` random samples ('tested').
        A declared domain that is not 'bit', 'nat', 'int' or a pair (lo, hi) of integers with lo ≤ hi, and a `samples`
        that is not a non-negative integer, raise ValueError here: an empty range would make every check vacuous.

        `normalized` lists groups of parameters that are the amplitudes of one quantum state, such as [(c0, c1)] for
        |ψ⟩ = c0|0⟩ + c1|1⟩. Every random value of such a group has squared moduli that sum to 1 (_param_values), so the
        samples of the checks and every counterexample are states. A member that is not in `params`, that is in two
        groups or whose assumptions an amplitude cannot have raises ValueError."""
        if isinstance(samples, bool) or not isinstance(samples, numbers.Integral) or samples < 0:
            raise ValueError(f'samples must be a non-negative integer, not {samples!r}')
        for name, d in dict(cvars).items():
            why = _domain_problem(d)
            if why:
                raise ValueError(f'classical variable {name}: {why}')
        self.sampler = sampler
        self.qubits = list(qubits)
        self.cvars = dict(cvars)  # name -> 'bit' | 'nat' | 'int' | (lo, hi)
        self.gates = gates  # name -> matrix on its qubits
        self.meas = meas  # name -> [M_0, M_1, ...]
        self.preds = preds  # name -> matrix on all qubits, or callable(*args) -> matrix
        self.params = list(params)  # sympy symbols that may appear in the matrices
        self.normalized = tuple(tuple(g) for g in normalized)  # groups of them that are the amplitudes of one state
        seen = set()
        for g in self.normalized:
            for x in g:
                why = ('is not one of the parameters' if x not in self.params else 'is in two groups' if x in seen
                       else _amplitude_problem(x))
                if why:
                    raise ValueError(f'normalized: {x} {why}')
                seen.add(x)
        self.samples = int(samples)
        self.rng = random.Random(seed)
        self._embed = {}
        self._gate = {}
        self._z3 = {}
        self._kb = [sp.Matrix([[1, 0], [0, 0]]), sp.Matrix([[0, 0], [1, 0]])]  # |n><0| for Init, kept alive for the cache
        # (kind, name, arguments) -> Legality of a predicate's matrix (kind 'predicate'), OpLegality of a gate ('gate') or
        # of a measurement ('measurement'), from its first evaluation in this run
        self.legal = {}
        self._legal_cache = {}  # (property, samples, matrix content) -> verdict, kept across runs (start_run, _legal_key)
        self._warned = set()
        self._unchecked_matrices = set()
        self._sized = set()  # (kind, name, arguments, number of qubits or None) whose size check_size accepted in this run

    # z3
    def zvar(self, name):
        if name not in self._z3:
            self._z3[name] = z3.Int(name)
        return self._z3[name]

    def domain(self, name):
        """'bit', 'nat', 'int', or (lo, hi) for an integer that stays between lo and hi."""
        return self.cvars.get(name, 'int')

    def values(self, name):
        """The finite range of a classical variable, or None."""
        d = self.domain(name)
        if d == 'bit':
            return [0, 1]
        if isinstance(d, (tuple, list)):
            return list(range(d[0], d[1] + 1))
        return None

    def domain_constraints(self, names):
        out = []
        for n in names:
            d = self.domain(n)
            if d == 'bit':
                out += [self.zvar(n) >= 0, self.zvar(n) <= 1]
            elif d == 'nat':
                out.append(self.zvar(n) >= 0)
            elif isinstance(d, (tuple, list)):
                out += [self.zvar(n) >= d[0], self.zvar(n) <= d[1]]
        return out

    def gate_matrix(self, name, vals=()):
        """The matrix of a gate; a gate with parameters is a function of their values. Not classified here: the
        simulator and the locus types read gates through this; the checks use Context.gate."""
        g = self.gates[name]
        if not callable(g):
            return g
        key = (name, tuple(vals))
        if key not in self._gate:
            self._gate[key] = g(*vals)
        return self._gate[key]

    # legality of the named predicates, the gates and the measurements
    def pred(self, name, args=(), used=None):
        """The exact (SymPy) matrix of a named predicate for these classical arguments. Its first evaluation in a run
        classifies it (classify_matrix, once per matrix content): an illegal matrix stops generation with
        IllegalMatrixError, and one that is neither proved legal nor illegal gets a warning line and a note in the
        payload (matrix_notes). A matrix that is not 2^n × 2^n for the n qubits of the program stops generation.
        used: a set that receives the key of the instance in self.legal (check_quantum reads its `inexact`)."""
        p = self.preds[name]
        try:
            m = p(*args) if callable(p) else p
        except QubitRangeError as e:
            raise QubitRangeError(f'{e}, in the predicate {pred_label(name, args)}') from e
        self.check_size('predicate', name, args, [m])
        key = ('predicate', name, tuple(args))
        self._classify(key, m, classify_matrix)
        if used is not None:
            used.add(key)
        return m

    def check_size(self, kind, name, args, ms, k=None):
        """The matrices ms (one predicate or gate, or the operators of a measurement) must be 2^k × 2^k for an operation
        on k qubits, and 2^n × 2^n for a predicate (k None) of a program with n qubits; otherwise generation stops with
        IllegalMatrixError. Context.embed would otherwise read a block of a larger matrix, or fail. An accepted check is
        recorded for the run (audit_matrices skips it then)."""
        if kind == 'gate' and not callable(self.gates[name]):
            args = ()
        n = len(self.qubits) if k is None else k
        d = 2 ** n
        for i, m in enumerate(ms):
            shape = tuple(getattr(m, 'shape', ()))
            if shape != (d, d):
                size = '×'.join(map(str, shape)) or 'not a matrix'
                what = f'{kind} {pred_label(name, args)}' + (f': operator {i}' if kind == 'measurement' else '')
                qubits = f'{n} qubit{"s" if n != 1 else ""}'
                on = (f'the program has {qubits}' if k is None else
                      f'{name} acts on {qubits}' if kind == 'measurement' else f'acts on {qubits}')
                raise IllegalMatrixError(f'{what} is {size} but {on} (expected {d}×{d})')
        self._sized.add((kind, name, tuple(args), k))

    def check_finite(self, kind, name, args, ms, constant=True):
        """Numeric context: every entry of the numpy matrices ms (one evaluation of a predicate or gate, or the operators
        of a measurement) must be finite. A nan or inf would pass every floating-point comparison (each comparison with
        nan is false), so generation stops with IllegalMatrixError."""
        for i, m in enumerate(ms):
            bad = _np_nonfinite(m)
            if bad:
                op = f'operator {i}, ' if kind == 'measurement' else ''
                raise IllegalMatrixError(f'{kind} {pred_label(name, args)} has a non-finite entry: {op}{bad}'
                                         f'{"" if constant else " on a random sample"}')

    def draw(self, rng, k):
        """Numeric context: random sample number k (from 1) of the checks, sampler(rng). A sample with a non-finite value
        (nan or inf in a number, a list, a dictionary or a numpy array) stops generation with IllegalMatrixError."""
        S = self.sampler(rng)
        bad = _nonfinite_value(S)
        if bad:
            raise IllegalMatrixError(f'the sampler returned a non-finite value in random sample {k}: {bad}')
        return S

    def gate(self, name, vals=(), used=None):
        """The matrix of a gate for these parameter values, as gate_matrix gives it. Its first evaluation in a run
        classifies it (classify_gate, once per matrix content), as Context.pred does for a predicate: a gate that is not
        unitary stops generation, and one neither proved unitary nor refuted gets a warning line and a note."""
        u = self.gate_matrix(name, vals)
        key = ('gate', name, tuple(vals) if callable(self.gates[name]) else ())
        self._classify(key, u, classify_gate)
        if used is not None:
            used.add(key)
        return u

    def measurement(self, name, used=None):
        """The operators [M_0, M_1, ...] of a measurement, classified at their first evaluation in a run
        (classify_measurement: Σ_i M_i†M_i = I), as Context.gate does for a gate."""
        ms = self.meas[name]
        key = ('measurement', name, ())
        self._classify(key, ms, classify_measurement)
        if used is not None:
            used.add(key)
        return ms

    def _classify(self, key, m, classify):
        """Classify a matrix (a predicate) or a list of matrices (a gate, a measurement) once per key in a run, and once
        per content across runs."""
        if key in self.legal:
            return
        content = tuple(_legal_key(x) for x in m) if isinstance(m, (list, tuple)) else _legal_key(m)
        ck = (key[0], self.samples, content)
        leg = self._legal_cache.get(ck)
        if leg is None:
            leg = self._legal_cache[ck] = classify(m, self.samples, normalized=self.normalized)
        self._record_legality(key, leg)

    def start_run(self):
        """Start a generation on this context: forget the verdicts and warnings of the previous run, so a run on a
        reused context (the notebook's derive) reports what a fresh one would. The classifications stay cached by
        matrix content, so an unchanged matrix is not classified again and a changed one is."""
        self.legal = {}
        self._warned = set()
        self._unchecked_matrices = set()
        self._sized = set()
        self.clear_operator_cache()

    def clear_operator_cache(self):
        """Refresh evaluated gates and embeddings for a new analysis, keeping proof notes intact.
        Gates may be replaced, close over changed values or be mutated between notebook runs."""
        self._gate.clear()
        self._embed.clear()

    def note_np(self, name, args, a, constant=False):
        """Numeric context: check one evaluation `a` (a numpy array, on one of the samples the checks draw) of a named
        predicate for Hermiticity, positivity and A ≤ I, up to `samples` evaluations per argument tuple. This is numeric
        evidence only; a sample that refutes either property, or A ≤ I, stops generation. Every evaluation, also beyond those
        samples, must have the size 2^n × 2^n of the program's n qubits and finite entries (check_size, check_finite)."""
        key = ('predicate', name, tuple(args))
        self.check_size('predicate', name, args, [a])
        self.check_finite('predicate', name, args, [a], constant)
        leg = self.legal.get(key)
        if leg is not None and leg.samples >= self.samples:
            return
        found = _np_legality(a)
        where = '' if constant else ' on a random sample'
        if found is not None and found[0] != 'undecided':
            prop, why, _ = found
            why += where
            self._record_legality(key, Legality('illegal', 'unknown', why) if prop == 'hermitian' else Legality('numeric', 'illegal', why))
        above = None if found is not None else _np_above_identity(a)
        if above:
            self._record_legality(key, Legality('numeric', 'numeric', above + where, upper='illegal'))
        if leg is None:
            leg = Legality('numeric', 'numeric', how='in floating point' if constant else 'on random samples', upper='numeric')
            self._record_legality(key, leg)
        if found is not None and found[0] == 'undecided':  # not evidence: the property stays unknown, with the reason
            _, why, prop = found
            leg.psd = leg.upper = 'unknown'
            if prop == 'hermitian':
                leg.hermitian = 'unknown'
            leg.detail = why + where
            self._record_legality(key, leg)
        elif above is None and leg.upper != 'unknown':  # the eigenvalues could not be computed: no evidence for A ≤ I
            leg.upper, leg.detail = 'unknown', 'the eigenvalues could not be computed in floating point' + where
            self._record_legality(key, leg)
        leg.samples = self.samples if constant else leg.samples + 1

    def note_np_op(self, kind, name, args, ops, constant=False, k=None):
        """Numeric context: test one evaluation of a gate (kind 'gate', ops = [U]) or of a measurement ('measurement',
        ops = [M_0, M_1, ...]), numpy arrays on one of the samples the checks draw, for unitarity or completeness, up to
        `samples` evaluations per argument tuple, as note_np does for a predicate. A refuting sample stops generation.
        Every evaluation must have finite entries, and, when the operation acts on k qubits, the size 2^k × 2^k."""
        import numpy as np
        arrs = [np.asarray(m) for m in ops]
        if k is not None:
            self.check_size(kind, name, args, arrs, k)
        self.check_finite(kind, name, args, arrs, constant)
        key = (kind, name, tuple(args))
        leg = self.legal.get(key)
        if leg is not None and leg.samples >= self.samples:
            return
        prop = 'unitary' if kind == 'gate' else 'complete'
        why = _np_isometry([np.asarray(m, dtype=complex) for m in ops], prop)
        where = '' if constant else ' on a random sample'
        if isinstance(why, str):
            self._record_legality(key, OpLegality(prop, 'illegal', why + where))
        if leg is None:
            leg = OpLegality(prop, 'numeric', how='in floating point' if constant else 'on random samples')
            self._record_legality(key, leg)
        if isinstance(why, tuple):  # undecided: not evidence, the property stays unknown, with the reason
            leg.holds, leg.detail = 'unknown', why[1] + where
            self._record_legality(key, leg)
        leg.samples = self.samples if constant else leg.samples + 1

    def _record_legality(self, key, leg):
        self.legal[key] = leg
        kind, label = key[0], pred_label(*key[1:])
        if leg.status == 'illegal':  # a detail is 'not …' ('is not unitary: …') or 'has a non-finite entry: …'
            raise IllegalMatrixError(f'{kind} {label} {"" if leg.detail.startswith("has ") else "is "}{leg.detail}')
        if leg.status == 'unknown' and key[:2] not in self._warned:
            self._warned.add(key[:2])
            print(f'warning: {kind} {label}: {leg.verdict()}')

    def classify_constant_preds(self):
        """Classify every predicate given as a fixed matrix; one given as a function is classified per argument tuple
        when it is first evaluated."""
        import numpy as np
        for name, p in self.preds.items():
            if callable(p):
                continue
            if self.sampler is None:
                self.pred(name)
            else:
                self.note_np(name, (), np.asarray(p, dtype=complex), constant=True)

    def classify_constant_ops(self):
        """Classify every gate given as a fixed matrix and every measurement; a gate given as a function is classified
        per argument tuple when it is first evaluated (Context.gate, qeval_np), and so is, in a numeric context, a
        measurement with an operator given as a function."""
        import numpy as np
        for name, g in self.gates.items():
            if callable(g):
                continue
            if self.sampler is None:
                self.gate(name)
            else:
                self.note_np_op('gate', name, (), [g], constant=True)
        for name, ms in self.meas.items():
            if self.sampler is None:
                self.measurement(name)
            elif not any(callable(m) for m in ms):
                self.note_np_op('measurement', name, (), ms, constant=True)

    def audit_matrices(self, prog, pre, post, annotations, at=None):
        """Check the specification, annotations and reachable operations even when no VC needed their value.

        Equality shortcuts and axioms with no VC must not bypass input legality. Visit source references rather than
        evaluating whole predicates: this needs no embedded matrices or matrix products. Instances already
        classified by the VC checks are reused. Extra numeric checks use a separate deterministic sample stream,
        so this audit does not perturb the counterexamples or samples of the VC checker.

        Operations are checked in their reachable classical environments. A generated axiom alone can have a
        weaker precondition than the guard that makes its gate parameters valid, so auditing every intermediate
        triple in isolation would evaluate unused members of a gate family (e.g. a loop's exit counter).

        Each reference also carries the number of qubits it acts on (None for a predicate), so the size of every gate
        and measurement is checked for each way it is used (check_size), also where no VC evaluates it. An argument
        variable with no finite range is taken at the value its classical condition fixes (x = 3 as a conjunct, as
        the value analysis gives for a statement), and reported as not checked when there is none.
        """
        refs, visited = {}, set()

        def visit(phi, a):
            if (phi, a) in visited:
                return
            visited.add((phi, a))
            if isinstance(a, QName):
                refs.setdefault(('predicate', a.name, a.args, phi, None), None)
            elif isinstance(a, FU):
                refs.setdefault(('gate', a.gate, a.params, phi, len(a.qs)), None)
                visit(phi, a.a)
            elif isinstance(a, MSum):
                refs.setdefault(('measurement', a.meas, (), phi, len(a.qs)), None)
                for _, b in a.branches:
                    visit(phi, b)
            elif isinstance(a, QCase):
                visit(conj(phi, a.cond), a.a1)
                visit(conj(phi, Not(a.cond)), a.a0)
            elif isinstance(a, (FB, QMark)):
                visit(phi, a.a)

        visit(*pre)
        visit(*post)
        at = reach(self, prog) if at is None else at  # generate passes the value analysis it has run already

        def walk(s):
            if isinstance(s, Seq):
                for t in s.items:
                    walk(t)
            elif isinstance(s, While):
                if s.invariant is not None:
                    visit(*s.invariant)
                walk(s.body)
            elif isinstance(s, If):
                walk(s.s1)
                walk(s.s0)
            elif isinstance(s, Assert) and s.name in annotations:
                visit(*annotations[s.name])
            elif isinstance(s, (Unitary, Measure)):
                for env in sorted(at.get(id(s), ())):
                    phi = conj(*(Bin('=', Var(x), Num(v)) for x, v in env))
                    ref = (('gate', s.gate, s.params, phi, len(s.qs)) if isinstance(s, Unitary) else
                           ('measurement', s.meas, (), phi, len(s.qs)))
                    refs.setdefault(ref, None)
        walk(prog)

        samples = None

        def unchecked(kind, name, args, reason):
            label = pred_label(name, [show(a, False) for a in args])
            note = f'{kind.capitalize()} {label}: not checked: {reason}.'
            if note not in self._unchecked_matrices:
                self._unchecked_matrices.add(note)
                print(f'warning: {note}')

        def evaluate(kind, name, av, sample):
            """A numeric context's matrices of one instance on one sample: [P], [U] or [M_0, M_1, ...]."""
            import numpy as np
            if kind == 'predicate':
                p = self.preds[name]
                return [np.asarray(p(sample, *av) if callable(p) else p, dtype=complex)]
            if kind == 'gate':
                g = self.gates[name]
                return [g(sample, *av) if callable(g) else g]
            return [m(sample) if callable(m) else m for m in self.meas[name]]

        for kind, name, args, phi, k in refs:
            vs = sorted(set().union(*(cfree(a) for a in args)))
            pins = _pins(phi)
            ranges = [self.values(v) if self.values(v) is not None else [pins[v]] if v in pins else None for v in vs]
            unbounded = [v for v, r in zip(vs, ranges) if r is None]
            if unbounded:
                unchecked(kind, name, args, f'{", ".join(unbounded)} has no finite range')
                continue
            for vals in itertools.product(*ranges):
                env = dict(zip(vs, vals))
                av = tuple(ceval(a, env) for a in args)
                if kind == 'gate' and not callable(self.gates[name]):
                    av = ()
                known = (kind, name, av) in self.legal
                if known and (kind, name, av, k) in self._sized:
                    continue
                try:
                    possible, _ = _state_possible(self, phi, env)
                except HoleError as err:
                    unchecked(kind, name, args, str(err))
                    continue
                if possible == 'no':
                    continue
                if self.sampler is None:
                    if kind == 'predicate':
                        self.pred(name, av)
                    elif kind == 'gate':
                        self.check_size(kind, name, av, [self.gate(name, av)], k)
                    else:
                        self.check_size(kind, name, (), self.measurement(name), k)
                    continue
                if samples is None:
                    rng = random.Random(0)
                    samples = [self.draw(rng, i + 1) for i in range(self.samples)]
                if not samples:
                    unchecked(kind, name, args, 'no numeric samples requested')
                    continue
                if known:  # classified on the checker's samples already: only its size for these qubits is new
                    ms = evaluate(kind, name, av, samples[0])
                    import numpy as np
                    self.check_size(kind, name, av, [np.asarray(m) for m in ms], k)
                    continue
                for sample in samples:
                    ms = evaluate(kind, name, av, sample)
                    if kind == 'predicate':
                        self.note_np(name, av, ms[0], constant=not callable(self.preds[name]))
                    elif kind == 'gate':
                        self.note_np_op(kind, name, av, ms, constant=not callable(self.gates[name]), k=k)
                    else:
                        self.note_np_op(kind, name, (), ms, constant=not any(callable(m) for m in self.meas[name]), k=k)

    def check_qubits(self, prog, pre, post, annotations, at):
        """Every qubit that a gate, a measurement or a reset names must be a qubit of the program, whether or not a
        verification condition evaluates it (Context.embed stops with a QubitRangeError where one does):
        - in a statement, for every classical state the value analysis reaches it in (`at`, from _value_sets); a
          variable of a subscript that the state does not fix takes every value of its finite range;
        - in the specification, the loop invariants and the assertions the program uses (each F_U, F_B and measurement
          sum), for every value of the subscript's variables that the classical part allows, as audit_matrices takes
          the arguments of a matrix: a finite range, or the value a conjunct x = c fixes.
        A constant name is checked once. A subscript with a variable that has neither is listed in matrixNotes as not
        checked. Raises HoleError: 'q[3] is not a qubit of this program', with where it was found.
        Each measurement sum Σ_i M_i† A_i M_i in these formulas must list each outcome at most once, an integer in
        0..k−1 for the k operators of M, as QEDIA's F_M sums each operator once: a repeated outcome counts its operator
        twice, and an index outside would pick another operator or none. Otherwise HoleError, with where it was found."""
        def outcomes(a, where):
            k, seen = len(self.meas[a.meas]), set()
            for i, _ in a.branches:
                if isinstance(i, bool) or not isinstance(i, numbers.Integral) or not 0 <= i < k:
                    raise HoleError(f'the measurement sum over {a.meas} has the outcome {i!r}, but {a.meas} has {k} '
                                    f'operator{"s" if k != 1 else ""} ({where})')
                if i in seen:
                    raise HoleError(f'the measurement sum over {a.meas} lists outcome {i} twice ({where})')
                seen.add(i)

        def check(q, envs, where, phi=None):
            if not isinstance(q, QRef):
                if q not in self.qubits:
                    raise HoleError(f'{q} is not a qubit of this program ({where})')
                return
            for env in envs:
                pins = _pins(phi) if phi is not None else {}
                free = sorted(cfree(q.idx) - env.keys())
                ranges = [self.values(x) if self.values(x) is not None else [pins[x]] if x in pins else None for x in free]
                open_ = [x for x, r in zip(free, ranges) if r is None]
                if open_:
                    note = (f'Qubit {ref_show(q, False)} ({where}): not checked: {", ".join(open_)} has no finite '
                            f'range.')
                    if note not in self._unchecked_matrices:
                        self._unchecked_matrices.add(note)
                        print(f'warning: {note}')
                    continue
                for vals in itertools.product(*ranges):
                    e = {**env, **dict(zip(free, vals))}
                    if phi is not None:
                        try:
                            if _state_possible(self, phi, e)[0] == 'no':
                                continue
                        except HoleError:
                            pass  # the condition cannot rule the state out
                    name = ref_name(q, e)
                    if name not in self.qubits:
                        at_ = ', '.join(f'{x} = {v}' for x, v in sorted(e.items()) if x in cfree(q.idx))
                        raise HoleError(f'{name} is not a qubit of this program ({where}, '
                                        f'{ref_show(q, False)} with {at_})')

        def visit(phi, a, where):
            if isinstance(a, MSum):
                outcomes(a, where)
            if isinstance(a, (FU, MSum)):
                for q in a.qs:
                    check(q, [{}], where, phi)
            elif isinstance(a, FB):
                check(a.q, [{}], where, phi)
            if isinstance(a, QCase):
                visit(conj(phi, a.cond), a.a1, where)
                visit(conj(phi, Not(a.cond)), a.a0, where)
            elif isinstance(a, MSum):
                for _, b in a.branches:
                    visit(phi, b, where)
            elif isinstance(a, (FU, FB, QMark)):
                visit(phi, a.a, where)

        visit(*pre, 'in the precondition')
        visit(*post, 'in the postcondition')

        def walk(s):
            if isinstance(s, Seq):
                for t in s.items:
                    walk(t)
            elif isinstance(s, While):
                if s.invariant is not None:
                    visit(*s.invariant, f'in the loop invariant at line {s.line}')
                walk(s.body)
            elif isinstance(s, If):
                walk(s.s1)
                walk(s.s0)
            elif isinstance(s, Assert):
                if s.name in annotations:
                    visit(*annotations[s.name], f'in assertion {s.name}')
            else:
                for q in stmt_qubits(s):
                    check(q, [dict(e) for e in sorted(at.get(id(s), ()))], f'line {s.line}')
        walk(prog)

    def matrix_notes(self):
        """One line per predicate, gate or measurement whose matrix is neither proved legal nor illegal, for the
        payload: the predicates first, then the gates, then the measurements, each by name."""
        by = {}
        for (kind, name, args), leg in self.legal.items():
            if leg.status == 'unknown':
                v = leg.verdict()
                if leg.how == 'on random samples':
                    v += f', {leg.samples} sample{"s" if leg.samples != 1 else ""}'
                by.setdefault((LEGAL_KINDS.index(kind), name), {}).setdefault(v, []).append(args)
        out = []
        for k, name in sorted(by):
            parts = []
            for verdict, argss in by[k, name].items():
                shown = [pred_label(name, a) for a in sorted(argss) if a]
                more = f' and {len(shown) - 4} more' if len(shown) > 4 else ''
                parts.append(verdict + (f', for {", ".join(shown[:4])}{more}' if shown else ''))
            out.append(f'{LEGAL_KINDS[k].capitalize()} {name}: ' + '; '.join(parts) + '.')
        return out + sorted(self._unchecked_matrices)

    # matrices
    def dim(self):
        return 2 ** len(self.qubits)

    def embed(self, op, qs):
        """The operator op on the qubits qs, extended by the identity to all qubits. op must be 2^k × 2^k for the k
        qubits; qeval checks the size of a named gate or measurement first, with its name (check_size)."""
        n, k = len(self.qubits), len(qs)
        if tuple(op.shape) != (2 ** k, 2 ** k):
            raise IllegalMatrixError(f'an operator of size {"×".join(map(str, op.shape))} cannot act on {k} qubit'
                                     f'{"s" if k != 1 else ""} (expected {2 ** k}×{2 ** k})')
        key = (_legal_key(op), tuple(qs))
        if key in self._embed:
            return self._embed[key]
        missing = [q for q in qs if q not in self.qubits]
        if missing:
            raise QubitRangeError(_not_qubits(missing))
        if len(set(qs)) < len(qs):
            raise ValueError(f'Dist({", ".join(qs)}) is false: an operation on these qubits is not defined')
        pos = [self.qubits.index(q) for q in qs]
        full = sp.zeros(2 ** n, 2 ** n)
        for col in range(2 ** n):
            bits = [(col >> (n - 1 - j)) & 1 for j in range(n)]
            sub_in = int(''.join(str(bits[p]) for p in pos), 2)
            for sub_out in range(2 ** k):
                amp = op[sub_out, sub_in]
                if amp == 0:
                    continue
                out = bits[:]
                for idx, p in enumerate(pos):
                    out[p] = (sub_out >> (k - 1 - idx)) & 1
                full[int(''.join(map(str, out)), 2), col] += amp
        self._embed[key] = full
        return full

    def qeval(self, a, env, used=None):
        """The SymPy matrix of the formula a in the classical state env. used: a set that receives the self.legal key
        of every named predicate, gate and measurement evaluated; I and the operators of q := |0⟩ are exact."""
        if isinstance(a, QHole):
            raise HoleError(a.reason or 'quantum part is a hole')
        if isinstance(a, QId):
            return sp.eye(self.dim())
        if isinstance(a, QName):
            return self.pred(a.name, [ceval(t, env) for t in a.args], used)
        if isinstance(a, FU):
            vals = [ceval(t, env) for t in a.params]
            g = self.gate(a.gate, vals, used)
            self.check_size('gate', a.gate, vals, [g], len(a.qs))
            u = self.embed(g, _qubit_names(self, a.qs, env, f'F_{a.gate}[{{}}]'))
            return u.H * self.qeval(a.a, env, used) * u
        if isinstance(a, FB):
            inner = self.qeval(a.a, env, used)
            out = sp.zeros(self.dim(), self.dim())
            names = _qubit_names(self, (a.q,), env, 'F_B[{}]')
            for n in range(2):
                kn = self.embed(self._kb[n], names)
                out += kn * inner * kn.H
            return out
        if isinstance(a, MSum):
            out = sp.zeros(self.dim(), self.dim())
            ops = self.measurement(a.meas, used)
            self.check_size('measurement', a.meas, (), ops, len(a.qs))
            names = _qubit_names(self, a.qs, env, f'the measurement sum over {a.meas}[{{}}]')
            for i, b in a.branches:
                m = self.embed(ops[i], names)
                out += m.H * self.qeval(b, env, used) * m
            return out
        if isinstance(a, QCase):
            return self.qeval(a.a1 if ceval(a.cond, env) else a.a0, env, used)
        if isinstance(a, QMark):
            return self.qeval(a.a, env, used)
        raise TypeError(a)


# ---------------------------------------------------------------- checks of verification conditions


def _simplify(x):
    x = sp.expand(x)
    if x == 0:
        return x
    x = sp.simplify(sp.trigsimp(x))
    return sp.simplify(sp.expand(sp.expand_complex(x))) if x != 0 else x


# ---------------------------------------------------------------- legality of the named predicates, gates, measurements

CONFIRM_DPS = 50  # significant digits of the second evaluation that confirms a sampled counterexample (_psd_counterexample)
LEGAL_TOL = 1e-9  # relative tolerance of the floating-point tests of Hermiticity, positivity, A ≤ I, unitarity and completeness
EXACT_PSD_DIM = 8  # a predicate with symbols gets the exact projector test up to this dimension; larger ones are sampled
LEGAL_KINDS = ('predicate', 'gate', 'measurement')  # the kinds of Context.legal, in the order of matrix_notes


def _evidence(v, how, why='', inexact=False):
    """How a property holds, in words: 'proved', 'numeric', 'unknown' (or 'illegal', kept as is). why: the reason an
    unknown property could not be tested, when there is a specific one (an overflow). inexact: the matrix has
    floating-point entries (_inexact), which is why it is not proved."""
    floating = ': its entries are floating-point numbers' if inexact else ''
    return {'proved': 'proved', 'numeric': f'only tested {how} (numeric evidence{floating})',
            'unknown': f'not checked: {why or "the matrix could not be evaluated numerically"}'}.get(v, v)


def _inexact(m):
    """Does the matrix m hold a floating-point number? A SymPy matrix does when a Float occurs in an entry (Python floats
    become Floats in sp.Matrix, and cos(2.533) evaluates to one); SymPy's arithmetic on Floats rounds, so nothing it
    shows about such a matrix is exact. Any other matrix (a numpy array) does unless every entry is an integer or an
    exact SymPy number: Context.embed turns a float or complex entry into a Float, even 1.0. Integers, rationals, sqrt(2),
    pi, exp(I*pi/4) and symbols are exact."""
    if isinstance(m, sp.MatrixBase):
        return m.has(sp.Float)
    import numpy as np
    a = np.asarray(m)
    if a.dtype.kind in 'biu':
        return False
    if a.dtype.kind != 'O':
        return True
    return not all(isinstance(x, (int, np.integer)) or (isinstance(x, sp.Basic) and not x.has(sp.Float)) for x in a.flat)


@dataclass
class Legality:
    """What is known about a predicate matrix A, which QHL+ asks to be an effect, 0 ≤ A ≤ I. Each of `hermitian`
    (A = A†), `psd` (A ≥ 0) and `upper` (A ≤ I) is 'proved' (exactly, by SymPy), 'numeric' (held in floating point, on
    the constant matrix or on random values of its symbols, so evidence only), 'unknown' (could not be tested) or
    'illegal' (refuted; `detail` says where)."""
    hermitian: str
    psd: str
    detail: str = ''
    how: str = 'on random samples'  # for 'numeric': 'in floating point' (a constant matrix) or 'on random samples'
    samples: int = 0
    inexact: bool = False  # floating-point entries (_inexact): never proved, and every VC that evaluates it is tested
    upper: str = 'unknown'

    @property
    def status(self):
        """'proved' legal, 'illegal', or 'unknown'."""
        if 'illegal' in (self.hermitian, self.psd, self.upper):
            return 'illegal'
        return 'proved' if (self.hermitian, self.psd, self.upper) == ('proved', 'proved', 'proved') else 'unknown'

    def verdict(self):
        why = self.detail if self.status == 'unknown' else ''  # the detail of an unknown legality is why it is unknown
        if self.hermitian == self.psd == self.upper:
            return f'Hermitian, positive semidefinite and at most I {_evidence(self.psd, self.how, why, self.inexact)}'
        return (f'Hermitian {_evidence(self.hermitian, self.how, why, self.inexact)}; '
                f'positive semidefinite {_evidence(self.psd, self.how, why, self.inexact)}; '
                f'at most I {_evidence(self.upper, self.how, why, self.inexact)}')


@dataclass
class OpLegality:
    """What is known about a gate matrix U (`prop` 'unitary': U†U = I) or the operators of a measurement ('complete':
    Σ_i M_i†M_i = I). `holds` is 'proved', 'numeric', 'unknown' or 'illegal', as each property of a Legality."""
    prop: str
    holds: str
    detail: str = ''
    how: str = 'on random samples'
    samples: int = 0
    inexact: bool = False  # as for a Legality

    @property
    def status(self):
        """'proved' legal, 'illegal', or 'unknown'."""
        return self.holds if self.holds in ('proved', 'illegal') else 'unknown'

    def verdict(self):
        return f'{self.prop} {_evidence(self.holds, self.how, self.detail if self.status == "unknown" else "", self.inexact)}'


def _legal_key(m):
    """The content of a predicate matrix as a dictionary key: equal for two matrices exactly when their entries are
    structurally equal (SymPy, symbol assumptions included) or bitwise equal (numpy)."""
    if isinstance(m, sp.MatrixBase):
        return m.as_immutable()
    import numpy as np
    a = np.asarray(m)
    return ('array', a.shape, a.dtype.str, a.tobytes())


def pred_label(name, args=()):
    return f'{name}({", ".join(map(str, args))})' if args else name


NONFINITE = (sp.S.NaN, sp.S.Infinity, sp.S.NegativeInfinity, sp.S.ComplexInfinity)  # nan, oo, -oo, zoo


def _sp_nonfinite(m):
    """'' if no entry of the SymPy matrix m contains nan, oo, -oo or zoo; otherwise the first entry that does, as
    '(i, j) is …'. A comparison with such an entry decides nothing, so such a matrix is never legal."""
    if not m.has(*NONFINITE):
        return ''
    for i in range(m.rows):
        for j in range(m.cols):
            if sp.sympify(m[i, j]).has(*NONFINITE):
                return f'({i}, {j}) is {m[i, j]}'
    return 'an entry is not finite'


def _np_nonfinite(a):
    """'' if every entry of the numpy array a is finite; otherwise the first one that is not, as '(i, j) is nan'."""
    import numpy as np
    a = np.asarray(a)
    try:
        with np.errstate(all='ignore'):  # the sum of large finite entries may overflow; then each entry is tested
            if np.isfinite(a.sum()):  # a nan or an infinity in a makes the sum one too; this is the fast, common case
                return ''
        ok = np.isfinite(a)
    except TypeError:  # an object array, e.g. of SymPy numbers
        a = np.asarray(a, dtype=complex)
        ok = np.isfinite(a)
    if ok.all():
        return ''
    idx = tuple(int(i) for i in np.argwhere(~ok)[0])
    return f'({", ".join(map(str, idx))}) is {_number(a[idx])}'


def _nonfinite_value(x, where='S', seen=None):
    """'' if every number in a numeric sample x is finite (floats and complex numbers, and numpy arrays, inside
    dictionaries, lists and tuples; other objects are not looked into); otherwise where the first one that is not is,
    as "S['theta'] = nan"."""
    import numpy as np
    seen = set() if seen is None else seen
    if isinstance(x, (dict, list, tuple)):
        if id(x) in seen:
            return ''
        seen.add(id(x))
        items = x.items() if isinstance(x, dict) else enumerate(x)
        for k, v in items:
            bad = _nonfinite_value(v, f'{where}[{k!r}]', seen)
            if bad:
                return bad
        return ''
    if isinstance(x, np.ndarray):
        if x.dtype.kind in 'fc':
            bad = _np_nonfinite(x)
            return f'{where}: entry {bad}' if bad else ''
        if x.dtype.kind == 'O':
            for idx, v in np.ndenumerate(x):
                bad = _nonfinite_value(v, f'{where}[{", ".join(map(str, idx))}]', seen)
                if bad:
                    return bad
        return ''
    if isinstance(x, (float, complex, np.floating, np.complexfloating)):
        z = complex(x)
        if not (math.isfinite(z.real) and math.isfinite(z.imag)):
            return f'{where} = {x}'
    return ''


def _pins(phi):
    """The variables that a conjunct x = c of phi fixes to a number c."""
    out = {}
    for p in conj_parts(unmark(phi)):
        if isinstance(p, Bin) and p.op == '=' and isinstance(p.l, Var) and isinstance(p.r, Num):
            out.setdefault(p.l.name, p.r.value)
    return out


def _np_above_identity(a, tol=LEGAL_TOL):
    """'' if the Hermitian numpy matrix a (already passed by _np_legality) is at most I up to the relative tolerance;
    otherwise what is wrong, 'not at most I: it has the eigenvalue …'. None when the eigenvalues cannot be computed
    with finite numbers, which decides nothing."""
    import numpy as np
    with np.errstate(all='ignore'):
        h = (a + a.conj().T) / 2
        try:
            ev = np.linalg.eigvalsh(h) if np.isfinite(h).all() else None
        except np.linalg.LinAlgError:
            ev = None
    if ev is None or not np.isfinite(ev).all():
        return None
    high = float(ev.max())
    return f'not at most I: it has the eigenvalue {high:.4g}' if high > 1 + tol * max(1.0, float(np.abs(a).max())) else ''


def _np_legality(a, tol=LEGAL_TOL):
    """None if the numpy matrix a (finite: check_finite comes first) is Hermitian and positive semidefinite up to the
    relative tolerance; otherwise ('hermitian' or 'psd', what is wrong, the entry (i, j) that is not Hermitian or None).

    Overflow. A comparison with an infinity or a nan decides nothing, so every intermediate result the decision uses
    must be finite. Both properties are kept by a positive factor, so when a test overflows on a (as for
    diag(1e308, −1e308), whose (A + A†)/2 overflows), it is repeated on a/s, with s the largest real or imaginary part
    of an entry, which decides it with finite numbers. If that cannot decide either, the result is ('undecided', why,
    the property it could not decide): never a pass."""
    import numpy as np
    if a.ndim != 2 or a.shape[0] != a.shape[1]:
        return 'hermitian', f'not square: {a.shape[0]}×{a.shape[1]}', None

    def test(b, s):
        # a = s·b; the thresholds are those of a, tol·max(1, max|a|), divided by s
        scale = max(1.0 / s, float(np.abs(b).max()))
        dev = np.abs(b - b.conj().T)
        if not (math.isfinite(scale) and np.isfinite(dev).all()):
            return 'hermitian'
        i, j = np.unravel_index(int(dev.argmax()), dev.shape)
        if dev[i, j] > tol * scale:
            return 'hermitian', f'not Hermitian: entry ({i}, {j}) is {a[i, j]:.4g} but the conjugate of entry ({j}, {i}) is {np.conj(a[j, i]):.4g}', (int(i), int(j))
        h = (b + b.conj().T) / 2
        try:
            ev = np.linalg.eigvalsh(h) if np.isfinite(h).all() else None
        except np.linalg.LinAlgError:
            ev = None
        if ev is None or not np.isfinite(ev).all():
            return 'psd'
        low = float(ev.min())
        if low < -tol * scale:
            shown = f'{low * s:.4g}' if math.isfinite(low * s) else f'{low:.4g}·{s:.4g}'
            return 'psd', f'not positive semidefinite: it has the eigenvalue {shown}', None
        return None

    with np.errstate(all='ignore'):
        found = test(a, 1.0)
        if isinstance(found, str):  # an intermediate result overflowed; a/s has entries of modulus at most √2
            s = float(np.maximum(np.abs(a.real), np.abs(a.imag)).max())
            found = test(a / s, s) if s > 0 else found
    if isinstance(found, str):
        return 'undecided', ('its Hermiticity' if found == 'hermitian' else 'its eigenvalues') + \
            ' could not be computed with finite numbers in floating point', found
    return found



_TWO_PI = 2 * 3.141592653589793
_UNSAMPLED = ('zero', 'even', 'odd', 'prime', 'composite', 'rational', 'irrational', 'algebraic', 'transcendental')


def _param_value(x, rng):
    """A random value of the symbolic parameter x that respects its SymPy assumptions, or None when the sampler cannot
    respect them. A real x is uniform in [0, 2π], or in [−2π, 0] when it is declared negative or nonpositive; an integer
    x is uniform in −8..8, cut to the sign it is declared with and without 0 when it is declared nonzero; an imaginary
    x is i times a Gaussian; any other x is a complex Gaussian. An assumption that these draws can violate (zero, even, odd, prime, composite, rational,
    irrational, algebraic, transcendental, other than what integer implies) gives None, so a sample never leaves the
    domain the user declared and a counterexample always satisfies the assumptions."""
    if x.is_integer:
        if any(getattr(x, 'is_' + k) for k in ('zero', 'even', 'odd', 'prime', 'composite')):
            return None
        lo = 1 if x.is_positive else 0 if x.is_nonnegative else -8
        hi = -1 if x.is_negative else 0 if x.is_nonpositive else 8
        if lo > hi:
            return None
        v = rng.randint(lo, hi)
        while v == 0 and x.is_nonzero:  # a nonzero integer: draw again, which keeps the stream of the other cases
            v = rng.randint(lo, hi)
        return v
    if x.is_real:
        if any(getattr(x, 'is_' + k) for k in _UNSAMPLED):
            return None
        v = rng.uniform(0, _TWO_PI)
        return -v if (x.is_negative or x.is_nonpositive) else v
    if x.is_imaginary:
        return complex(0, rng.gauss(0, 1))
    if any(getattr(x, 'is_' + k) for k in _UNSAMPLED):
        return None
    return complex(rng.gauss(0, 1), rng.gauss(0, 1))

def _amplitude_problem(x):
    """Why the symbol x cannot be an amplitude of a normalized state ('' when it can): an amplitude is any complex
    number, or any real number when x is declared real, so x must carry no other assumption that restricts its value."""
    if x.is_integer or x.is_imaginary or any(getattr(x, 'is_' + k) for k in _UNSAMPLED):
        return 'cannot be an amplitude: it is declared integer, imaginary or with an assumption no sample respects'
    if any(getattr(x, 'is_' + k) for k in ('positive', 'negative', 'nonnegative', 'nonpositive', 'nonzero')):
        return 'cannot be an amplitude: it is declared with a sign'
    return ''


def _amplitude(x, rng):
    """A random value of one amplitude before normalization: a Gaussian for a real x, a complex Gaussian otherwise."""
    return rng.gauss(0, 1) if x.is_real else _param_value(x, rng)


def _param_values(syms, rng, normalized=()):
    """Random values of the symbols syms, in their order: each by _param_value, and with every group of `normalized`
    (the amplitudes of one quantum state, Context) divided by its norm, so its squared moduli sum to 1. The group is
    then uniform on the unit sphere. A member of a group that is not in syms is drawn too, after the others, so the
    members in syms have the values they have in a state. Without groups the draws are those of _param_value alone."""
    amp = {x for g in normalized for x in g}
    vals = [_amplitude(x, rng) if x in amp else _param_value(x, rng) for x in syms]
    if not amp.intersection(syms) or any(v is None for v in vals):
        return vals
    at = dict(zip(syms, vals))
    for g in normalized:
        if not any(x in at for x in g):
            continue
        full = [at[x] if x in at else _amplitude(x, rng) for x in g]
        norm = math.sqrt(sum(abs(v) ** 2 for v in full))
        for x, v in zip(g, full):
            if x in at:
                at[x] = v / norm
    return [at[x] for x in syms]


def _sample_points(m, syms, n, seed=0, normalized=()):
    """Floating-point values of the SymPy matrix m: the matrix itself if it has no symbols, otherwise n random points
    (drawn by _param_values, which respects the symbols' assumptions and the groups of `normalized`), as (values, array)
    pairs. Empty if it cannot be evaluated. Uses its own random generator, so the samples the checks draw stay as they
    were."""
    import numpy as np
    try:
        with np.errstate(all='ignore'):  # a point that overflows is left out, without a warning
            if not syms:
                a = np.array(m.evalf(), dtype=complex)
                return [([], a)] if np.all(np.isfinite(a)) else []
            f = sp.lambdify(syms, m, modules='numpy')
            rng, out = random.Random(seed), []
            for _ in range(n):
                vals = _param_values(syms, rng, normalized)
                if any(v is None for v in vals):  # an assumption the sampler cannot respect: no point, left untested
                    return []
                a = np.array(f(*vals), dtype=complex).reshape(m.rows, m.cols)
                if np.all(np.isfinite(a)):
                    out.append((vals, a))
            return out
    except Exception:  # noqa: BLE001 - anything SymPy or numpy cannot evaluate leaves the property untested
        return []


def _zero_matrix(d):
    """Every entry of d is 0, as SymPy shows (structurally, after expansion, or after simplification)."""
    for x in d:
        if x == 0:
            continue
        y = sp.expand(x)
        if y != 0 and _simplify(y) != 0:
            return False
    return True


def _nonneg(x):
    """x ≥ 0 for every value of its symbols, as SymPy tells after writing each product y·conj(y) as |y|². A symbol
    that is not known to be finite is taken as a finite complex number, as every parameter of a matrix is."""
    x = sp.sympify(x)
    x = x.xreplace({v: sp.Dummy(v.name, complex=True) for v in x.free_symbols if v.is_finite is not True})

    def absq(e):
        fs, out = list(e.args), []
        while fs:
            f = fs.pop(0)
            c = sp.conjugate(f)
            if c != f and c in fs:
                fs.remove(c)
                out.append(sp.Abs(f) ** 2)
            else:
                out.append(f)
        return sp.Mul(*out)
    return x.replace(lambda e: e.is_Mul, absq).is_nonnegative is True


def _projector_multiple(m, pts):
    """A = c·P with P an orthogonal projector and c ≥ 0, for every value of the symbols, given A = A†: then
    tr(A)·A² = tr(A²)·A, and tr(A) ≥ 0. Where tr(A) > 0, A² = c·A with c = tr(A²)/tr(A) ≥ 0, so A = c·P; where
    tr(A) = 0, tr(A²)·A = 0 and tr(A²) = ‖A‖², so A = 0. The identity is first tested on the floating-point points,
    so the symbolic work is only done when it can succeed. Returns False, or the pair (tr(A), tr(A²))."""
    import numpy as np
    for _, a in pts:
        with np.errstate(all='ignore'):
            a2 = a @ a
            t1, t2 = np.trace(a), np.trace(a2)
            scale = max(1.0, abs(t1) * float(np.abs(a2).max()), abs(t2) * float(np.abs(a).max()))
            gap = float(np.abs(t1 * a2 - t2 * a).max())
        if not (math.isfinite(scale) and math.isfinite(gap)):
            continue  # this point decides nothing (an overflow); the exact test below decides
        if gap > 1e-8 * scale:
            return False
    t1, m2 = m.trace(), m * m
    t2 = m2.trace()
    return (t1, t2) if _zero_matrix(t1 * m2 - t2 * m) and _nonneg(t1) else False


def _factor_at_most_one(t1, t2, normalized=()):
    """For A = c·P with the traces t1 = tr(A) and t2 = tr(A²) of _projector_multiple, so c = t2/t1 where A ≠ 0: is
    c ≤ 1, that is A ≤ I? Proved when t1 − t2 ≥ 0 for every value of the symbols, or when t2 = s·t1 for the squared norm
    s = Σ|x|² of a group of `normalized`: then c = s, which is 1 for the amplitudes of a state. Returns '' when neither
    is shown, otherwise how it is proved."""
    if _nonneg(t1 - t2):
        return 'c ≤ 1 (SymPy)'
    for g in normalized:
        s = sum(x * sp.conjugate(x) for x in g)
        if _simplify(sp.expand(t2 - s * t1)) == 0:
            return f'c = {" + ".join(f"|{x}|²" for x in g)}, which is 1 for the amplitudes of a state (SymPy)'
    return ''


def classify_matrix(m, samples=12, seed=0, normalized=()):
    """Is the predicate matrix m legal, that is, Hermitian with 0 ≤ m ≤ I? Returns a Legality.

    Hermitian: refuted when an entry differs from the conjugate of its mirror image on a floating-point point (beyond
    a relative tolerance); proved when SymPy simplifies m − m† to 0; otherwise numeric evidence. Positive
    semidefinite: refuted when a floating-point point has an eigenvalue below −tolerance; proved, for a Hermitian m,
    when m is c times an orthogonal projector with c ≥ 0 (_projector_multiple: for a constant m, or one with symbols up
    to EXACT_PSD_DIM), or for a constant m when SymPy's pivoted Cholesky test decides it; otherwise numeric evidence.
    At most I: refuted when a floating-point point has an eigenvalue above 1 + tolerance; proved for m = c·P when c ≤ 1
    for every value of the symbols, or when c is the squared norm of a group of `normalized`, the amplitudes of a state
    (_factor_at_most_one); proved for another constant m when SymPy's test decides I − m ≥ 0; otherwise numeric evidence.
    The floating-point points are the constant matrix itself, or `samples` random values of its symbols.
    A numpy array (numeric context) is tested in floating point only. A matrix with a non-finite entry (nan, inf; in
    SymPy nan, oo, -oo or zoo) is illegal: every comparison with it would pass or decide nothing.
    A matrix with floating-point entries (_inexact) is never proved legal: SymPy's arithmetic on them rounds, so its
    legality is at best numeric evidence, and the result has inexact=True."""
    import numpy as np
    if not isinstance(m, sp.MatrixBase):
        loose = _inexact(m)
        a = np.asarray(m, dtype=complex)
        bad = _np_nonfinite(a)
        if bad:
            return Legality('illegal', 'illegal', f'has a non-finite entry: {bad}')
        found = _np_legality(a)
        if found is not None and found[0] == 'undecided':
            return Legality('unknown' if found[2] == 'hermitian' else 'numeric', 'unknown', found[1], how='in floating point',
                            inexact=loose)
        if found is not None:
            return Legality('illegal', 'unknown', found[1]) if found[0] == 'hermitian' else Legality('numeric', 'illegal', found[1])
        above = _np_above_identity(a)
        if above:
            return Legality('numeric', 'numeric', above, upper='illegal')
        return Legality('numeric', 'numeric', '' if above == '' else 'the eigenvalues could not be computed in floating point',
                        how='in floating point', inexact=loose, upper='numeric' if above == '' else 'unknown')
    if m.rows != m.cols:
        return Legality('illegal', 'unknown', f'not square: {m.rows}×{m.cols}')
    bad = _sp_nonfinite(m)
    if bad:
        return Legality('illegal', 'illegal', f'has a non-finite entry: {bad}')
    syms = sorted(m.free_symbols, key=str)
    pts = _sample_points(m, syms, samples, seed, normalized)
    how = 'in floating point' if not syms else 'on random samples'
    hint = _unreal_hint(syms)
    decided = []
    for vals, a in pts:
        found = _np_legality(a)
        if found is not None and found[0] == 'undecided':  # no evidence either way: the point is left out
            continue
        decided.append((vals, a))
        if found is None:
            continue
        at = _point(syms, vals)
        if found[0] == 'hermitian' and found[2] is not None:
            i, j = found[2]
            entry = f'entry ({i}, {j}) is {m[i, j]} but the conjugate of entry ({j}, {i}) is {sp.conjugate(m[j, i])}'
            return Legality('illegal', 'unknown', f'not Hermitian: {entry}{at}{hint}')
        if found[0] == 'hermitian':
            return Legality('illegal', 'unknown', found[1])
        herm = 'proved' if _zero_matrix(m - m.H) else 'numeric'
        return Legality(herm, 'illegal', f'{found[1]}{at}{hint}')
    pts = decided
    loose = _inexact(m)  # floating-point entries: SymPy's arithmetic on them rounds, so it proves nothing here
    herm = 'proved' if not loose and _zero_matrix(m - m.H) else 'numeric' if pts else 'unknown'
    for vals, a in pts:  # A ≤ I on the points that passed the two tests above
        above = _np_above_identity(a)
        if above:
            free = [str(x) for x in syms if not x.is_real and not any(x in g for g in normalized)]
            state = (f' (if {", ".join(free)} {"are" if len(free) > 1 else "is"} among the amplitudes of a state, declare '
                     f'the amplitudes with normalized= in the Context)') if free else ''
            return Legality(herm, 'numeric', f'{above}{_point(syms, vals)}{state}', upper='illegal')
    upper = 'numeric' if pts else 'unknown'
    if herm == 'proved':
        traces = (not syms or m.rows <= EXACT_PSD_DIM) and _projector_multiple(m, pts)
        if traces:
            if _factor_at_most_one(*traces, normalized):
                return Legality('proved', 'proved', 'c·P with P an orthogonal projector and 0 ≤ c ≤ 1 (SymPy)', upper='proved')
            return Legality('proved', 'proved', how=how, samples=len(pts) if syms else 0, upper=upper)
        if not syms:
            r = m.is_positive_semidefinite  # m = m† here; SymPy would otherwise test (m + m†)/2 instead
            if r is False:
                return Legality('proved', 'illegal', 'not positive semidefinite (SymPy)')
            if r is True:
                top = _exact_psd(sp.eye(m.rows) - m)
                if top is False:
                    return Legality('proved', 'proved', 'not at most I (SymPy)', upper='illegal')
                return Legality('proved', 'proved', 'SymPy (pivoted Cholesky)' if top else '', how=how,
                                upper='proved' if top else upper)
    return Legality(herm, 'numeric' if pts else 'unknown', how=how, samples=len(pts) if syms else 0, inexact=loose, upper=upper)


def _unreal_hint(syms):
    """The symbols that are not declared real, as a hint for a refutation at a complex value of them."""
    unreal = [str(x) for x in syms if not x.is_real]
    return f' (its symbol{"s" if len(unreal) > 1 else ""} {", ".join(unreal)} {"are" if len(unreal) > 1 else "is"} not declared real)' if unreal else ''


def _point(syms, vals):
    """' at x=…, y=…', the values of the symbols at a floating-point point ('' for a constant matrix)."""
    return (' at ' + ', '.join(f'{x}={v:.3g}' for x, v in zip(syms, vals))) if syms else ''


def _number(z):
    """A floating-point entry, real when its imaginary part is rounding error."""
    z = complex(z)
    return f'{z.real:.4g}' if abs(z.imag) <= 1e-12 * max(1.0, abs(z.real)) else f'{z:.4g}'


ISOMETRY = {'unitary': 'U†U', 'complete': 'Σ M_i†M_i'}  # the matrix that must be I, by property


def _identity_gap(g, tol=LEGAL_TOL):
    """None if the numpy matrix g, whose entries are finite, is I up to the relative tolerance; otherwise the entry
    (i, j) farthest from I. Where a modulus overflows (an entry beyond about 1.3e308), the largest real or imaginary
    part measures the distance and the scale instead, so that no comparison is made with an infinity."""
    import numpy as np
    with np.errstate(all='ignore'):
        d = g - np.eye(g.shape[0])
        dev, scale = np.abs(d), max(1.0, float(np.abs(g).max()))
        if not (np.isfinite(dev).all() and math.isfinite(scale)):
            dev = np.maximum(np.abs(d.real), np.abs(d.imag))
            scale = max(1.0, float(np.maximum(np.abs(g.real), np.abs(g.imag)).max()))
    i, j = np.unravel_index(int(dev.argmax()), dev.shape)
    return (int(i), int(j)) if dev[i, j] > tol * scale else None


def _np_isometry(arrs, prop, tol=LEGAL_TOL):
    """None if Σ_i M_i†M_i = I for the numpy matrices arrs (one gate [U] for prop 'unitary', the operators of a
    measurement for 'complete'; their entries are finite) up to the relative tolerance; otherwise what is wrong.

    Overflow. When Σ_i M_i†M_i overflows, the property is refuted with finite numbers: its diagonal holds the sums of
    the squared moduli of the columns, so it is I only if no entry of an M_i exceeds 1 in modulus, and with every entry
    at most 1 the sum could not overflow. So an entry beyond 1 is named. ('undecided', why) is left for a case this
    argument does not reach; it is never a pass."""
    import numpy as np
    bad = _shape_problem([a.shape for a in arrs])
    if bad:
        return bad
    with np.errstate(all='ignore'):
        g = sum(a.conj().T @ a for a in arrs)
    if not np.isfinite(g).all():
        parts = [np.maximum(np.abs(a.real), np.abs(a.imag)) for a in arrs]
        k = max(range(len(arrs)), key=lambda x: float(parts[x].max()))
        r, c = np.unravel_index(int(parts[k].argmax()), parts[k].shape)
        if parts[k][r, c] > 1:
            op = 'U' if prop == 'unitary' else f'operator {k}'
            return (f'not {prop}: entry ({r}, {c}) of {op} is {_number(arrs[k][r, c])}, more than 1 in modulus, so '
                    f'entry ({c}, {c}) of {ISOMETRY[prop]} is more than 1 (it overflows in floating point)')
        return 'undecided', f'{ISOMETRY[prop]} could not be computed with finite numbers in floating point'
    gap = _identity_gap(g, tol)
    if gap is None:
        return None
    i, j = gap
    return f'not {prop}: entry ({i}, {j}) of {ISOMETRY[prop]} is {_number(g[i, j])} instead of {int(i == j)}'


def _shape_problem(shapes):
    """Why matrices of these shapes cannot be a gate or the operators of a measurement, or ''."""
    if not shapes:
        return 'not complete: it has no operators'
    for s in shapes:
        if len(s) != 2 or s[0] != s[1]:
            return f'not square: {"×".join(map(str, s))}'
    if len(set(shapes)) > 1:
        return 'not complete: its operators have different sizes, ' + ', '.join(f'{r}×{c}' for r, c in shapes)
    return ''


def classify_gate(u, samples=12, seed=0, normalized=()):
    """Is the gate matrix u unitary, u†u = I? Returns an OpLegality ('unitary'); see _classify_isometry."""
    return _classify_isometry([u], 'unitary', samples, seed, normalized)


def classify_measurement(ms, samples=12, seed=0, normalized=()):
    """Is the measurement with operators ms complete, Σ_i M_i†M_i = I? Returns an OpLegality ('complete')."""
    return _classify_isometry(list(ms), 'complete', samples, seed, normalized)


def _classify_isometry(ms, prop, samples=12, seed=0, normalized=()):
    """Σ_i M_i†M_i = I for the matrices ms (a gate [U], or the operators of a measurement), as classify_matrix decides
    the properties of a predicate. Refuted when an entry of G = Σ_i M_i†M_i differs from I beyond the relative tolerance
    LEGAL_TOL on a floating-point point, which is the constant G itself or one of `samples` random values of the
    symbols (_sample_points, own random generator with this seed); proved when SymPy simplifies G − I to 0; otherwise
    numeric evidence. Numpy arrays (a numeric context) are tested in floating point only. An operator with a
    non-finite entry makes the gate or measurement illegal, as in classify_matrix. Operators with floating-point
    entries (_inexact) are never proved, as in classify_matrix, and the result has inexact=True."""
    import numpy as np

    def nonfinite(found):
        bad = [(i, b) for i, b in enumerate(found) if b]
        if not bad:
            return None
        i, b = bad[0]
        return OpLegality(prop, 'illegal', f'has a non-finite entry: {f"operator {i}, " if prop == "complete" else ""}{b}')
    loose = any(_inexact(m) for m in ms)  # SymPy's arithmetic on floating-point entries rounds: nothing is proved
    if not all(isinstance(m, sp.MatrixBase) for m in ms):
        arrs = [np.asarray(m, dtype=complex) for m in ms]
        leg = nonfinite([_np_nonfinite(a) for a in arrs])
        if leg:
            return leg
        why = _np_isometry(arrs, prop)
        if isinstance(why, tuple):
            return OpLegality(prop, 'unknown', why[1], how='in floating point', inexact=loose)
        return OpLegality(prop, 'illegal', why) if why else OpLegality(prop, 'numeric', how='in floating point', inexact=loose)
    bad = _shape_problem([m.shape for m in ms])
    if bad:
        return OpLegality(prop, 'illegal', bad)
    leg = nonfinite([_sp_nonfinite(m) for m in ms])
    if leg:
        return leg
    g = sum((m.H * m for m in ms), sp.zeros(*ms[0].shape))
    syms = sorted(set().union(*(m.free_symbols for m in ms)), key=str)
    pts = _sample_points(g, syms, samples, seed, normalized)
    for vals, a in pts:
        gap = _identity_gap(a)
        if gap is None:
            continue
        i, j = gap
        shown = _number(a[i, j]) if syms else _simplify(g[i, j])
        return OpLegality(prop, 'illegal', f'not {prop}: entry ({i}, {j}) of {ISOMETRY[prop]} is {shown} instead of '
                                           f'{int(i == j)}{_point(syms, vals)}{_unreal_hint(syms)}')
    if not loose and _zero_matrix(g - sp.eye(g.rows)):
        return OpLegality(prop, 'proved', 'SymPy')
    if not syms and not pts:  # a constant G that floating point cannot hold (e.g. an overflow): SymPy decides it
        for i, j in itertools.product(range(g.rows), range(g.cols)):
            if _simplify(g[i, j] - int(i == j)) != 0:
                v = _simplify(g[i, j])
                v = sp.N(v, 4) if v.is_number and len(str(v)) > 24 else v  # 1.000e+400, not 401 digits
                return OpLegality(prop, 'illegal', f'not {prop}: entry ({i}, {j}) of {ISOMETRY[prop]} is {v} instead '
                                                   f'of {int(i == j)}')
    return OpLegality(prop, 'numeric' if pts else 'unknown', how='in floating point' if not syms else 'on random samples',
                      samples=len(pts) if syms else 0, inexact=loose)


def check_classical(ctx, phi, psi):
    """Prove phi ⇒ psi only with an exact encoding of both sides."""
    try:
        exact, unproved = pow_ranges(ctx, [phi], [psi])
        if unproved:
            return 'hole', str(PowRangeError(unproved))
        f, g = to_z3(phi, ctx.zvar, exact), to_z3(psi, ctx.zvar, exact)
    except HoleError as e:
        return 'hole', str(e)
    s = z3.Solver()
    s.add(*ctx.domain_constraints(cfree(phi) | cfree(psi)))
    s.add(f, z3.Not(g))
    r = s.check()
    if r == z3.unsat:
        return 'proved', 'Z3'
    if r == z3.sat:
        m = s.model()
        return 'fails', 'counterexample ' + ', '.join(f'{d}={m[d]}' for d in m.decls())
    return 'hole', 'Z3 returned unknown'


def _embed_np(op, pos, n):
    """The operator op on the qubits at positions pos, extended by the identity to all n qubits."""
    import numpy as np
    k = len(pos)
    perm = list(pos) + [x for x in range(n) if x not in pos]
    full = np.kron(np.asarray(op, dtype=complex), np.eye(2 ** (n - k)))
    inv = list(np.argsort(perm))
    return full.reshape([2] * (2 * n)).transpose(inv + [n + x for x in inv]).reshape(2 ** n, 2 ** n)


def qeval_np(ctx, a, env, S):
    """Numeric value of a quantum predicate formula for one sample S (numeric contexts only)."""
    import numpy as np
    n = len(ctx.qubits)

    def gate(name, args, qs):
        g = ctx.gates[name]
        op = g(S, *args) if callable(g) else g
        ctx.note_np_op('gate', name, args if callable(g) else (), [op], constant=not callable(g), k=len(qs))
        return _embed_np(op, [ctx.qubits.index(x) for x in _qubit_names(ctx, qs, env, f'F_{name}[{{}}]')], n)
    if isinstance(a, QHole):
        raise HoleError(a.reason or 'quantum part is a hole')
    if isinstance(a, QId):
        return np.eye(2 ** n, dtype=complex)
    if isinstance(a, QName):
        p, args = ctx.preds[a.name], [ceval(t, env) for t in a.args]
        try:
            m = np.asarray(p(S, *args) if callable(p) else p, dtype=complex)
        except QubitRangeError as e:
            raise QubitRangeError(f'{e}, in the predicate {pred_label(a.name, args)}') from e
        ctx.note_np(a.name, args, m, constant=not callable(p))
        return m
    if isinstance(a, FU):
        u = gate(a.gate, [ceval(t, env) for t in a.params], a.qs)
        return u.conj().T @ qeval_np(ctx, a.a, env, S) @ u
    if isinstance(a, FB):
        inner = qeval_np(ctx, a.a, env, S)
        out = np.zeros((2 ** n, 2 ** n), dtype=complex)
        for m in range(2):
            k = np.zeros((2, 2))
            k[m, 0] = 1
            kn = _embed_np(k, [ctx.qubits.index(x) for x in _qubit_names(ctx, (a.q,), env, 'F_B[{}]')], n)
            out += kn @ inner @ kn.conj().T
        return out
    if isinstance(a, MSum):
        out = np.zeros((2 ** n, 2 ** n), dtype=complex)
        ms = ctx.meas[a.meas]
        ops = [mi(S) if callable(mi) else mi for mi in ms]
        ctx.note_np_op('measurement', a.meas, (), ops, constant=not any(callable(mi) for mi in ms), k=len(a.qs))
        for i, b in a.branches:
            m = _embed_np(ops[i], [ctx.qubits.index(x) for x in
                                   _qubit_names(ctx, a.qs, env, f'the measurement sum over {a.meas}[{{}}]')], n)
            out += m.conj().T @ qeval_np(ctx, b, env, S) @ m
        return out
    if isinstance(a, QCase):
        return qeval_np(ctx, a.a1 if ceval(a.cond, env) else a.a0, env, S)
    if isinstance(a, QMark):
        return qeval_np(ctx, a.a, env, S)
    raise TypeError(a)


def _state_possible(ctx, phi, env):
    """Can a classical state that agrees with env satisfy phi? Returns ('no', ''), ('yes', '') or ('maybe', why).
    'maybe': phi has a power whose exponent pow_ranges cannot confine to 0..POW_MAX (with env as an extra
    hypothesis). Raises HoleError for a hole."""
    pins = [Bin('=', Var(v), Num(val)) for v, val in env.items()]
    exact, unproved = pow_ranges(ctx, [phi] + pins)
    if unproved:
        return 'maybe', str(PowRangeError(unproved))
    s = z3.Solver()
    s.add(to_z3(phi, ctx.zvar, exact))
    s.add(*ctx.domain_constraints(cfree(phi) | set(env)))
    s.add(*[ctx.zvar(v) == val for v, val in env.items()])
    if s.check() == z3.unsat:
        return 'no', ''
    return 'yes', ''


def check_quantum(ctx, phi, a, b):
    """Under phi, a ≤ b in the Löwner order. Exact with SymPy when the difference simplifies to 0,
    otherwise tested numerically on random values of the parameters. A numeric context (one with a
    sampler) only tests, in floating point. A comparison that evaluates a predicate, gate or measurement with
    floating-point entries (its Legality has inexact=True, see _inexact) is at best tested, never proved. With
    samples = 0 nothing is tested: what SymPy cannot decide is a hole."""
    if qhole(a) or qhole(b):
        return 'hole', 'depends on a hole'
    if a == b:
        return 'proved', 'same predicate'
    if ctx.sampler is not None:
        return _check_numeric(ctx, phi, a, b)
    vs = sorted(qfree(a) | qfree(b))
    unbounded = [v for v in vs if ctx.values(v) is None]
    if unbounded:
        return 'hole', f'quantum part depends on {", ".join(unbounded)}, which has no finite range'
    results, undefined = [], []
    wa, wb = wd(a), wd(b)
    for vals in itertools.product(*[ctx.values(v) for v in vs]):
        env = dict(zip(vs, vals))
        try:
            possible, why = _state_possible(ctx, phi, env)
        except HoleError as e:
            return 'hole', str(e)
        if possible == 'no':
            continue
        where = ', '.join(f'{v}={val}' for v, val in env.items())
        if not (ceval(wa, env) and ceval(wb, env)):  # a gate would act twice on one qubit: see the Dist condition
            w = ', '.join(f'{v}={env[v]}' for v in sorted(cfree(wa) | cfree(wb)) if v in env)
            if w not in undefined:
                undefined.append(w)
            continue
        used = set()  # the predicates, gates and measurements evaluated here, as keys of ctx.legal
        try:
            raw = ctx.qeval(b, env, used) - ctx.qeval(a, env, used)
        except QubitRangeError as e:
            raise QubitRangeError(f'{e}{", for " + where if where else ""}') from e
        # SymPy's arithmetic on floating-point entries rounds, so what it shows with them is evidence, not a proof
        loose = sorted(f'{key[0]} {pred_label(*key[1:])}' for key in used if getattr(ctx.legal.get(key), 'inexact', False))
        rounded = f'not proved: the entries of {", ".join(loose)} are floating-point numbers' if loose else ''
        try:
            bad = _psd_counterexample(ctx, raw)
        except HoleError as e:  # not finite in floating point at a sample point: not a pass
            results.append(('hole', f'not compared{" for " + where if where else ""}: {e}'))
            continue
        if bad == '' and not loose and _exact_psd(raw) is True:
            bad = None  # rounding in the floating-point test of a constant difference: SymPy proves B − A ≥ 0
        if bad is not None:
            msg = f'not positive{" for " + where if where else ""}{" at " + bad if bad else ""}'
            if possible == 'maybe':  # the state may not satisfy the condition at all
                results.append(('hole', f'{msg}, but whether the condition allows this state is open: {why}'))
            else:
                results.append(('fails', msg))
            continue
        if raw.applyfunc(_simplify).is_zero_matrix:
            results.append(('tested', f'equal{" for " + where if where else ""} in floating-point arithmetic (SymPy), {rounded}')
                           if loose else ('proved', f'equal{" for " + where if where else ""} (SymPy)'))
            continue
        b_pos, b_weak = _supported(ctx, b, env, 'psd')
        a_her, a_weak = _supported(ctx, a, env, 'hermitian')
        rule = _projector_rule(ctx.qeval(a, env), ctx.qeval(b, env), b_positive=b_pos, a_hermitian=a_her or False)
        if rule is None:
            exact = None if loose or raw.free_symbols else _exact_psd(raw)  # a constant difference: decided exactly
            if exact is True:
                results.append(('proved', f'B − A positive semidefinite{" for " + where if where else ""} (SymPy)'))
                continue
            if exact is False:
                msg = f'not positive{" for " + where if where else ""} (SymPy)'
                results.append(('hole', f'{msg}, but whether the condition allows this state is open: {why}')
                               if possible == 'maybe' else ('fails', msg))
                continue
            if ctx.samples == 0:  # nothing was sampled: no evidence
                results.append(('hole', f'not compared{" for " + where if where else ""}: SymPy could not decide it, and '
                                        f'no numeric sample was requested (samples = 0)'))
                continue
            results.append(('tested', f'positive on {ctx.samples} random samples{" for " + where if where else ""}'
                                      if raw.free_symbols else
                                      f'positive in floating point{" for " + where if where else ""}, not decided by SymPy'))
            continue
        found = f'A is c times a projector and B·A = c·A{" for " + where if where else ""} (SymPy)'
        weak = [f'{fact} on numeric evidence only, from predicate{"s" if len(names) > 1 else ""} {", ".join(names)}'
                for fact, names in (('A = A†', a_weak), ('B ≥ 0', b_weak)) if names]
        if rule == 'proved' and not loose:
            results.append(('proved', found))
        else:
            results.append(('tested', ', '.join([found] + ([f'with {" and ".join(weak)}'] if weak else []) +
                                                ([rounded] if loose else []))))
    skipped = f'; not compared where a side is undefined ({"; ".join(undefined)}), see Dist' if undefined else ''
    if not results:
        return 'proved', ('no classical state satisfies the condition' if not undefined else 'nothing to compare') + skipped
    for st in ('fails', 'hole', 'tested'):
        hit = [r for r in results if r[0] == st]
        if hit:
            return st, '; '.join(r[1] for r in hit) + skipped
    return 'proved', '; '.join(r[1] for r in results) + skipped


def _check_numeric(ctx, phi, a, b):
    """Floating-point test of a ≤ b under phi, for every classical state in range and `ctx.samples` random
    samples. Never 'proved': the result is 'tested' or 'fails' (a hole when it cannot compare, or with no sample)."""
    import numpy as np
    vs = sorted(qfree(a) | qfree(b))
    unbounded = [v for v in vs if ctx.values(v) is None]
    if unbounded:
        return 'hole', f'quantum part depends on {", ".join(unbounded)}, which has no finite range'
    if ctx.samples == 0:  # a test on no sample is no evidence
        return 'hole', 'not compared: no numeric sample requested (samples = 0)'
    wa, wb = wd(a), wd(b)
    rng = random.Random(ctx.rng.random())
    samples = [ctx.draw(rng, k + 1) for k in range(ctx.samples)]
    n_env, undefined, worst, open_ = 0, [], 0.0, []
    for vals in itertools.product(*[ctx.values(v) for v in vs]):
        env = dict(zip(vs, vals))
        try:
            possible, why = _state_possible(ctx, phi, env)
        except HoleError as e:
            return 'hole', str(e)
        if possible == 'no':
            continue
        where = ', '.join(f'{v}={val}' for v, val in env.items())
        if not (ceval(wa, env) and ceval(wb, env)):
            undefined.append(where)
            continue
        n_env += 1
        for k, S in enumerate(samples):
            # Every input matrix and sample is finite (check_finite, draw), so a nan or inf here comes from an overflow
            # in the products or the sums. A comparison with it would never fail, so it is a hole, not a pass.
            with np.errstate(all='ignore'):
                try:
                    d = qeval_np(ctx, b, env, S) - qeval_np(ctx, a, env, S)
                except QubitRangeError as e:
                    raise QubitRangeError(f'{e}{", for " + where if where else ""}') from e
                h = (d + d.conj().T) / 2
                try:
                    low = float(np.linalg.eigvalsh(h).min()) if np.isfinite(h).all() else math.nan
                except np.linalg.LinAlgError:
                    low = math.nan
            if not math.isfinite(low):
                return 'hole', (f'not compared{" for " + where if where else ""} on random sample {k + 1}: B − A has a '
                                f'non-finite entry in floating point, although every input is finite (an overflow)')
            # Every named predicate has been classified Hermitian (exactly or on its samples, see Context.note_np),
            # and conjugations and sums keep that, so (d + d†)/2 above only removes rounding error before eigvalsh.
            worst = min(worst, low)
            if low < -1e-8:
                msg = f'not positive{" for " + where if where else ""} on random sample {k + 1} (lowest eigenvalue {low:.3g})'
                if possible == 'maybe':
                    open_.append(f'{msg}, but whether the condition allows this state is open: {why}')
                    break
                return 'fails', msg
    dim = 2 ** len(ctx.qubits)
    skipped = f'; not compared where a side is undefined ({"; ".join(undefined)}), see Dist' if undefined else ''
    if open_:
        return 'hole', '; '.join(open_) + skipped
    return 'tested', (f'numeric only: {dim}-dimensional, {ctx.samples} random samples in each of {n_env} classical '
                      f'state(s), floating point (lowest eigenvalue {worst:.1e})' + skipped)


def _projector_rule(a, b, b_positive, a_hermitian=None):
    """A ≤ B when A = c·P for an orthogonal projector P, B·A = c·A and B ≥ 0. B then keeps the range of P with
    eigenvalue c, so B = c·P + (I − P)B(I − P) ≥ c·P = A. Both identities are multiplied by tr(A) to avoid dividing
    by c = tr(A²)/tr(A); for a Hermitian A, tr(A) = 0 makes the first one tr(A²)·A = 0, so A = 0.

    Trust boundary. The two identities are checked exactly here; the conclusion also rests on two facts that are not:
    - A = A†. Without it, A² = c·A only makes A an oblique projector, and a nilpotent A (tr(A) = tr(A²) = 0) passes
      both identities trivially.
    - B ≥ 0. Every rule builds B from the postcondition by conjugations M†XM, the sums of the measurement and
      initialisation rules and case selection, which keep a positive operator positive, so B ≥ 0 when every named
      predicate in it is.
    The caller supplies these from the classification of the named predicates (classify_matrix, _supported):
    b_positive is 'proved' when every named predicate in B is proved positive semidefinite, and 'numeric' when the
    positivity of one of them rests on numeric evidence; a_hermitian likewise for the Hermiticity of those in A
    (None: checked here, exactly). True counts as 'proved'. Without either fact the rule does not apply.

    Returns None when the rule does not apply (the caller falls back to the general comparison), 'proved' when the two
    identities hold and both facts are proved, and 'numeric' when they hold and one of the facts rests on numeric
    evidence. check_quantum marks the first checked and the second tested, naming the fact and its predicates."""
    b_positive = 'proved' if b_positive is True else b_positive
    a_hermitian = 'proved' if a_hermitian is True else a_hermitian
    if b_positive not in ('proved', 'numeric'):
        return None
    if a_hermitian is None:
        a_hermitian = 'proved' if (a - a.H).applyfunc(_simplify).is_zero_matrix else None
    if a_hermitian not in ('proved', 'numeric'):
        return None
    t1, t2 = a.trace(), (a * a).trace()
    if not ((t1 * (a * a) - t2 * a).applyfunc(_simplify).is_zero_matrix
            and (t1 * (b * a) - t2 * a).applyfunc(_simplify).is_zero_matrix):
        return None
    return 'proved' if (a_hermitian, b_positive) == ('proved', 'proved') else 'numeric'


def _names_at(a, env, acc=None):
    """The named predicates, with their argument values, that the formula a evaluates in the classical state env."""
    acc = set() if acc is None else acc
    if isinstance(a, QName):
        acc.add((a.name, tuple(ceval(t, env) for t in a.args)))
    elif isinstance(a, (FU, FB, QMark)):
        _names_at(a.a, env, acc)
    elif isinstance(a, MSum):
        for _, b in a.branches:
            _names_at(b, env, acc)
    elif isinstance(a, QCase):
        _names_at(a.a1 if ceval(a.cond, env) else a.a0, env, acc)
    return acc


def _supported(ctx, a, env, prop):
    """How every named predicate that a evaluates in env is known to be Hermitian ('hermitian') or positive
    semidefinite ('psd'): ('proved', []) when each is proved, ('numeric', labels) when the labelled ones rest on
    numeric evidence and the others are proved, and (None, []) when one is neither. The property is kept by every
    operation the rules build a formula with."""
    weak = []
    for name, args in sorted(_names_at(a, env), key=str):
        v = getattr(ctx.legal.get(('predicate', name, args)), prop, None)
        if v == 'numeric':
            weak.append(pred_label(name, args))
        elif v != 'proved':
            return None, []
    return ('numeric' if weak else 'proved'), weak


def _psd_counterexample(ctx, d):
    """Return a parameter assignment where d is not positive semidefinite ('' when d has no symbols), or None.

    A d with symbols is evaluated at ctx.samples random values of them, drawn from ctx.rng (_param_values, so a group
    of ctx.normalized is a state). A d without symbols has one
    value, so it is converted to floating point once, in one step (the values of complex() on each entry), and its
    eigenvalues are computed once; no random value is drawn for it, so the stream of ctx.rng is as before.

    A value whose eigenvalues are not finite (a nan or an infinity at the point, e.g. 1/x near x = 0) raises HoleError:
    a comparison with it would never fail, so it must not count as a pass.

    An eigenvalue below the tolerance is computed once more with CONFIRM_DPS significant digits, from the same
    parameter values, and only a value that stays below the tolerance is returned. So a sum of large rotation angles
    that cancels exactly, whose double-precision value has a rounding error far above the tolerance, is not reported."""
    syms = sorted(d.free_symbols, key=str)
    if not syms:
        import numpy as np
        if _lowest_eigenvalue(mpmath.matrix(np.array(d.evalf(), dtype=complex).tolist())) >= -1e-9:
            return None
        with mpmath.workdps(CONFIRM_DPS):
            return '' if _lowest_eigenvalue(mpmath.matrix(d.evalf(CONFIRM_DPS).tolist())) < -1e-9 else None
    f = sp.lambdify(syms, d, modules='mpmath')
    for _ in range(ctx.samples):
        vals = _param_values(syms, ctx.rng, ctx.normalized)
        if any(v is None for v in vals):
            bad = ', '.join(str(s) for s, v in zip(syms, vals) if v is None)
            raise HoleError(f'the samples cannot respect the declared assumptions of {bad}')
        at = ', '.join(f'{s}={v:.3g}' if isinstance(v, float) else f'{s}={v:.2g}' for s, v in zip(syms, vals))
        if _lowest_eigenvalue(mpmath.matrix(f(*vals)), at) < -1e-9:
            with mpmath.workdps(CONFIRM_DPS):
                if _lowest_eigenvalue(mpmath.matrix(f(*[mpmath.mpmathify(v) for v in vals])), at) < -1e-9:
                    return at
    return None


def _exact_psd(d):
    """For a constant difference d with exact entries: True or False when SymPy decides d ≥ 0 (d = d† and SymPy's
    pivoted Cholesky test, as classify_matrix does for a constant predicate), None when it does not."""
    return d.is_positive_semidefinite if _zero_matrix(d - d.H) else None


def _lowest_eigenvalue(m, at=''):
    """The lowest eigenvalue of the mpmath matrix m, by mpmath.eighe. m is a value of a difference of Hermitian matrices
    (every named predicate was classified Hermitian, and the rules keep it), so (m + m†)/2 only removes rounding error
    before eighe, which reads one triangle. Raises HoleError when an eigenvalue is not finite or eighe does not
    converge, which a nan or an infinity in m causes."""
    m = (m + m.transpose_conj()) / 2
    at = f' at {at}' if at else ''
    try:
        ev = [float(mpmath.re(x)) for x in mpmath.eighe(m, eigvals_only=True)]
    except (RuntimeError, ZeroDivisionError, ValueError) as e:
        raise HoleError(f'the eigenvalues of B − A could not be computed in floating point{at} ({e}); '
                        f'a nan or an infinity in it causes this') from e
    if not all(math.isfinite(x) for x in ev):
        raise HoleError(f'B − A has a non-finite eigenvalue in floating point{at}')
    return min(ev)


def check_entail(ctx, lhs, rhs):
    """(phi, A) ⊨ (psi, B): phi ⇒ psi and, under phi, A ≤ B."""
    cs, cd = check_classical(ctx, lhs[0], rhs[0])
    qs, qd = check_quantum(ctx, lhs[0], lhs[1], rhs[1])
    order = ['fails', 'hole', 'tested', 'proved']
    status = min((cs, qs), key=order.index)
    status = {'proved': 'checked'}.get(status, status)
    return status, f'classical: {cd}; quantum: {qd}'


# ---------------------------------------------------------------- generation


def assertion_only(n):
    """The node of a lone `assert P`: Rule-Conseq from P, whose premises are only entailments (Generator.gen). In a
    sequence its entailments join the Seq node, as those of an assertion after a command do (gen_seq)."""
    return n['rule'] == 'Conseq' and isinstance(n['stmt'], Assert)


class Generator:
    def __init__(self, ctx, disp=None, annotations=None):
        self.annotations = annotations or {}
        self.ctx = ctx
        self.disp = disp or PLAIN
        self.start_run()

    def start_run(self):
        """The per-derivation state, fresh for each generate(): a second derivation on the same Generator gets the node
        ids, the proved map and the bound variables that a fresh Generator would give it. The ids are unique within one
        tree, which is what a payload needs; ast_json reads the proved map of the last derivation only."""
        self.count = itertools.count(1)
        self.proved = {}  # id(statement) -> id of the derivation node that proves it (first one wins)
        self.zcount = itertools.count(1)  # bound variables of Rule-Loop-tot: z1, z2, ... in order of application
        self.taken = set().union(*[cfree(p) | qfree(a) for p, a in self.annotations.values()])  # names fresh_z avoids

    def fresh_z(self):
        """The variable z of one application of Rule-Loop-tot, {φ ∧ b ∧ t = z, I} S {t < z, I}. Every application gets
        its own, because an inner loop's termination premise is derived inside the outer one's and holds both of them.
        The name is not a declared variable or one the program, the specification or an annotation mentions."""
        while True:
            name = f'z{next(self.zcount)}'
            if name not in self.ctx.cvars and name not in self.taken:
                return Var(name)

    def nid(self, rule):
        return f'n{next(self.count)}_{re.sub(r"[^A-Za-z]", "", rule).lower()}'

    def node(self, rule, pre, s, post, kids=(), status='rule', note=''):
        n = {'id': self.nid(rule), 'rule': rule, 'pre': pre, 'stmt': s, 'post': post,
             'kids': list(kids), 'status': status, 'note': note}
        self.proved.setdefault(id(s), n['id'])
        return n

    def entail(self, lhs, rhs, rule='Conseq', where=''):
        """The verification condition lhs ⊨ rhs. where: its place in the program, for the message of a
        QubitRangeError, such as 'before line 4'."""
        try:
            status, detail = check_entail(self.ctx, lhs, rhs)
        except QubitRangeError as e:
            raise QubitRangeError(f'{e}, in the verification condition {where}' if where else str(e)) from e
        return {'id': self.nid('ent'), 'rule': rule, 'entail': True, 'lhs': lhs, 'rhs': rhs,
                'kids': [], 'status': status, 'note': detail}

    def dist_node(self, lhs, rhs):
        """Ying's entailment needs both sides defined in the same classical states (Def. 4.5), and a side is
        defined when every gate and measurement in it acts on different qubits. When a subscript depends
        on a classical variable this is a classical verification condition of its own, checked with Z3."""
        w1, w2 = wd(lhs[1]), wd(rhs[1])
        if w1 == w2:
            return None
        goal = w2 if w1 == TRUE else conj(Bin('or', Not(w1), w2), Bin('or', Not(w2), w1))
        status, detail = check_classical(self.ctx, lhs[0], goal)
        return {'id': self.nid('dist'), 'rule': 'Dist', 'entail': True, 'lhs': (lhs[0], None), 'rhs': (goal, None),
                'kids': [], 'status': {'proved': 'checked'}.get(status, status), 'note': f'different qubits: {detail}'}

    def conseq_kids(self, lhs, rhs, where=''):
        d = self.dist_node(lhs, rhs)
        return [self.entail(lhs, rhs, where=where)] + ([d] if d else [])

    def range_cond(self, x, e, decided=None):
        """The condition that the value of e lies in the declared range of x. The precondition of x := e and of a
        measurement into x contains it, so a derivation also keeps x in its range in the classical states that a
        premise admits and the program does not reach: every check assumes the declared ranges (Context.
        domain_constraints), and the value analysis covers the reachable states only. A bound that the declared ranges
        of the variables of e imply is left out, and so is the whole condition when both are implied. decided: the
        result for the same e without display marks, so that the marked formula keeps the same bounds."""
        d = self.ctx.domain(x)
        lo, hi = ((0, 1) if d == 'bit' else (0, None) if d == 'nat' else tuple(d) if isinstance(d, (tuple, list))
                  else (None, None))

        def bounds(v):
            return ([Bin('<=', Num(lo), v)] if lo is not None else []) + ([Bin('<=', v, Num(hi))] if hi is not None else [])

        if decided is not None:
            kept = conj_parts(decided)
            return conj(*[csimp(b) for b, u in zip(bounds(e), bounds(unmark(e))) if csimp(u) in kept])
        keep = []
        for b in bounds(e):
            b = csimp(b)
            if b == TRUE:
                continue
            if b == FALSE:
                return FALSE
            try:
                goal = to_z3(b, self.ctx.zvar)
            except HoleError:  # a power whose exponent is not known to be small: keep the bound, a check decides it
                keep.append(b)
                continue
            sol = z3.Solver()
            sol.add(*self.ctx.domain_constraints(cfree(b)))
            sol.add(z3.Not(goal))
            if sol.check() != z3.unsat:
                keep.append(b)
        return conj(*keep)

    def mark(self, n, post, x, values, apply):
        """Display only: the same substitution once more with the inserted values wrapped in Mark('sb'), and
        the postcondition with x wrapped in Mark('sbx'). The derivation keeps the unmarked formulas."""
        phi, a = post
        if x not in cfree(phi) | qfree(a):
            return
        xm = Mark(Var(x), 'sbx')
        n['marks'] = {'pre': apply([Mark(v) for v in values]), 'post': (csubst(phi, x, xm), qsubst(a, x, xm)),
                      'subst': [(v, x) for v in values]}

    def with_conseq(self, need_pre, derived, s, post):
        """Strengthen the precondition of `derived` to need_pre, flattening into a Seq node, or into the Conseq node of
        a fragment that is only assertions (assertion_only)."""
        if need_pre == derived['pre']:
            return derived
        ents = self.conseq_kids(need_pre, derived['pre'], f'before line {s.line}')
        if derived['rule'] == 'Seq' or assertion_only(derived):
            n = self.node('Seq + Conseq' if derived['rule'] == 'Seq' else 'Conseq', need_pre, s, post, ents + derived['kids'])
            if self.proved.get(id(s)) == derived['id']:
                self.proved[id(s)] = n['id']
            return n
        return self.node('Conseq', need_pre, s, post, ents + [derived])

    def annotation(self, s):
        """The assertion that `assert P` names. A name missing from the annotations raises KeyError, in every position."""
        return self.annotations[s.name]

    def gen(self, s, post, in_term=False):
        """Apply the rules backwards to s with postcondition post. in_term: s is part of the body of a termination
        premise of Rule-Loop-tot, {φ ∧ b ∧ t = z, I} S {t < z, I} (see gen_while)."""
        phi, a = post
        if isinstance(s, Skip):
            return self.node('Skip', post, s, post)
        if isinstance(s, Assert):
            # `assert P` alone (a whole program, branch or loop body): P holds here, and Rule-Conseq links it to
            # what follows, as for an assertion at the end of a sequence (gen_seq). A termination premise ignores the
            # user's assertions: they cannot mention its bound variable z, and their quantum part is not I there.
            if in_term:
                return self.node('Skip', post, s, post)
            ann = self.annotation(s)
            return self.node('Conseq', ann, s, post, self.conseq_kids(ann, post, f'after the assertion at line {s.line}'))
        if isinstance(s, Assign):
            rc = self.range_cond(s.x, s.e)
            pre = (conj(csubst(phi, s.x, s.e), rc), qsubst(a, s.x, s.e))
            n = self.node('Ass', pre, s, post)
            self.mark(n, post, s.x, [s.e], lambda v: (conj(csubst(phi, s.x, v[0]), self.range_cond(s.x, v[0], rc)),
                                                      qsubst(a, s.x, v[0])))
            return n
        if isinstance(s, Init):
            return self.node('Init', (phi, FB(s.q, a)), s, post)
        if isinstance(s, Unitary):
            return self.node('Uni', (phi, FU(s.gate, s.qs, a, s.params)), s, post)
        if isinstance(s, Measure):
            outs = range(len(self.ctx.meas[s.meas]))
            pre = (conj(*[csubst(phi, s.x, Num(i)) for i in outs], *[self.range_cond(s.x, Num(i)) for i in outs]),
                   MSum(s.meas, s.qs, tuple((i, qsubst(a, s.x, Num(i))) for i in outs)))
            n = self.node('MeasΣ', pre, s, post)
            self.mark(n, post, s.x, [Num(i) for i in outs],
                      lambda v: (conj(*[csubst(phi, s.x, w) for w in v], *[self.range_cond(s.x, Num(i)) for i in outs]), MSum(s.meas, s.qs, tuple((i, qsubst(a, s.x, w)) for i, w in zip(outs, v)))))
            return n
        if isinstance(s, Seq):
            return self.gen_seq(s, post, in_term=in_term)
        if isinstance(s, If):
            n1, n0 = self.gen(s.s1, post, in_term=in_term), self.gen(s.s0, post, in_term=in_term)
            (p1, a1), (p0, a0) = n1['pre'], n0['pre']
            pre_phi = conj(Bin('or', conj(s.b, p1), conj(Not(s.b), p0))) if (p1, p0) != (TRUE, TRUE) else TRUE
            pre = (pre_phi, a1 if a1 == a0 else QCase(s.b, a1, a0))
            k1 = self.with_conseq((conj(pre[0], s.b), pre[1]), n1, s.s1, post)
            k0 = self.with_conseq((conj(pre[0], Not(s.b)), pre[1]), n0, s.s0, post)
            return self.node('Cond', pre, s, post, [k1, k0])
        if isinstance(s, While):
            return self.gen_while(s, post, in_term=in_term)
        raise TypeError(s)

    def gen_seq(self, s, post, in_term=False):
        """A sequence, cut at its last `assert P`: the part before is derived against P, the part after it from P,
        and Rule-Conseq links P to what the part after needs, or to post when nothing follows. Several assertions in
        a row are linked by entailments, P₁ ⊨ P₂, each one kept. In a termination premise (in_term) the assertions are
        left out, as in gen."""
        items = s.items
        if in_term:
            items = [t for t in items if not isinstance(t, Assert)]
            if not items:
                return self.node('Skip', post, s, post)
        cut = max((i for i, t in enumerate(items) if isinstance(t, Assert)), default=None)
        if cut is None:
            kids, cur = [], post
            for t in reversed(items):
                n = self.gen(t, cur, in_term=in_term)
                kids.insert(0, n)
                cur = n['pre']
            return self.node('Seq', cur, s, post, kids)
        ann = self.annotation(items[cut])
        before, after = items[:cut], items[cut + 1:]
        if after:
            astmt = after[0] if len(after) == 1 else Seq(after[0].line, after)
            ans = [self.with_conseq(ann, self.gen(astmt, post, in_term=in_term), astmt, post)]
        else:
            ans = self.conseq_kids(ann, post, f'after the assertion at line {items[cut].line}')
        if not before:
            return ans[0] if len(ans) == 1 and not ans[0].get('entail') else self.node('Conseq', ann, s, post, ans)
        synthetic = len(before) > 1
        bstmt = before[0] if not synthetic else Seq(before[0].line, before)
        bn = self.gen(bstmt, ann, in_term=in_term)
        # a Seq of the part before, or the Conseq node of an assertion just before this one, joins this Seq
        flat = (synthetic and bn['rule'] == 'Seq') or assertion_only(bn)
        kids = (bn['kids'] if flat else [bn]) + ans
        return self.node('Seq', bn['pre'], s, post, kids)

    def gen_while(self, s, post, in_term=False):
        """Rule-Loop-tot. Derivations are for total correctness, so a loop without a bound function (s.rank) is a hole,
        wherever it stands: its node keeps the key Loop-tot and the invariant premise, which is still derived and
        checked; the termination premise and φ → t ≥ 0 are missing, and the node has status 'hole' with a note saying
        that the bound function that proves termination is missing."""
        if s.invariant is None:
            hole = (CHole('loop invariant needed'), QHole('loop invariant needed'))
            return self.node('Loop', hole, s, post, status='hole', note='no loop invariant given')
        inv_phi, inv_a = s.invariant
        if in_term and is_identity(post[1]):
            # Inside a termination premise (quantum part I) an inner loop needs no quantum invariant: it keeps I, so
            # every quantum predicate of a termination premise is I (is_identity). It also keeps the classical facts
            # of the premise that its body cannot change, as QEDIA's identity-predicate premises for the bound function
            # do (e.g. qftSub_preserves, QFTClassicalTriple.lean:209). If the body can change one of those facts, the
            # loop keeps the user's classical invariant alone. Outside a termination premise the user's invariant is
            # always kept, even when the quantum part of the postcondition is I.
            inv_a = QId()
            if not (cfree(post[0]) & assigned(s.body)):
                inv_phi = conj(inv_phi, post[0])
        body = self.gen(s.body, (inv_phi, inv_a), in_term=in_term)
        kids = [self.with_conseq((conj(inv_phi, s.b), inv_a), body, s.body, (inv_phi, inv_a))]
        rule, status, note = 'Loop-tot', 'rule', ''
        if s.rank is None:
            status = 'hole'
            note = ('no bound function given: the bound function that proves termination is missing, so the '
                    'termination premise of Rule-Loop-tot and φ → t ≥ 0 are missing')
        if s.rank is not None:
            z = self.fresh_z()
            rbody = self.gen(s.body, (Bin('<', s.rank, z), QId()), in_term=True)
            kids.append(self.with_conseq((conj(inv_phi, s.b, Bin('=', s.rank, z)), QId()), rbody, s.body,
                                         (Bin('<', s.rank, z), QId())))
            kids.append(self.entail((inv_phi, QId()), (Bin('>=', s.rank, Num(0)), QId()), rule='arith'))
        loop_post = (conj(inv_phi, Not(s.b)), inv_a)
        loop = self.node(rule, (inv_phi, inv_a), s, loop_post, kids, status=status, note=note)
        if loop_post == post:
            return loop
        return self.node('Conseq', loop['pre'], s, post, [loop] + self.conseq_kids(loop_post, post,
                                                                                f'after the loop at line {s.line}'))

    def generate(self, prog, pre, post):
        _check_source_expressions(self.ctx, prog, pre, post, tuple(self.annotations.values()))
        at, violations = _value_sets(self.ctx, prog)  # check_domains, and the reachable states for audit_matrices
        bad = _domain_messages(self.ctx, violations)
        if bad:
            err = RangeError('; '.join(bad))
            err.violations = violations  # Violation (variable, value, statement) entries, for a caller that wants the lines
            raise err
        self.ctx.start_run()
        self.start_run()
        self.ctx.check_qubits(prog, pre, post, self.annotations, at)  # every target qubit exists, VC or not
        self.ctx.classify_constant_preds()
        self.ctx.classify_constant_ops()
        self.taken |= stmt_cfree(prog) | cfree(pre[0]) | qfree(pre[1]) | cfree(post[0]) | qfree(post[1])
        derived = self.gen(prog, post)
        root = self.with_conseq(pre, derived, prog, post)
        # The precondition itself must be defined (Ying, Def. 4.4): dist_node only compares the definedness of two
        # sides, so a precondition as undefined as the derived one, or equal to it, would pass without this condition.
        d = self.dist_node((pre[0], QId()), pre)
        if d is not None:
            root = self.node('Conseq', pre, prog, post, [d, root]) if root is derived else {**root, 'kids': [d] + root['kids']}
        self.ctx.audit_matrices(prog, pre, post, self.annotations, at=at)
        return root


# ---------------------------------------------------------------- export


def summarize(node, counts=None):
    counts = counts if counts is not None else {}
    counts[node['status']] = counts.get(node['status'], 0) + 1
    for k in node['kids']:
        summarize(k, counts)
    return counts


def html_pair(gen, p):
    return [show(p[0], True), qshow(p[1], True, gen.disp) if p[1] is not None else '']


def text_pair(gen, p):
    return f'({show(p[0], False)}, {qshow(p[1], False, gen.disp)})' if p[1] is not None else show(p[0], False)


def to_json(gen, node):
    out = {'id': node['id'], 'rule': node['rule'], 'status': node['status'], 'note': node.get('note', '')}
    if node.get('entail'):
        out.update(entail=True, lhs=html_pair(gen, node['lhs']), rhs=html_pair(gen, node['rhs']), lines=[])
    else:
        out.update(pre=html_pair(gen, node['pre']), post=html_pair(gen, node['post']),
                   prog=pshow(node['stmt'], True, gen.disp), lines=stmt_lines(node['stmt']))
        m = node.get('marks')
        if m:
            out['marks'] = {'pre': html_pair(gen, m['pre']), 'post': html_pair(gen, m['post']),
                            'subst': ', '.join(f'[<span class="sb">{show(v, True)}</span>/<span class="sbx">{x}</span>]' for v, x in m['subst'])}
    out['kids'] = [to_json(gen, k) for k in node['kids']]
    return out


def cjson(e):
    if isinstance(e, Mark):
        return cjson(e.e)
    if isinstance(e, Var):
        return {'t': 'var', 'n': e.name}
    if isinstance(e, Num):
        return {'t': 'num', 'v': e.value}
    if isinstance(e, BoolC):
        return {'t': 'bool', 'v': e.value}
    if isinstance(e, Not):
        return {'t': 'not', 'e': cjson(e.e)}
    if isinstance(e, Monus):
        return {'t': 'monus', 'l': cjson(e.l), 'r': cjson(e.r)}
    if isinstance(e, Bin):
        return {'t': 'bin', 'op': e.op, 'l': cjson(e.l), 'r': cjson(e.r)}
    return {'t': 'hole'}


def reach(ctx, prog):
    """A small value-set analysis: for each statement, the values the variables can have when it runs. Bits and bounded
    integers (domain (lo, hi)) are tracked: each has a value or is not given one yet. Any other variable has a value only
    where an assignment or a measurement has given it one that the analysis knows (see _value_sets); otherwise it is
    unknown, and a test on it goes both ways. Returns {id(statement): set of frozen environments}; an environment is a
    sorted tuple of (variable, value)."""
    return _value_sets(ctx, prog)[0]


def _tracked(ctx):
    """The variables the value analysis follows, with their domains lo..hi: every bit (0..1) and bounded integer."""
    out = {}
    for v, d in ctx.cvars.items():
        if d == 'bit':
            out[v] = (0, 1)
        elif isinstance(d, (tuple, list)):
            out[v] = (d[0], d[1])
    return out


class Violation(tuple):
    """A place where an assignment or a measurement may give a variable a value outside its declared domain. It unpacks
    as (variable, value, statement). `certain` is True when the value was found by evaluating the statement in a state
    of the value analysis (check_domains: "x can be 2"), and False when Z3 found it for an expression with a variable
    whose value the analysis does not know, over an over-approximation of the reachable states (check_domains: "cannot
    show that x stays in its declared range"). `when` holds the values of the expression's variables in that example."""

    def __new__(cls, x, value, stmt, certain=True, when=()):
        v = super().__new__(cls, (x, value, stmt))
        v.certain, v.when = certain, tuple(when)
        return v


CMP_OPS = ('=', '!=', '<', '<=', '>', '>=', 'and', 'or')


def _fact_formulas(ctx, facts):
    """The facts of a state of the value analysis as formulas: a guard b that held, (b, True), gives b, and one that
    failed, (b, False), gives ¬b; a guard with an integer value stands for b ≠ 0, as in ceval. A fact that does not
    translate to a Z3 formula is left out. The order is fixed, so that Z3's models do not depend on hashing."""
    out = []
    for b, held in sorted(facts, key=repr):
        f = b if isinstance(b, (BoolC, Not)) or (isinstance(b, Bin) and b.op in CMP_OPS) else Bin('!=', b, Num(0))
        f = f if held else Not(f)
        try:
            if z3.is_bool(to_z3(f, ctx.zvar, _exponents(f))):
                out.append(f)
        except (HoleError, z3.Z3Exception):
            pass
    return out


def _range_counterexample(ctx, s, env, lo, hi=None, facts=()):
    """The assignment s, x := e, in a state env of the value analysis that does not fix every variable of e: None if Z3
    proves lo ≤ e ≤ hi (no upper bound when hi is None) for every value of the other variables in their declared
    domains, which they keep by induction (see _value_sets), and that satisfies the state's facts, the guards it has
    passed (_value_sets); otherwise (a value of e outside, the values of the variables of e) from Z3's model. A power in
    e whose exponent is not shown to lie in 0..POW_MAX, or an unknown result, raises HoleError. A fact with such a power
    is left out, which only weakens the hypotheses: it is never given to Z3 as an exact formula."""
    free = cfree(s.e)
    forms = _fact_formulas(ctx, facts)
    while True:  # leave out the facts whose powers are not exact, until the exact ones no longer rest on them
        known = free | set().union(*[cfree(f) for f in forms])
        pins = [Bin('=', Var(y), Num(v)) for y, v in env.items() if y in known]
        exact, _ = pow_ranges(ctx, pins + forms, [s.e])
        keep = [f for f in forms if set(_exponents(f)) <= exact]
        if len(keep) == len(forms):
            break
        forms = keep
    unproved = [x for x in _exponents(s.e) if x not in exact]
    if unproved:
        raise HoleError(f'line {s.line}: cannot verify range of {s.x}: {PowRangeError(unproved)}')
    expr = to_z3(s.e, ctx.zvar, exact)
    if z3.is_bool(expr):
        expr = z3.If(expr, 1, 0)
    sol = z3.Solver()
    sol.add(*ctx.domain_constraints(known), *(to_z3(p, ctx.zvar) for p in pins),
            *(to_z3(f, ctx.zvar, exact) for f in forms))
    sol.add(expr < lo if hi is None else z3.Or(expr < lo, expr > hi))
    result = sol.check()
    if result == z3.unsat:
        return None
    if result != z3.sat:
        raise HoleError(f'line {s.line}: cannot verify range of {s.x}: Z3 returned unknown')
    m = sol.model()
    when = tuple((y, m.eval(ctx.zvar(y), model_completion=True).as_long()) for y in sorted(free))
    return m.eval(expr, model_completion=True).as_long(), when


def _value_sets(ctx, prog):
    """The analysis behind reach() and check_domains(). Returns (at, violations): at = {id(statement): environments
    on entry}, each a sorted tuple of (variable, value), and violations = every Violation, in the order found: an
    assignment or a measurement that gives a bit, a bounded integer or a nat a value outside its declared domain, or one
    for which that cannot be ruled out.

    Domains by induction. The checks assume the declared domain of every variable in every state. That holds when the
    input state satisfies the declarations and every assignment and measurement keeps them, which this analysis checks:
    - a bit or bounded integer is tracked. Its value is computed when the expression evaluates in the state; when it
      depends on a variable the state does not fix, Z3 must prove that it stays in lo..hi, and the variable then takes
      every value of lo..hi. Finite inputs are enumerated on first use, keeping their correlations with copies;
    - an assignment to a nat must give a value ≥ 0: computed, or proved by Z3 when the expression depends on a variable
      the state does not fix;
    - a variable declared 'int' (or not declared) has no domain to keep;
    - a measurement m := M[q̄] gives m each outcome 0 .. len(ctx.meas[M]) − 1.
    Z3 assumes the declared domains of the expression's variables, which the induction provides, and the state's facts
    (below). A value found by evaluation is a certain violation; one found by Z3 is not (the unknown variables range
    over their whole domains), and check_domains words the two differently. An undecided Z3 check stops generation with
    HoleError. A tracked variable whose value leaves its domain ends that path there; a nat is forgotten and the path
    goes on.

    Remembered values. A variable that is not tracked (nat, int) keeps the value that an assignment computes in the
    state, or each outcome of a measurement, and is unknown after an assignment whose expression does not evaluate.
    Facts. A guard that does not evaluate in a state (a variable has no value) sends the state both ways,
    and each side remembers what it took: the guard b on the true side, (b, True), and its negation on the false side,
    (b, False). A fact is dropped as soon as one of its variables is assigned or measured, so it holds wherever it is
    kept, and the Z3 range checks assume it (_range_counterexample): inside `while n > 0`, n := n − 1 keeps a nat ≥ 0.
    Inside the analysis a state is (bindings, facts); `at` keeps the bindings only, so its readers (reach, may_touch,
    audit_matrices) see variables and values and nothing else.
    Loops. A loop is run to a fixpoint with a worklist: the environments at its head that have not been through the
    body yet. There is no limit on the number of passes. At the head, the untracked variables that the body may assign
    are forgotten, and so are the facts about any variable it may assign, on entry and after every pass. The fixpoint is
    then reached: a tracked variable is unknown or has one of the finitely many values of its domain, an untracked one
    that the body may assign has no value at the head, any other keeps one of its finitely many values on entry, and a
    fact is a guard of the program or its negation. An environment in which a tracked variable has left its domain is
    recorded as a violation and not kept, so a loop that would run away stops at its first escape."""
    dom = _tracked(ctx)
    at, violations, found = {}, [], set()

    def key(env, facts=frozenset()):
        return tuple(sorted(env.items())), facts

    def drop(facts, names):
        # the facts that no longer hold once the variables in names change
        return frozenset(p for p in facts if not cfree(p[0]) & names)

    def expand(envs, names):
        # Give finite inputs concrete values on first use and retain them, including their correlations with copies.
        for pairs, facts in envs:
            d = dict(pairs)
            missing = sorted((names & dom.keys()) - d.keys())
            for vals in itertools.product(*(range(dom[x][0], dom[x][1] + 1) for x in missing)):
                yield key({**d, **dict(zip(missing, vals))}, facts)

    def split(b, envs):
        t, f = set(), set()
        for pairs, facts in expand(envs, cfree(b)):
            try:
                (t if ceval(b, dict(pairs)) else f).add((pairs, facts))
            except KeyError:  # a variable of b has no value: both ways, each remembering the way it took
                t.add((pairs, facts | {(b, True)}))
                f.add((pairs, facts | {(b, False)}))
        return t, f

    def record(x, v, s, certain=True, when=()):
        k = (x, v, id(s)) if certain else (x, id(s))  # a "cannot show" is reported once per statement
        if k not in found:
            found.add(k)
            violations.append(Violation(x, v, s, certain, when))

    def assign(new, d, facts, x, v, s):
        lo, hi = dom[x]
        v = int(v) if isinstance(v, bool) else v
        if isinstance(v, int) and lo <= v <= hi:
            new.add(key({**d, x: v}, drop(facts, {x})))
        else:
            record(x, v, s)

    def run(s, envs):
        if isinstance(s, Seq):
            for t in s.items:
                envs = run(t, envs)
            return envs
        at.setdefault(id(s), set()).update(pairs for pairs, _ in envs)
        if isinstance(s, Assign):
            new = set()
            for pairs, facts in expand(envs, cfree(s.e)):
                d = dict(pairs)
                try:
                    v = ceval(s.e, d)
                except KeyError:  # a variable of e has no value in this state
                    v = None
                v = int(v) if isinstance(v, bool) else v
                if s.x in dom:
                    if v is not None:
                        assign(new, d, facts, s.x, v, s)
                        continue
                    lo, hi = dom[s.x]
                    bad = _range_counterexample(ctx, s, d, lo, hi, facts)
                    if bad is not None:
                        record(s.x, bad[0], s, False, bad[1])
                        continue
                    for w in range(lo, hi + 1):
                        assign(new, d, facts, s.x, w, s)
                    continue
                out = {y: w for y, w in d.items() if y != s.x}
                nat = ctx.domain(s.x) == 'nat'
                if v is None:
                    bad = _range_counterexample(ctx, s, d, 0, facts=facts) if nat else None
                    if bad is not None:
                        record(s.x, bad[0], s, False, bad[1])
                elif nat and not (isinstance(v, int) and v >= 0):
                    record(s.x, v, s)
                elif isinstance(v, int):
                    out[s.x] = v
                new.add(key(out, drop(facts, {s.x})))
            return new
        if isinstance(s, Measure):
            new = set()
            for pairs, facts in envs:
                d = dict(pairs)
                for v in range(len(ctx.meas[s.meas])):
                    if s.x in dom:
                        assign(new, d, facts, s.x, v, s)
                    else:
                        new.add(key({**d, s.x: v}, drop(facts, {s.x})))
            return new
        if isinstance(s, If):
            t, f = split(s.b, envs)
            return run(s.s1, t) | run(s.s0, f)
        if isinstance(s, While):
            changed = assigned(s.body)
            gone = changed - dom.keys()

            def forget(es):
                return {(tuple(p for p in pairs if p[0] not in gone), drop(facts, changed)) for pairs, facts in es}
            head = forget(envs)
            todo, out = set(head), set()
            while todo:
                t, f = split(s.b, todo)
                out |= f
                todo = forget(run(s.body, t)) - head
                head |= todo
            return out
        return envs

    run(prog, {key({})})
    return at, violations


def stmt_qubits(s):
    """The qubit references of a quantum statement: a gate's or measurement's qs, the one qubit of q := |0⟩."""
    if isinstance(s, Init):
        return (s.q,)
    if isinstance(s, (Unitary, Measure)):
        return tuple(s.qs)
    return ()


def may_touch(ctx, prog):
    """For every gate, measurement or reset q := |0⟩ whose qubits depend on classical variables: the qubits it may act
    on, from reach(). If a subscript depends on a variable the analysis does not know, every element of
    that array is included."""
    envs = reach(ctx, prog)
    out = {}

    def walk(s):
        if isinstance(s, Seq):
            for t in s.items:
                walk(t)
        elif isinstance(s, If):
            walk(s.s1)
            walk(s.s0)
        elif isinstance(s, While):
            walk(s.body)
        elif any(isinstance(q, QRef) for q in stmt_qubits(s)):
            found = set()
            for e in envs.get(id(s), set()):
                for q in stmt_qubits(s):
                    try:
                        found.add(ref_name(q, dict(e)))
                    except KeyError:
                        found.update(x for x in ctx.qubits if x.startswith(q.arr + '['))
            out[id(s)] = [x for x in ctx.qubits if x in found]
    walk(prog)
    return out


def domain_violations(ctx, prog):
    """Every Violation, (variable, value, statement), where an assignment or a measurement may give a bit, a bounded
    integer or a nat a value outside its declared domain; `certain` tells a value found by evaluation from one that Z3
    could not rule out (see _value_sets)."""
    return _value_sets(ctx, prog)[1]


def domain_text(ctx, x):
    """The declared domain of x as a range: 0..1 for a bit, lo..hi for a bounded integer, 0.. for a nat."""
    d = ctx.domain(x)
    if d == 'bit':
        return '0..1'
    if d == 'nat':
        return '0..'
    if isinstance(d, (tuple, list)):
        return f'{d[0]}..{d[1]}'
    return str(d)


def check_domains(ctx, prog):
    """The variables that may leave their declared domain, as messages (empty if none). Values only enter through
    assignments and measurements, and the value analysis records each one that may fall outside (_value_sets):
    - found by evaluation: one message per variable, 'x can be 2, outside its declared range 0..1';
    - found by Z3 for an expression with a variable whose value the analysis does not know: one message per statement,
      'cannot show that x stays in its declared range 0..1 at line 3 (for example x := n + 2 gives 2 when n = 0)'. The
      analysis over-approximates the reachable states there, so it does not claim that the value occurs.
    Generator.generate stops with a RangeError when this list is not empty: every check assumes the declared domains."""
    return _domain_messages(ctx, domain_violations(ctx, prog))


def _domain_messages(ctx, violations):
    """The messages of check_domains for these violations of _value_sets."""
    seen, unsure = {}, {}
    for v in violations:
        x, val, s = v
        if v.certain:
            seen.setdefault(x, set()).add(val)
        else:
            unsure.setdefault(x, []).append(v)
    bad = []
    for x in sorted(set(seen) | set(unsure)):
        rng = domain_text(ctx, x)
        if x in seen:
            bad.append(f'{x} can be {" or ".join(map(str, sorted(seen[x])))}, outside its declared range {rng}')
        for v in unsure.get(x, ()):
            _, val, s = v
            when = ', '.join(f'{y} = {w}' for y, w in v.when)
            bad.append(f'cannot show that {x} stays in its declared range {rng} at line {s.line} '
                       f'(for example {pshow(s, False)} gives {val}{" when " + when if when else ""})')
    return bad


def ast_json(gen, s, nodes, counter=None, may=None):
    """The program as a tree the viewer can lay out and run. node = the derivation node proving it."""
    counter = counter if counter is not None else itertools.count(1)
    may = may if may is not None else {}
    out = {'sid': f's{next(counter)}', 'line': s.line, 'node': gen.proved.get(id(s)), 'text': pshow(s, True, gen.disp)}
    if isinstance(s, Assert):
        a = gen.annotations.get(s.name)
        out.update(kind='assert', name=s.name, assertion=html_pair(gen, a) if a else None, node=None)
    elif isinstance(s, Skip):
        out.update(kind='skip')
    elif isinstance(s, Assign):
        out.update(kind='assign', x=s.x, e=cjson(s.e))
    elif isinstance(s, Init):
        out.update(kind='init', qs=[ref_show(s.q, False)])
    elif isinstance(s, Unitary):
        out.update(kind='unitary', gate=s.gate, qs=[ref_show(q, False) for q in s.qs])
        if s.params:
            out.update(params=[cjson(t) for t in s.params], glabel=f'{s.gate}({", ".join(show(t, False) for t in s.params)})')
    elif isinstance(s, Measure):
        out.update(kind='measure', x=s.x, meas=s.meas, qs=[ref_show(q, False) for q in s.qs])
        n = nodes.get(out['node'])
        if n is not None:
            phi, a = n['post']
            out['outcomes'] = [{'m': i, 'assertion': html_pair(gen, (conj(Bin('=', Var(s.x), Num(i)), csubst(phi, s.x, Num(i))),
                                                                     qsubst(a, s.x, Num(i))))}
                               for i in range(len(gen.ctx.meas[s.meas]))]
    elif isinstance(s, Seq):
        out.update(kind='seq', items=[ast_json(gen, t, nodes, counter, may) for t in s.items])
    elif isinstance(s, If):
        out.update(kind='if', cond=cjson(s.b), condText=show(s.b, True), end=s.end_line,
                   s1=ast_json(gen, s.s1, nodes, counter, may), s0=ast_json(gen, s.s0, nodes, counter, may))
    elif isinstance(s, While):
        out.update(kind='while', cond=cjson(s.b), condText=show(s.b, True), end=s.end_line,
                   body=ast_json(gen, s.body, nodes, counter, may))
    if isinstance(s, (Unitary, Measure, Init)) and id(s) in may:
        # qubits named by classical expressions: the viewer draws the range and resolves them in a run
        out.update(dyn=True, may=may[id(s)],
                   refs=[{'arr': q.arr, 'idx': cjson(q.idx)} if isinstance(q, QRef) else {'q': q} for q in stmt_qubits(s)])
    return out


def index_nodes(node, acc=None):
    acc = acc if acc is not None else {}
    acc[node['id']] = node
    for k in node['kids']:
        index_nodes(k, acc)
    return acc


# The note of a Γ column in a numeric context: sessions.Typer chooses the rule of a gate on samples of its matrix there.
SAMPLED_SESSIONS = ('Γ column: the rule for each gate is chosen on random samples of its matrix, so the loci and types '
                    'are tested, not proved.')


def payload(gen, root, prog, source, title, extra=None):
    """Everything the viewer needs: the derivation, the program, its source lines and the definitions. matrixNotes
    lists what the marks assume and the generator did not prove: the matrix notes, and in a numeric context the note
    that the Γ column (extra['types']) rests on samples."""
    check_view_lines(prog)
    nodes = index_nodes(root)
    data = {
        'title': title,
        'source': source.split('\n'),
        'qubits': gen.ctx.qubits,
        'cvars': gen.ctx.cvars,
        'outcomes': {m: len(ks) for m, ks in gen.ctx.meas.items()},
        'defs': gen.disp.defs,
        'program': ast_json(gen, prog, nodes, may=may_touch(gen.ctx, prog)),
        'tree': to_json(gen, root),
        'counts': summarize(root),
        'matrixNotes': gen.ctx.matrix_notes(),  # predicates, gates and measurements whose legality rests on numeric evidence
    }
    data.update(extra or {})
    if data.get('types') and gen.ctx.sampler is not None:
        data['matrixNotes'] = data['matrixNotes'] + [SAMPLED_SESSIONS]
    return data


MARK = {'rule': ' ', 'checked': '✓', 'tested': '≈', 'fails': '✗', 'hole': '?'}


def print_tree(gen, node, depth=0):
    pad = '  ' * depth
    if node.get('entail'):
        text = f'{text_pair(gen, node["lhs"])} ⊨ {text_pair(gen, node["rhs"])}'
    else:
        text = f'{{{text_pair(gen, node["pre"])}}} {pshow(node["stmt"], False, gen.disp)} {{{text_pair(gen, node["post"])}}}'
    print(f'{pad}{MARK[node["status"]]} [{node["rule"]}] {text}')
    if node['status'] in ('checked', 'tested', 'fails', 'hole') and node.get('note'):
        print(f'{pad}    ↳ {node["note"]}')
    for k in node['kids']:
        print_tree(gen, k, depth + 1)


def export_js(path, key, payload):
    """Register the example as window.QHL_EXAMPLES[key]; the viewer lists every registered example."""
    with open(path, 'w', encoding='utf-8') as f:
        f.write(f'(window.QHL_EXAMPLES = window.QHL_EXAMPLES || {{}})[{json.dumps(key)}] = ')
        json.dump(payload, f, ensure_ascii=False, indent=1)
        f.write(';\n')
