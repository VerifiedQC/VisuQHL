"""Locus types for the viewer's Γ column: which qubits may be entangled, derived by typing rules.

The type system is after Qafny (Li, Zhu, Cleaveland, Nicolellis, Lee, Chang and Wu, "Qafny: A Quantum-Program Verifier",
ECOOP 2024). The qubits are split into loci, groups of qubits that may be entangled; a type environment says that the
state is a tensor product across its loci. Identifiers in the code keep the word "session" for a locus (session_types,
Lattice.session, sessions.py). Each locus has a type:

    Nor(b)  the computational basis state |b⟩, up to a phase
    Had(r)  the qubit (|0⟩ + e^{2πi·r}|1⟩)/√2
    EN      any state of the qubits of the locus

The indices b and r are expressions in the input bits, the classical bits the specification names. b is 0 or 1
for every value of them, and r is a phase in turns, taken mod 1. The index of Nor or Had may be unknown, written
Nor or Had. The indices are this tool's own: Qafny's types carry none. Its Had values carry their phases α(r_j), and only the
upgraded dependent type system of its technical report (arXiv 2211.06411, App. F) records the basis bits of a Nor value in the
type. Subtyping: Nor(b) ⊑ Nor ⊑ EN and Had(r) ⊑ Had ⊑ EN (Nor ⊑ EN and Had ⊑ EN are Qafny's). Nor and Had states are products,
so their loci are single qubits (Qafny allows this split; here it is always made); only an EN locus holds several qubits.

The judgment is Γ ⊢ S ⊣ Γ′. The rules read the program text and properties of the gate and measurement matrices,
computed from the matrices for the values the parameters take:
- q is a control of U: U is block-diagonal on q, U = |0⟩⟨0| ⊗ U₀ + |1⟩⟨1| ⊗ U₁;
- U maps basis states to basis states: one nonzero entry per column;
- U permutes qubits (SWAP);
- U is Hadamard-like: one qubit, every entry of modulus 1/√2.
On one qubit, such a gate changes the index by rules that follow from its entries:
- a diagonal gate adds its relative phase to Had(r);
- an anti-diagonal gate flips the bit of Nor(b);
- a Hadamard-like gate sends Nor(b) to Had(r) with r a combination of b;
- a Hadamard-like gate sends Had(r) back to Nor(b′) when r + arg(V₀₁/V₀₀)/(2π) ≡ b′/2 mod 1.
A Nor(b) control selects the block U_b, so the index the other qubit gets is the one for U₀ or the one for U₁,
written (1 − b)·i₀ + b·i₁. No quantum state is computed here.

Classical values (loop counters, subscripts q[e], gate parameters) are evaluated as in qhlgen.reach(), and a type
environment is kept for each classical state. A loop whose counter is known is therefore typed pass by pass (Qafny's T-Loop
has a premise for each j too, over one environment with the loop variable free). Any other loop is typed by a least fixpoint over the lattice:
- types join by Nor(b) ⊔ Nor(b′) = Nor when b ≠ b′ (likewise Had), and Nor ⊔ Had = EN;
- partitions join by merging the loci that overlap.

RULES holds the rule texts the viewer shows, each with where it comes from (Qafny's, adapted from Qafny, or ours). When a
simulation is given, check() compares: the rules may give a coarser split than the computed states (conservative,
reported), never a finer one, and every known index must match the computed state (an error otherwise). Display
only: nothing here enters the derivation.
"""
from __future__ import annotations

import itertools
import numbers
import random
import re

import sympy as sp

from qhlgen import check_view_lines, Assert, Assign, If, Init, Measure, QRef, Seq, Skip, Unitary, While, ceval, cfree, qeval_np, ref_name

NOR, HAD, EN = 'Nor', 'Had', 'EN'
ENT = (EN, None)

# name -> (source, statement of the rule); shown when a rule name is clicked in the viewer
RULES = {
    'G-Ctrl': ('ours', 'While the gate acts on two or more qubits: a qubit of type Nor(b) on which it is block-diagonal '
                       '(a control: the gate is |0⟩⟨0| ⊗ U<sub>0</sub> + |1⟩⟨1| ⊗ U<sub>1</sub> on it) stays Nor(b) and '
                       'joins no locus. On a basis state the gate only applies U<sub>b</sub> to the other qubits, which '
                       'are typed next: with U<sub>0</sub> where b = 0 and with U<sub>1</sub> where b = 1. Qafny\'s '
                       'T-If, its rule for a quantum conditional, has guard and body in one EN locus here.'),
    'G-One': ('ours; for H on Nor(b), Had(b/2) is the state that Qafny\'s proof rule for H on a Nor value gives in its technical report',
              'One qubit is left, so no locus changes; its type follows from the gate\'s entries. A gate with one '
              'nonzero entry per column keeps Nor and Had: a diagonal one adds its relative phase to Had(r), an '
              'anti-diagonal one flips the bit of Nor(b). A Hadamard-like gate (every entry of modulus 1/√2) turns '
              'Nor(b) into Had, and turns Had(r) back into Nor(b′) when the phase r, plus the relative phase of the '
              'gate\'s first row, is 0 or ½ (for H: r ≡ b′/2). '
              'Any other gate makes the qubit EN. A qubit inside an EN locus leaves the locus as it is.'),
    'G-Perm': ('ours', 'The gate only permutes qubits (SWAP): loci and types move with the qubits.'),
    'G-Basis': ('ours; in Qafny an oracle maps basis-kets to basis-kets, and its T-OP asks for an EN locus',
                'The qubits left are all Nor and the gate maps basis states to basis states (one nonzero entry per '
                'column): they stay Nor, with the bits the gate computes.'),
    'G-Merge': ('ours; Qafny merges loci with T-Par and the join line of its environment order ⪯',
                'Otherwise the loci of the qubits left merge into one EN locus.'),
    'T-Meas': ('adapted from Qafny T-Mea',
               'm := M[q] with every outcome a computational basis state: q leaves its locus and is Nor; the rest '
               'of the locus stays EN. When the measured qubits come from several loci, what is left of these '
               'loci merges into one EN locus. In Qafny the measured qubits leave the environment; here q '
               'stays, in a basis state. Any other measurement merges the loci of the measured qubits.'),
    'T-Init': ('ours; Qafny\'s core language has no reset statement',
               'q := |0⟩: q leaves its locus and is Nor(0); the rest of the locus stays EN.'),
    'T-Assign': ('ours; Qafny substitutes classical values while type checking (T-ExpC)',
                 'x := e changes no locus. A variable with an explicit finite interval is tracked.'),
    'T-Skip': ('Qafny\'s rule for skip; the assert case is ours', 'skip and assertions change nothing.'),
    'T-Seq': ('Qafny T-Seq', 'S₁; S₂: the loci after S₁ are the loci before S₂.'),
    'T-If': ('ours', 'Classical if (not Qafny\'s T-If, which types a quantum conditional): each branch is typed in the '
                     'classical states that take it, and where both run, the results are joined.'),
    'T-While': ('ours', 'A loop whose counter is known is typed pass by pass, one pass for each value of the counter '
                        '(Qafny\'s T-Loop, for for-loops, also has a premise for each j, over one environment with the '
                        'loop variable free). Any other loop is typed by the least fixpoint over the lattice (joins).'),
    'Join': ('ours', 'Join of two type environments: equal types stay; Nor(b) and Nor(b′) with b ≠ b′ give Nor, '
                     'likewise Had; Nor and Had give EN. Two partitions join by merging the loci that overlap.'),
}

TYPE_DEFS = {
    NOR: 'Nor(b): the computational basis state |b⟩. The name Nor is Qafny\'s; the index b is ours, an expression in the '
         'input bits, 0 or 1 for every value of them; ⊕ is exclusive or. Nor without an argument: a basis state whose bit is not known.',
    HAD: 'Had(r): the qubit (|0⟩ + e<sup>2πi·r</sup>|1⟩)/√2. The name Had is Qafny\'s; the index r is ours (in Qafny the phase '
         'belongs to the Had value, not to the type). r is a phase in turns, mod 1, written as a binary fraction 0.x₀x₁… = '
         'x₀/2 + x₁/4 + … when it is one. Had without an argument: an equal superposition whose phase is not known.',
    EN: 'EN: any state of the qubits of the locus, which may be entangled. The name EN is Qafny\'s. Nor(b) ⊑ Nor ⊑ EN '
        'and Had(r) ⊑ Had ⊑ EN: Nor ⊑ EN and Had ⊑ EN are Qafny\'s, and the steps Nor(b) ⊑ Nor and Had(r) ⊑ Had are ours.',
}


def defs():
    """Definitions for the viewer: the three types, the rules, loci and the conservative mark."""
    out = {f'type-{t}': d for t, d in TYPE_DEFS.items()}
    for name, (src, text) in RULES.items():
        out[f'rule-{name}'] = f'({name}, {src}) {text}'
    out['session'] = ('A locus is a group of qubits that may be entangled; a type environment Γ says that the state '
                      'is a tensor product across its loci (Qafny\'s locus, ECOOP 2024). Loci here are derived by the '
                      'typing rules, not computed from states.')
    out['conservative'] = ('The rules keep these qubits in one locus, but on this line the computed state factors '
                           'between them: the rules over-approximate here. They never split finer than the computed '
                           'state; generation stops with an error if they do.')
    return out


# ------------------------------------------------------------------ gate properties, from the matrices

def _is0(x):
    if isinstance(x, sp.Basic):
        if x == 0:
            return True
        if not x.free_symbols:
            return abs(complex(sp.N(x, 30))) < 1e-20 and sp.simplify(x) == 0  # numeric filter, then a proof
        return sp.simplify(x) == 0  # a zero simplify cannot show counts as nonzero: the rules get coarser
    return abs(complex(x)) < 1e-9


def _abs2_is_half(x):
    if isinstance(x, sp.Basic):
        return _is0(sp.expand(x * sp.conjugate(x)) - sp.Rational(1, 2))
    return abs(abs(complex(x)) ** 2 - 0.5) < 1e-9


def _bit(i, p, k):
    return (i >> (k - 1 - p)) & 1


def _sub(m, idx):
    if isinstance(m, sp.MatrixBase):
        return m.extract(idx, idx)
    import numpy as np
    return m[np.ix_(idx, idx)]


def _k(m):
    return m.shape[0].bit_length() - 1


def is_control(m, p):
    """m is block-diagonal on position p: no entry connects a basis state with p = 0 to one with p = 1."""
    k, d = _k(m), m.shape[0]
    return all(_is0(m[r, c]) for r in range(d) for c in range(d) if _bit(r, p, k) != _bit(c, p, k))


def block(m, p, b):
    """The block of m with position p fixed to b, acting on the other positions (in order)."""
    k = _k(m)
    return _sub(m, [i for i in range(m.shape[0]) if _bit(i, p, k) == b])


def basis_map(m):
    """One nonzero entry per column: basis states go to basis states (up to a phase)."""
    d = m.shape[0]
    return all(sum(not _is0(m[r, c]) for r in range(d)) == 1 for c in range(d))


def hadamard_like(m):
    return m.shape[0] == 2 and all(_abs2_is_half(m[r, c]) for r in range(2) for c in range(2))


def qubit_permutation(m):
    """pi with m|b⟩ = |b′⟩, b′[j] = b[pi[j]], if m only permutes qubits; else None."""
    k, d = _k(m), m.shape[0]
    image = {}
    for c in range(d):
        rows = [r for r in range(d) if not _is0(m[r, c])]
        if len(rows) != 1 or not _is0(m[rows[0], c] - 1):
            return None
        image[c] = rows[0]
    pi = [None] * k
    for i in range(k):
        out = image[1 << (k - 1 - i)]
        ones = [j for j in range(k) if _bit(out, j, k)]
        if len(ones) != 1:
            return None
        pi[ones[0]] = i
    for c in range(d):
        want = sum(_bit(c, pi[j], k) << (k - 1 - j) for j in range(k))
        if image[c] != want:
            return None
    return pi


def rank1_basis(m):
    """m = |b⟩⟨v| for a computational basis state |b⟩ (or m = 0): its nonzero entries lie in one row."""
    d = m.shape[0]
    return sum(any(not _is0(m[r, c]) for c in range(d)) for r in range(d)) <= 1


def _turns(z):
    """arg(z)/2π for an exact nonzero number z; None when z is symbolic or not exact."""
    if not isinstance(z, sp.Basic):
        return None
    z = sp.simplify(z)
    if z.free_symbols or z == 0:
        return None
    t = sp.simplify(sp.arg(z) / (2 * sp.pi))
    return t if t.is_number else None


# ------------------------------------------------------------------ indices: expressions in the input bits

def _subscript(name):
    m = re.fullmatch(r'([A-Za-z]+)(\d+)', name)
    return m.group(1) + ''.join('₀₁₂₃₄₅₆₇₈₉'[int(d)] for d in m.group(2)) if m else name


class Ix:
    """Indices of Nor and Had: multilinear expressions in the input bits (b² = b). A Nor index is 0 or 1 for every
    value of the bits, with integer coefficients; a Had index is a phase in turns, its rational coefficients taken
    mod 1. Both forms are canonical: two indices denote the same function exactly when they are equal."""

    def __init__(self, bits):
        self.bits = tuple(sorted(set(bits), key=lambda s: s.name))

    def ml(self, e):
        e = sp.expand(sp.sympify(e))
        if self.bits:
            e = e.replace(lambda x: x.is_Pow and x.base in self.bits and x.exp.is_Integer and x.exp > 0,
                          lambda x: x.base)
            e = sp.expand(e)
        return e

    def vars(self, e):
        return [b for b in self.bits if sp.sympify(e).has(b)]

    def terms(self, e):
        """{tuple of bits: coefficient} of the multilinear form of e."""
        e = self.ml(e)
        vs = self.vars(e)
        if not vs:
            return {(): e}
        out = {}
        for mon, c in sp.Poly(e, *vs).terms():
            key = tuple(b for b, k in zip(vs, mon) if k)
            out[key] = out.get(key, 0) + c
        return out

    def bit(self, e):
        return self.ml(e)

    def phase(self, e):
        out = sp.Integer(0)
        for mon, c in self.terms(e).items():
            if c.is_Rational:
                c = c - sp.floor(c)
            out += c * sp.Mul(*mon)
        return sp.expand(out)

    def table(self, e, vs):
        return {a: sp.sympify(e).subs(dict(zip(vs, a))) for a in itertools.product((0, 1), repeat=len(vs))}

    def from_table(self, vs, vals):
        out = sp.Integer(0)
        for a, v in vals.items():
            term = sp.sympify(v)
            for x, ai in zip(vs, a):
                term *= x if ai else 1 - x
            out += term
        return self.ml(out)

    def half_bit(self, r):
        """b with r ≡ b/2 (mod 1) and b 0 or 1 for every value of the bits; None if there is none."""
        s = self.ml(2 * r)
        if any(not (c.is_Rational and c.q == 1) for c in self.terms(s).values()):
            return None
        vs = self.vars(s)
        return self.from_table(vs, {a: int(v) % 2 for a, v in self.table(s, vs).items()})

    def show_bit(self, b):
        """b as exclusive or of products of bits (its algebraic normal form), e.g. f₀ ⊕ f₁."""
        vs = self.vars(b)
        vals = {a: int(v) % 2 for a, v in self.table(b, vs).items()}
        mons = []
        for S in itertools.product((0, 1), repeat=len(vs)):
            c = 0
            for a, v in vals.items():
                if all(ai <= si for ai, si in zip(a, S)):
                    c ^= v
            if c:
                mons.append(S)
        if not mons:
            return '0'
        parts = [''.join(_subscript(x.name) for x, si in zip(vs, S) if si) or '1' for S in mons]
        return ' ⊕ '.join(sorted(parts, key=lambda p: (p == '1', len(p), p)))

    def show_phase(self, r):
        """r as a binary fraction 0.d₁d₂… when its digits are 0, 1 or single bits; otherwise as a sum."""
        digits, ok = {}, True
        for mon, c in self.terms(r).items():
            if not c.is_Rational or len(mon) > 1:
                ok = False
                break
            c = c - sp.floor(c)
            if c == 0:
                continue
            k = int(c.q).bit_length() - 1
            if c.q != 2 ** k:
                ok = False
                break
            for pos in range(1, k + 1):
                if (int(c.p) >> (k - pos)) & 1:
                    if pos in digits:
                        ok = False
                        break
                    digits[pos] = _subscript(mon[0].name) if mon else '1'
            if not ok:
                break
        if ok:
            return '0.' + ''.join(digits.get(p, '0') for p in range(1, max(digits) + 1)) if digits else '0'
        txt = sp.sstr(r)
        for x in self.vars(r):
            txt = re.sub(rf'\b{x.name}\b', _subscript(x.name), txt)
        return txt.replace('*', '·')

    def show(self, t):
        name, idx = t
        if idx is None or name == EN:
            return name
        return f'{name}({self.show_bit(idx) if name == NOR else self.show_phase(idx)})'


def tjoin(a, b):
    if a == b:
        return a
    if a[0] == b[0] and a[0] in (NOR, HAD):
        return (a[0], None)
    return ENT


# ------------------------------------------------------------------ type environments
# Γ is a tuple of loci (qubits, type), qubits in program order, loci ordered by their first qubit.
# A type is (name, index). Nor and Had loci are single qubits; a locus of several qubits is EN.

class Lattice:
    def __init__(self, order):
        self.order = list(order)
        self.at = {q: i for i, q in enumerate(self.order)}

    def canon(self, sessions):
        out = []
        for qs, t in sessions:
            qs = sorted(qs, key=self.at.get)
            if not qs:
                continue
            if t[0] in (NOR, HAD) and len(qs) > 1:
                out += [((q,), (t[0], None)) for q in qs]  # Nor and Had are products: always split (Qafny allows this split)
            elif len(qs) > 1:
                out.append((tuple(qs), ENT))
            else:
                out.append((tuple(qs), t))
        return tuple(sorted(out, key=lambda s: self.at[s[0][0]]))

    def session(self, g, q):
        return next(s for s in g if q in s[0])

    def type_of(self, g, q):
        qs, t = self.session(g, q)
        return t if len(qs) == 1 else ENT

    def join(self, g1, g2):
        if g1 is None:
            return g2
        if g2 is None or g1 == g2:
            return g1
        rep = {q: q for q in self.order}

        def find(x):
            while rep[x] != x:
                x = rep[x]
            return x
        for g in (g1, g2):
            for qs, _ in g:
                for q in qs[1:]:
                    rep[find(q)] = find(qs[0])
        blocks = {}
        for q in self.order:
            blocks.setdefault(find(q), []).append(q)
        out = []
        for qs in blocks.values():
            out.append((qs, ENT) if len(qs) > 1 else (qs, tjoin(self.type_of(g1, qs[0]), self.type_of(g2, qs[0]))))
        return self.canon(out)

    def merge(self, g, qs):
        """The loci holding any of qs, merged into one EN locus."""
        hit = [s for s in g if set(s[0]) & set(qs)]
        rest = [s for s in g if s not in hit]
        return self.canon(rest + [(tuple(q for s in hit for q in s[0]), ENT)])

    def isolate(self, g, q, t):
        """q leaves its locus with type t; the rest of the locus keeps its qubits, as EN."""
        qs, old = self.session(g, q)
        rest = [s for s in g if s[0] != qs]
        left = tuple(x for x in qs if x != q)
        return self.canon(rest + [((q,), t)] + ([(left, ENT)] if left else []))

    def retype(self, g, q, t):
        return self.canon([((q,), t) if s[0] == (q,) else s for s in g])

    def relabel(self, g, mapping):
        return self.canon([(tuple(mapping.get(q, q) for q in qs), t) for qs, t in g])


# ------------------------------------------------------------------ the typing rules

class Typer:
    def __init__(self, ctx, pre, samples=3, seed=5):
        if isinstance(samples, bool) or not isinstance(samples, numbers.Integral) or samples <= 0:
            raise ValueError('samples must be a positive integer')
        samples = int(samples)
        self.ctx = ctx
        ctx.clear_operator_cache()
        self.lat = Lattice(ctx.qubits)
        bits = set()
        for _qs, (_name, idx) in pre:
            for s in (sp.sympify(idx).free_symbols if idx is not None else ()):
                if ctx.cvars.get(s.name) != 'bit':
                    raise ValueError(f'an input index may only use input bits (declared "bit"), not {s}')
                bits.add(s)
        self.ix = Ix(bits)
        self.exact = ctx.sampler is None  # indices are tracked with exact matrices only
        self.pre = self.lat.canon([(qs, self._canon_type(t)) for qs, t in pre])
        self.bounded = [v for v, d in ctx.cvars.items() if isinstance(d, (tuple, list))]
        self.at = {}  # row key -> {classical state: Γ after it}, in the order the states first reach it
        self.passes = {}  # row key -> {classical state: the pass in which it first reached the row}, as in self._pass
        self._pass = ()  # the current pass: the worklist round of each enclosing loop, outermost first
        self.how = {}  # line -> {classical state: (rules, why, merged qubits, split qubits)}
        self.qlines = set()  # lines of gates, measurements and resets: the only lines that change Γ or the state
        self.samples = samples
        self.seed = seed
        self._mats = {}
        self._gates = {}  # (Γ, gate, parameter values, qubits) -> result of _gate

    def _canon_type(self, t):
        name, idx = t
        if idx is None or name == EN or not self.exact:
            return (name, None)
        return (name, self.ix.bit(idx) if name == NOR else self.ix.phase(idx))

    def show(self, t):
        return self.ix.show(t)

    # classical part, as qhlgen.reach()
    @staticmethod
    def _key(env):
        return tuple(sorted(env.items()))

    def _split(self, b, st):
        t, f = {}, {}
        for e, g in st.items():
            try:
                (t if ceval(b, dict(e)) else f)[e] = g
            except KeyError:
                t[e] = g
                f[e] = g
        return t, f

    def _join_st(self, *sts):
        out = {}
        for st in sts:
            for e, g in st.items():
                out[e] = self.lat.join(out.get(e), g)
        return out

    def _record(self, key, st):
        rec = self.at.setdefault(key, {})
        first = self.passes.setdefault(key, {})
        for e, g in st.items():
            rec[e] = self.lat.join(rec.get(e), g)
            first.setdefault(e, self._pass)

    def _note(self, line, e, how):
        # Several predecessors can give the same output key, e.g. m := M[q[m]].
        # Keep an explanation only if it holds for all the contributions to this Γ.
        notes = self.how.setdefault(line, {})
        if e in notes and notes[e] != how:
            how = (['Join'], ['different transitions reach this row, so their types are joined'], None, None)
        notes[e] = how

    def _values(self, exprs, env):
        """Every tuple of values the expressions can take in env; None if a variable has no finite range."""
        free = set()
        for t in exprs:
            try:
                ceval(t, env)
            except KeyError:
                free |= {x for x in cfree(t) if x not in env}
        if not free:
            return [tuple(ceval(t, env) for t in exprs)]
        ranges = []
        for x in sorted(free):
            vals = self.ctx.values(x)
            if vals is None:
                return None
            ranges.append([(x, v) for v in vals])
        return sorted({tuple(ceval(t, {**env, **dict(c)}) for t in exprs) for c in itertools.product(*ranges)})

    def _qubits(self, qs, env):
        """Every tuple of qubits that qs can denote in env (q[e] with e known is one qubit)."""
        opts = []
        for q in qs:
            try:
                opts.append([ref_name(q, env)])
            except KeyError:
                opts.append([x for x in self.ctx.qubits if isinstance(q, QRef) and x.startswith(q.arr + '[')])
        return list(itertools.product(*opts))

    def _matrices(self, name, vals):
        """The gate's matrix for these parameter values: exact SymPy, or NumPy samples in a numeric context."""
        key = (name, tuple(vals))
        if key not in self._mats:
            g = self.ctx.gates[name]
            if self.ctx.sampler is None:
                self._mats[key] = [sp.Matrix(self.ctx.gate_matrix(name, list(vals)))]
            else:
                import numpy as np
                rng = random.Random(self.seed)
                out = []
                for _ in range(self.samples):
                    S = self.ctx.sampler(rng)
                    out.append(np.asarray(g(S, *vals) if callable(g) else g, dtype=complex))
                self._mats[key] = out
        return self._mats[key]

    # ---- one qubit: the index rules of G-One
    def _one(self, V, t):
        """The type of a single qubit of type t after the one-qubit gate V."""
        name, idx = t
        ix = self.ix
        known = idx is not None and isinstance(V, sp.MatrixBase)
        if basis_map(V):
            if name == NOR:
                if not known:
                    return (NOR, None)
                return (NOR, idx if _is0(V[1, 0]) else ix.bit(1 - idx))  # diagonal keeps b, anti-diagonal flips it
            if name == HAD:
                if not known:
                    return (HAD, None)
                if _is0(V[1, 0]):
                    d = _turns(V[1, 1] / V[0, 0])
                    return (HAD, None if d is None else ix.phase(idx + d))
                d = _turns(V[1, 0] / V[0, 1])
                return (HAD, None if d is None else ix.phase(d - idx))
            return ENT
        if hadamard_like(V):
            if name == NOR:
                if not known:
                    return (HAD, None)
                f0, f1 = _turns(V[1, 0] / V[0, 0]), _turns(V[1, 1] / V[0, 1])  # V|0⟩ and V|1⟩ as phases
                return (HAD, None if f0 is None or f1 is None else ix.phase((1 - idx) * f0 + idx * f1))
            if name == HAD and known:
                # V = D·H·diag(1, w) with w = V01/V00, so V·Had(r) = D·H·Had(r + δ), δ = arg(w)/2π
                d = _turns(V[0, 1] / V[0, 0])
                b = None if d is None else ix.half_bit(idx + d)
                if b is not None:
                    return (NOR, b)
            return ENT
        return ENT

    def _combine(self, outs):
        """The type of one qubit over the branches of the dropped controls: with known conditions, the index is
        Σ condition·index (for Nor(b) controls, (1 − b)·i₀ + b·i₁); otherwise the join."""
        names = {t[0] for _c, t in outs}
        if len(names) > 1 or EN in names:
            out = outs[0][1]
            for _c, t in outs[1:]:
                out = tjoin(out, t)
            return out
        name = names.pop()
        if all(c is not None and t[1] is not None for c, t in outs):
            e = sum((c * t[1] for c, t in outs), sp.Integer(0))
            return (name, self.ix.bit(e) if name == NOR else self.ix.phase(e))
        idxs = {t[1] for _c, t in outs}
        return (name, idxs.pop() if len(idxs) == 1 else None)

    def _why_one(self, q, t, t2):
        a, b = self.show(t), self.show(t2)
        if t2 == t:
            return f'{q} stays {b}'
        if t2[0] == EN:
            return f'{q} becomes EN: the rules cannot tell its state after this gate from {a}'
        if t[0] == NOR and t2[0] == HAD:
            return f'{q} goes from {a} to {b}: a Hadamard-like gate on a basis state'
        if t[0] == HAD and t2[0] == NOR:
            return f'{q} goes from {a} to {b}: the input phase plus the relative phase of the first row is 0 or ½ modulo one turn'
        return f'{q} goes from {a} to {b}: the gate maps basis states to basis states'

    def _basis_outputs(self, m, ins):
        """The output bits of a basis-state map m on Nor inputs with bits ins (all known), or None."""
        if not isinstance(m, sp.MatrixBase) or any(i is None for i in ins):
            return None
        k = len(ins)
        outs = [dict() for _ in range(k)]
        for a in itertools.product((0, 1), repeat=k):
            col = int(''.join(map(str, a)), 2)
            row = next(r for r in range(m.shape[0]) if not _is0(m[r, col]))
            for j in range(k):
                outs[j][a] = _bit(row, j, k)
        res = []
        for j in range(k):
            e = sp.Integer(0)
            for a, v in outs[j].items():
                term = sp.Integer(v)
                for x, ai in zip(ins, a):
                    term *= x if ai else 1 - x
                e += term
            res.append(self.ix.bit(e))
        return res

    # one gate on fixed qubits: G-Ctrl, then G-One / G-Perm / G-Basis / G-Merge
    def _gate(self, g, fam, qs):
        lat, ix = self.lat, self.ix
        exact = self.exact and len(fam) == 1
        branches = [(sp.Integer(1) if exact else None, m) for m in fam]  # (condition on the bits, block)
        rules, why = [], []
        pos = list(range(len(qs)))
        dropped = True
        while dropped and len(pos) > 1:
            dropped = False
            for i, p in enumerate(pos):
                q = qs[p]
                t = lat.type_of(g, q)
                if t[0] == NOR and all(is_control(m, i) for _c, m in branches):
                    b = t[1]
                    nb = []
                    for cond, m in branches:
                        for v in (0, 1):
                            c = None if cond is None or b is None else ix.bit(cond * (b if v else 1 - b))
                            if c is not None and c == 0:
                                continue  # a branch the control's bit rules out
                            nb.append((c, block(m, i, v)))
                    branches = nb
                    pos = pos[:i] + pos[i + 1:]
                    rules.append('G-Ctrl')
                    why.append(f'{q} is {self.show(t)} and a control of the gate, so it stays {self.show(t)}')
                    dropped = True
                    break
        rest = [qs[p] for p in pos]
        if not rest:
            return g, rules, why, None
        if len(rest) == 1:
            q = rest[0]
            sq, t = lat.session(g, q)
            rules.append('G-One')
            if len(sq) > 1:
                why.append(f'a one-qubit gate on {q} leaves its EN locus as it is')
                return g, rules, why, None
            t2 = self._combine([(c, self._one(m, t)) for c, m in branches])
            why.append(self._why_one(q, t, t2))
            return lat.retype(g, q, t2), rules, why, None
        perms = [qubit_permutation(m) for _c, m in branches]
        if all(p is not None for p in perms):
            out = None
            for pi in perms:
                out = lat.join(out, lat.relabel(g, {rest[pi[j]]: rest[j] for j in range(len(rest))}))
            rules.append('G-Perm')
            why.append(f'the gate permutes {", ".join(rest)}: loci and types move with them')
            return out, rules, why, None
        if all(lat.type_of(g, q)[0] == NOR for q in rest) and all(basis_map(m) for _c, m in branches):
            ins = [lat.type_of(g, q)[1] for q in rest]
            per = [[] for _ in rest]
            for c, m in branches:
                res = self._basis_outputs(m, ins)
                for j in range(len(rest)):
                    per[j].append((c, (NOR, None if res is None else res[j])))
            out = g
            for j, q in enumerate(rest):
                out = lat.retype(out, q, self._combine(per[j]))
            rules.append('G-Basis')
            why.append(f'{", ".join(rest)} are Nor and the gate maps basis states to basis states: they stay Nor, now '
                       + ', '.join(f'{q}: {self.show(lat.type_of(out, q))}' for q in rest))
            return out, rules, why, None
        before = {lat.session(g, q)[0] for q in rest}
        out = lat.merge(g, rest)
        rules.append('G-Merge')
        why.append(f'no case above applies to {", ".join(rest)}, so their loci merge into one EN locus')
        merged = lat.session(out, rest[0])[0] if len(before) > 1 else None
        return out, rules, why, merged

    def _apply(self, s, e, g):
        """Γ after the quantum statement s in classical state e, with its rules."""
        env = dict(e)
        lat = self.lat
        if isinstance(s, Init):  # q[e]: the qubit the subscript names in this classical state, as for a gate
            outs = []
            for (q,) in self._qubits((s.q,), env):
                split = [q] if len(lat.session(g, q)[0]) > 1 else None
                outs.append((lat.isolate(g, q, (NOR, sp.Integer(0) if self.exact else None)),
                             (['T-Init'], [f'{q} is reset to |0⟩: it leaves its locus as Nor(0)'], None, split)))
            if len(outs) == 1:
                return outs[0]
            if not outs:
                return None, (['T-Skip'], ['no transition: the subscript names no qubit'], None, None)
            res = None
            for out, _ in outs:
                res = lat.join(res, out)
            return res, (['T-Init', 'Join'], ['the subscript can name several qubits here; each is reset to |0⟩ and '
                                              'the results are joined'], None, None)
        outs = []
        for qs in self._qubits(s.qs, env):
            if len(set(qs)) < len(qs):
                continue  # Dist fails: no transition, as in the semantics
            if isinstance(s, Unitary):
                vals = self._values(s.params, env)
                if vals is None:
                    out = lat.merge(g, qs)
                    outs.append((out, (['G-Merge'], ['the gate parameters are not known: the loci merge'],
                                       lat.session(out, qs[0])[0], None)))
                    continue
                for v in vals:
                    key = (g, s.gate, v, qs)
                    if key not in self._gates:
                        self._gates[key] = self._gate(g, self._matrices(s.gate, v), qs)
                    out, rules, why, merged = self._gates[key]
                    outs.append((out, (rules, why, merged, None)))
            else:  # Measure
                ops = self.ctx.meas[s.meas]
                fam = []
                for mi in ops:
                    fam += self._matrices_op(mi)
                if all(rank1_basis(m) for m in fam):
                    out, split, merged = g, [], None
                    for q in qs:
                        if len(lat.session(out, q)[0]) > 1:
                            split.append(q)
                        out = lat.isolate(out, q, (NOR, None))
                    why = f'{", ".join(qs)} has a computational basis output for each outcome and is typed Nor'
                    left = [x for s_qs, _ in g if set(s_qs) & set(qs) for x in s_qs if x not in qs]
                    if len({lat.session(out, x)[0] for x in left}) > 1:
                        # an outcome |b⟩⟨v| with v entangled across the loci entangles what is left of them
                        out = lat.merge(out, left)
                        merged = lat.session(out, left[0])[0]
                        why += '; what is left of their loci may now be entangled and merges into one EN locus'
                    outs.append((out, (['T-Meas'], [why], merged, split or None)))
                else:
                    out = lat.merge(g, qs)
                    outs.append((out, (['T-Meas'], ['a basis output is not established for every outcome, so the '
                                                     'loci of the measured qubits merge'], None, None)))
        if not outs:
            return None, (['T-Skip'], ['no transition: Dist fails'], None, None)
        res = None
        for out, _ in outs:
            res = lat.join(res, out)
        if len(outs) == 1:
            return res, outs[0][1]
        return res, (['Join'], ['the subscripts or parameters can take several values here; the results are joined'],
                     None, None)

    def _matrices_op(self, mi):
        if callable(mi):
            import numpy as np
            rng = random.Random(self.seed)
            return [np.asarray(mi(self.ctx.sampler(rng)), dtype=complex) for _ in range(self.samples)]
        return [mi if not isinstance(mi, sp.MatrixBase) else sp.Matrix(mi)]

    def run(self, s, st):
        if not st:
            return st
        if isinstance(s, Seq):
            for t in s.items:
                st = self.run(t, st)
            return st
        if isinstance(s, (Skip, Assert)):
            for e in st:
                self._note(s.line, e, (['T-Skip'], [], None, None))
            self._record(s.line, st)
            return st
        if isinstance(s, Assign):
            out = {}
            for e, g in st.items():
                d = dict(e)
                if s.x in self.bounded:
                    lo, hi = self.ctx.domain(s.x)
                    try:  # a value outside the range cannot occur (qhlgen.check_domains), so that state is not followed
                        vals = [v for v in [ceval(s.e, d)] if lo <= v <= hi]
                    except KeyError:
                        vals = list(range(lo, hi + 1))
                    keys = [self._key({**d, s.x: v}) for v in vals]
                else:
                    d.pop(s.x, None)
                    keys = [self._key(d)]
                for k in keys:  # rows are keyed by the classical state after the line
                    out[k] = self.lat.join(out.get(k), g)
                    self._note(s.line, k, (['T-Assign'], [], None, None))
            self._record(s.line, out)
            return out
        if isinstance(s, (Unitary, Init, Measure)):
            self.qlines.add(s.line)
            out = {}
            for e, g in st.items():
                res, how = self._apply(s, e, g)
                if res is None:
                    continue
                keys = [e]
                if isinstance(s, Measure) and s.x in self.bounded:  # the outcome is stored in a tracked variable
                    keys = [self._key({**dict(e), s.x: i}) for i in range(len(self.ctx.meas[s.meas]))]
                for k in keys:
                    out[k] = self.lat.join(out.get(k), res)
                    self._note(s.line, k, how)
            self._record(s.line, out)
            return out
        if isinstance(s, If):
            for e in st:
                self._note(s.line, e, (['T-If'], [], None, None))
            self._record(s.line, st)
            t, f = self._split(s.b, st)
            out = self._join_st(self.run(s.s1, t), self.run(s.s0, f))
            self._record(s.end_line, out)
            return out
        if isinstance(s, While):
            head, todo = {}, dict(st)
            outer, rounds = self._pass, 0
            while todo:  # worklist: the body runs again only for classical states whose Γ grew
                grown = {}
                for e, g in todo.items():
                    new = self.lat.join(head.get(e), g)
                    if new != head.get(e):
                        head[e] = grown[e] = new
                if not grown:
                    break
                t, _ = self._split(s.b, grown)
                for e in t:
                    self._note(s.line, e, (['T-While'], [], None, None))
                self._pass = outer + (rounds,)  # the header and its body share a round
                self._record(s.line, t)
                todo = self.run(s.body, t)
                self._pass, rounds = outer, rounds + 1
            _, f = self._split(s.b, head)
            self._record(s.end_line, f)
            return f
        raise TypeError(s)

    def gamma_json(self, g):
        """[qubits, type, index as text] per locus, for the viewer."""
        out = []
        for qs, (name, idx) in g:
            shown = None
            if idx is not None and name != EN:
                shown = self.ix.show_bit(idx) if name == NOR else self.ix.show_phase(idx)
            out.append([list(qs), name, shown])
        return out


# ------------------------------------------------------------------ declaring the input, checking, payload

def declare(ctx, *groups):
    """The input's loci and types, as the specification states them (in Qafny they are the type environment σ
    of the triple, e.g. {x[0, n) : Nor}). Every qubit is listed exactly once:
    ('Nor', q1, q2, ...) and ('Had', ...) make each listed qubit its own locus, with its bit or phase unknown;
    ('Nor', {q1: b1, ...}) gives each qubit's bit, an expression in the input bits (SymPy, 0 or 1);
    ('Had', {q1: r1, ...}) gives each qubit's phase in turns, so that the qubit is (|0⟩ + e^{2πi·r}|1⟩)/√2;
    ('EN', q1, q2, ...) makes one EN locus of the listed qubits."""
    out, seen = [], []
    for t, *rest in groups:
        if t not in (NOR, HAD, EN):
            raise ValueError(f'unknown type {t}')
        if t == EN:
            out.append((tuple(rest), ENT))
            seen += rest
        elif len(rest) == 1 and isinstance(rest[0], dict):
            for q, e in rest[0].items():
                out.append(((q,), (t, sp.sympify(e))))
                seen.append(q)
        else:
            out += [((q,), (t, None)) for q in rest]
            seen += rest
    if sorted(seen) != sorted(ctx.qubits):
        raise ValueError(f'the input types must list every qubit once: {seen} vs {ctx.qubits}')
    return out


def _blocks_inside(groups, g):
    """Each group lies inside one locus of g."""
    return all(any(set(gr) <= set(qs) for qs, _ in g) for gr in groups)


def _cut_np(v, pos, n):
    import numpy as np
    rest = [i for i in range(n) if i not in pos]
    t = np.asarray(v, dtype=complex).reshape([2] * n).transpose(list(pos) + rest).reshape(2 ** len(pos), -1)
    s = np.linalg.svd(t, compute_uv=False)
    return s[1] <= 1e-7 * s[0] if len(s) > 1 else True


def _factor_np(v, q, order):
    import numpy as np
    n = len(order)
    p = order.index(q)
    t = np.asarray(v, dtype=complex).reshape([2] * n).transpose([p] + [i for i in range(n) if i != p]).reshape(2, -1)
    j = int(np.argmax(np.abs(t[0]) + np.abs(t[1])))
    return t[0, j], t[1, j]


def _matches(t, a, b, sub):
    """Is the single-qubit factor (a, b) the state the type t says, with the input bits as in sub?"""
    import cmath
    name, idx = t
    na, nb = abs(a), abs(b)
    scale = max(na, nb)
    if name == NOR:
        if min(na, nb) > 1e-7 * scale:
            return False
        if idx is not None:
            return (nb > na) == bool(int(sp.sympify(idx).subs(sub)) % 2)
        return True
    if name == HAD:
        if abs(na - nb) > 1e-7 * scale:
            return False
        if idx is not None:
            w = cmath.exp(2j * cmath.pi * complex(sp.N(sp.sympify(idx).subs(sub))))
            return abs(b - a * w) <= 1e-7 * scale
        return True
    return True


def _check_types(typer, g, vec, sub, where):
    """Every single-qubit locus of g with type Nor or Had matches the numeric state vec."""
    order = typer.lat.order
    for qs, t in g:
        if len(qs) == 1 and t[0] in (NOR, HAD):
            a, b = _factor_np(vec, qs[0], order)
            if not _matches(t, a, b, sub):
                raise AssertionError(f'{where}: {qs[0]} is typed {typer.show(t)}, but the state does not match')


def _check_input(typer, vecs_subs, cut):
    """The declared input against input state vectors: the state factors across the declared loci, and each
    single qubit is the declared basis state or equal superposition, with the declared bit or phase."""
    order = typer.lat.order
    for v, sub in vecs_subs:
        for qs, _t in typer.pre:
            if len(qs) < len(order) and not cut(v, [order.index(q) for q in qs]):
                raise ValueError(f'declared input locus {qs} is entangled with the rest in the input state')
        _check_types(typer, typer.pre, v, sub, 'the declared input')


def check(typer, sim):
    """Rules against the computed states. Raises if a rule locus is finer than the computed groups, or if a known
    bit or phase does not match the computed state (unsound); returns, per row the simulation records, 'agree' or
    'conservative' with the loci that are coarser."""
    from simulate import line_groups
    sim_groups = line_groups(sim)
    rows = {}
    for key, groups in sim_groups.items():
        g = _row_gamma(typer, key)
        if g is None:
            continue
        if not _blocks_inside(groups, g):
            raise AssertionError(f'the loci are finer than the computed state after line {key}: '
                                 f'rules {typer.gamma_json(g)}, state groups {groups}')
        if key in typer.at:  # the first pass, as the row shows it; the post row joins every final state
            for _env, vec in sim.records[key].values():
                if vec is not None:
                    for s in sim.samples:
                        _check_types(typer, g, sim._num(vec, s), s, f'after line {key}')
        coarse = [list(qs) for qs, _ in g if sum(1 for gr in groups if set(gr) <= set(qs)) > 1]
        rows[str(key)] = {'status': 'conservative' if coarse else 'agree', 'coarse': coarse}
    for line, sigs in sim.by_env.items():  # every pass the simulation recorded, against that pass's types
        if line not in typer.qlines:
            continue  # other lines change neither the state nor Γ
        per = typer.at.get(line, {})
        for sig, _path, vec in sigs:
            if vec is None:
                continue
            gs = sim.groups_of(vec)
            match = [g for e, g in per.items() if set(e) <= set(sig)]
            if match and not any(_blocks_inside(gs, g) for g in match):
                raise AssertionError(f'the loci are finer than the computed state after line {line} '
                                     f'with {dict(sig)}: rules {[typer.gamma_json(g) for g in match]}, state groups {gs}')
            if len(match) == 1:
                for s in sim.samples:
                    _check_types(typer, match[0], sim._num(vec, s), s,
                                 f'after line {line} with {dict(sig)}')
    counts = {'agree': sum(r['status'] == 'agree' for r in rows.values()),
              'conservative': sum(r['status'] == 'conservative' for r in rows.values())}
    return {'rows': rows, **counts}


def _row_envs(typer, key):
    """All keys reaching this row in its first pass, including alternative measurement outcomes.
    A loop exit uses the enclosing pass. Outside loops every key is in the same pass."""
    rec = typer.at.get(key)
    if not rec:
        return []
    passes = typer.passes[key]
    first = min(passes.values())
    return [e for e in rec if passes[e] == first]


def _row_gamma(typer, key):
    """The Γ a row shows: the join of the Γ of the classical states it stands for (_row_envs)."""
    out = None
    for e in _row_envs(typer, key):
        out = typer.lat.join(out, typer.at[key][e])
    return out


def _prev_rows(prog):
    before = {}

    def index(t, prev):
        if isinstance(t, Seq):
            for u in t.items:
                prev = index(u, prev)
            return prev
        before[t.line] = prev
        if isinstance(t, While):
            index(t.body, t.line)
            return t.end_line
        if isinstance(t, If):
            index(t.s1, t.line)
            index(t.s0, t.line)
            return t.end_line
        return t.line
    index(prog, 'pre')
    return {str(k): str(v) for k, v in before.items()}


def session_types(ctx, prog, pre, sim=None, precondition=None):
    """The Γ column: loci and types after each line, by the typing rules, with the rules each line used.

    pre: the declared input (declare()). sim: a Simulator that has run, to check the rules against the computed
    states and to check the declared input. precondition: (phi, A), to check the declared input in a numeric
    context without a simulation (A must be a rank-one projector there)."""
    check_view_lines(prog)
    typer = Typer(ctx, pre)
    lat = typer.lat
    if sim is not None and 'pre' in sim.records:
        vecs = []
        for _env, vec in sim.records['pre'].values():
            vecs += [([complex(x) for x in vec.evalf(subs=s)], s) for s in sim.samples]
        _check_input(typer, vecs, lambda v, pos: sim._cut(v, pos))
        input_checked = 'the input state of the simulation'
    elif precondition is not None and ctx.sampler is not None:
        import numpy as np
        rng = random.Random(3)
        vecs = []
        for _ in range(3):
            p = qeval_np(ctx, precondition[1], {}, ctx.sampler(rng))
            w, u = np.linalg.eigh((p + p.conj().T) / 2)
            if w[-2] > 1e-7 * w[-1]:
                raise ValueError('the precondition is not a rank-one projector: cannot check the declared input')
            vecs.append((u[:, -1], {}))
        n = len(lat.order)
        _check_input(typer, vecs, lambda v, pos: _cut_np(v, pos, n))
        input_checked = 'the precondition'
    else:
        input_checked = None
    typer._record('pre', {(): typer.pre})
    final = typer.run(prog, {(): typer.pre})
    typer._record('post', final)

    rows, by_env = {}, {}
    for key, rec in typer.at.items():
        g = _row_gamma(typer, key)
        if g is None:  # no classical state gets here: a loop body that never runs, the exit of a loop that never ends
            continue
        row = {'gamma': typer.gamma_json(g)}
        envs = [dict(e) for e in _row_envs(typer, key)]
        common = {x: v for x, v in envs[0].items() if all(e.get(x) == v for e in envs[1:])} if envs else {}
        if isinstance(key, int) and common:
            row['env'] = common  # the classical values of the pass the row shows, those every state it joins shares
        how = typer.how.get(key)
        if how:
            reasons = [how[e] for e in _row_envs(typer, key) if e in how]
            if not reasons or any(reason != reasons[0] for reason in reasons[1:]):
                rules, why, merged, split = ['Join'], ['the row joins the possible classical states'], None, None
            else:
                rules, why, merged, split = reasons[0]
            row.update(rule=rules, why=why)
            if merged:
                row['merge'] = list(merged)
            if split:
                row['split'] = list(split)
        rows[str(key)] = row
        if isinstance(key, int) and len(rec) > 1:
            passes = []
            for e, ge in rec.items():
                p = {'env': dict(e), 'gamma': typer.gamma_json(ge)}
                h = (how or {}).get(e)
                if h:
                    p.update(rule=h[0], why=h[1])
                    if h[2]:
                        p['merge'] = list(h[2])
                    if h[3]:
                        p['split'] = list(h[3])
                passes.append(p)
            if any(p['gamma'] != passes[0]['gamma'] or p.get('rule') != passes[0].get('rule')
                   or p.get('why') != passes[0].get('why') or p.get('split') != passes[0].get('split')
                   or p.get('merge') != passes[0].get('merge') for p in passes[1:]):
                by_env[str(key)] = passes
    out = {'rows': rows, 'prev': _prev_rows(prog), 'defs': defs(), 'input': input_checked}
    if by_env:
        out['byEnv'] = by_env
    out['check'] = check(typer, sim) if sim is not None else None
    return out
