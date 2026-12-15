"""Forward symbolic simulation for the viewer's states.

Runs the program on a symbolic input state, path by path (one path per measurement outcome, loops
unrolled up to a bound), and records the state after each source line. The Γ column's loci do not come
from here: they are derived by the typing rules in sessions.py. The simulation supplies the states shown next
to them, and it checks the rules: after each line it finds the finest split of the qubits for which the state
is a tensor product of one state per group (groups_of), and sessions.check() requires every locus to be a
union of such groups. Each group's state is factorised or expanded so that it reads like a formula: named
vectors such as |psi>, V|psi> or |phi_1> are found by proportionality on random numeric samples. Display
only: nothing here is used by the derivation.
"""
from __future__ import annotations

import cmath
import itertools
import math
import numbers
import random

import sympy as sp

from qhlgen import _param_values, check_view_lines, Assert, Assign, HoleError, If, Init, Measure, QRef, Seq, Skip, Unitary, While, ceval, ref_name

ZERO = 1e-12  # an amplitude below this fraction of the norm of the state it belongs to is rounding error (_zero, _prop)


def path_key(path):
    """The key of an outcome history: each earlier measurement as '<line>:<variable>=<outcome>', in the order they ran,
    separated by single spaces; '' before any measurement. Example: '6:m=1 6:m=0'."""
    return ' '.join(f'{line}:{x}={i}' for line, x, i in path)


def path_label(path, measured=None):
    """An outcome history as the Γ column shows it, e.g. 'm=1, m=0'; only the variables in measured, if given."""
    return ', '.join(f'{x}={i}' for _line, x, i in path if measured is None or x in measured)


def measure_vars(prog):
    """The variables that the program's measurement statements assign, in program order."""
    out = []

    def walk(s):
        if isinstance(s, Seq):
            for t in s.items:
                walk(t)
        elif isinstance(s, If):
            walk(s.s1)
            walk(s.s0)
        elif isinstance(s, While):
            walk(s.body)
        elif isinstance(s, Measure) and s.x not in out:
            out.append(s.x)
    walk(prog)
    return out


class Simulator:
    def __init__(self, ctx, names, scalars=None, inputs=None, max_iters=3, samples=4, seed=11):
        """names: list of (display, 2-vector) for single qubits; scalars: list of (sympy expr, display)."""
        if isinstance(samples, bool) or not isinstance(samples, numbers.Integral) or samples <= 0:
            raise ValueError('samples must be a positive integer')
        samples = int(samples)
        if isinstance(max_iters, bool) or not isinstance(max_iters, numbers.Integral) or max_iters < 0:
            raise ValueError('max_iters must be a nonnegative integer')
        max_iters = int(max_iters)
        self.ctx = ctx
        self.q = ctx.qubits
        self.n = len(self.q)
        self.names = names
        self.scalars = scalars or []
        self.inputs = inputs or {}  # classical inputs that stay symbolic: name -> sympy symbol
        self.max_iters = max_iters
        self.rng = random.Random(seed)
        bits = list(self.inputs.values())
        if bits and 2 ** len(bits) <= 16:
            self.samples = []
            for k in range(2 ** len(bits)):
                sub = self._sample()
                for i, b in enumerate(bits):
                    sub[b] = (k >> i) & 1
                self.samples.append(sub)
        else:
            self.samples = [self._sample() for _ in range(samples)]
        # A path is the outcome history of a run: a tuple of (line, variable, outcome), one per measurement so far.
        self.records = {}  # line -> {path: (env, vector)}: the first pass that reaches the line along each history
        self.by_env = {}  # line -> visits in execution order, including repeated (classical values, path)
        self.events = {}  # (line, path before it) -> one execution of a measurement statement (see _run, probabilities)
        self.quiet = False
        self.always = set()
        self._groups = {}  # id(state) -> (state, groups_of(state))
        self._nums = {}  # (id(state), id(sample)) -> (state, its entries as complex numbers on that sample)
        self._fns = {}  # id(state) -> (state, its free symbols, its entries compiled to one mpmath function)

    # ------------------------------------------------------------ numeric helpers
    def _sample(self):
        # Use the proof checker's parameter domain, including jointly normalized amplitudes.
        bits = set(self.inputs.values())
        if any(bits.intersection(group) for group in self.ctx.normalized):
            raise ValueError('a classical input bit cannot also be a normalized amplitude')
        syms = set(self.ctx.params)
        for _, v in self.names:
            syms |= v.free_symbols
        ordered = sorted(syms - bits, key=sp.default_sort_key)
        values = _param_values(ordered, self.rng, self.ctx.normalized)
        if any(v is None for v in values):
            raise ValueError('cannot sample the declared assumptions for simulation')
        sub = dict(zip(ordered, values))
        for bit in sorted(bits, key=sp.default_sort_key):
            sub[bit] = self.rng.randint(0, 1)
        return sub

    def _num(self, v, sub):
        """The entries of the state v on the sample sub, as complex numbers. SymPy's evalf on these states is slow (their
        entries carry many exponential phases), and the display and the cross-check of the locus types ask for the
        same state on the same sample many times, so each value is computed once and kept with the state it belongs to
        (keeping the state alive keeps its id from being reused). A copy is returned, so a caller cannot change it."""
        key = (id(v), id(sub))
        hit = self._nums.get(key)
        if hit is None or hit[0] is not v:
            fn = self._fns.get(id(v))
            if fn is None or fn[0] is not v:
                syms = sorted(v.free_symbols, key=str)
                fn = self._fns[id(v)] = (v, syms, sp.lambdify(syms, list(v), modules='mpmath'))
            _, syms, f = fn
            hit = self._nums[key] = (v, [complex(x) for x in f(*[sub[x] for x in syms])])
        return list(hit[1])

    def _zero(self, v, ref):
        """v is 0 on every sample, relative to ref, the state it was cut from or measured in: ‖v‖ ≤ ZERO·‖ref‖ on each.
        The states of the paths are not normalised (they carry the amplitudes of earlier outcomes), so an absolute
        threshold would drop a small but nonzero amplitude."""
        return all(self._norm_num(v, s) <= ZERO ** 2 * self._norm_num(ref, s) for s in self.samples)

    def _prop(self, v, u):
        """v = c·u for one scalar c, on every sample? Each sample compares directions: both vectors are normalised, so a
        small vector is not proportional to everything because its entries are small: (0, 1e-8) is not proportional
        to (1, 1e-8). Where v vanishes on a sample (‖v‖ ≤ ZERO·‖u‖), c = 0 there, as when v carries the amplitude
        1 − j of an input bit j.
        A u that is 0 on a sample, and a v that is 0 on every sample, are proportional to nothing."""
        some = False
        for s in self.samples:
            a, b = self._num(v, s), self._num(u, s)
            nb = math.sqrt(sum(abs(y) ** 2 for y in b))
            if nb == 0:
                return False
            na = math.sqrt(sum(abs(x) ** 2 for x in a))
            if na <= ZERO * nb:
                continue
            some = True
            a, b = [x / na for x in a], [y / nb for y in b]
            k = max(range(len(b)), key=lambda i: abs(b[i]))
            c = a[k] / b[k]
            if max(abs(x - c * y) for x, y in zip(a, b)) > 1e-7:
                return False
        return some

    # ------------------------------------------------------------ qubit bookkeeping
    def _split(self, vec, qs):
        """Matrix with rows indexed by the qubits qs and columns by the rest (both in qubit order)."""
        pos = [self.q.index(x) for x in qs]
        rest = [i for i in range(self.n) if i not in pos]
        m = sp.zeros(2 ** len(pos), 2 ** len(rest))
        for idx in range(2 ** self.n):
            bits = [(idx >> (self.n - 1 - j)) & 1 for j in range(self.n)]
            r = int(''.join(str(bits[p]) for p in pos), 2) if pos else 0
            c = int(''.join(str(bits[p]) for p in rest), 2) if rest else 0
            m[r, c] = vec[idx]
        return m, rest

    def _join(self, part, qs, restvec):
        """Inverse of _split for a product part(qs) ⊗ restvec(rest)."""
        pos = [self.q.index(x) for x in qs]
        rest = [i for i in range(self.n) if i not in pos]
        out = sp.zeros(2 ** self.n, 1)
        for idx in range(2 ** self.n):
            bits = [(idx >> (self.n - 1 - j)) & 1 for j in range(self.n)]
            r = int(''.join(str(bits[p]) for p in pos), 2) if pos else 0
            c = int(''.join(str(bits[p]) for p in rest), 2) if rest else 0
            out[idx] = part[r] * restvec[c]
        return out

    def _representative(self, parts, vec):
        """A factor must not vanish on a sampled input for which the joint state is nonzero."""
        def live(u):
            return all(self._norm_num(vec, s) == 0 or self._norm_num(u, s) > ZERO ** 2 * self._norm_num(vec, s)
                       for s in self.samples)
        for u in parts:
            if live(u):
                return u
        # The other factor can have disjoint support across inputs. Even the sum can
        # cancel on one input, so check it and a second linear combination too.
        for step in (1, 2):
            u = sum(((1 + (step - 1) * i) * v for i, v in enumerate(parts[1:], 1)), parts[0])
            if live(u):
                return u
        return None

    def _factor(self, vec, qs):
        """Return factors up to nonzero scalars on sampled inputs, or None if inconclusive."""
        pos = [self.q.index(x) for x in qs]
        if not all(self._cut(self._num(vec, s), pos) for s in self.samples):
            return None
        m, _ = self._split(vec, qs)
        cols = [m[:, c] for c in range(m.cols) if not self._zero(m[:, c], vec)]
        rows = [m[r, :].T for r in range(m.rows) if not self._zero(m[r, :].T, vec)]
        if not cols or not rows:
            return None
        u, w = self._representative(cols, vec), self._representative(rows, vec)
        return (u, w) if u is not None and w is not None else None

    def _reset(self, vec, q):
        """The state after q := |0⟩. When vec = u(q) ⊗ w(rest), it is |0⟩ ⊗ w′ with w′ ∝ w and ‖w′‖ = ‖vec‖ = ‖u‖·‖w‖,
        so the reset keeps the probability of the path, on every input. Split at q, vec has the rows m_r = u_r·w, and
        each formula below is used only when the norm it gives equals ‖vec‖ on every sample (every value of the input
        bits, random values of the other symbols):
        - w′ = m_0 + m_1 = (u_0 + u_1)·w: exact without a square root when u has one nonzero entry on every input, as
          for |j⟩ with an input bit j, or a qubit that was just measured;
        - otherwise w′ = m_r·√(‖vec‖²/‖m_r‖²) for a row that vanishes on no sample, the squared norms simplified with
          b² = b for each input bit b.
        None (the pure-state simulation lost the state) when q does not factor out of vec, or when neither formula holds."""
        if self._factor(vec, [q]) is None:
            return None
        m, _ = self._split(vec, [q])
        rows = [m[r, :].T for r in range(m.rows)]
        ket0 = sp.Matrix([1, 0])
        total = rows[0] + rows[1]
        if self._same_norm(total, vec):
            return self._join(ket0, [q], total)
        nv = self._bits(self._norm_sq(vec))
        for row in rows:
            if not all(self._norm_num(row, s) > ZERO ** 2 * self._norm_num(vec, s) for s in self.samples):
                continue  # this row vanishes on some input
            cand = row * sp.sqrt(sp.simplify(nv / self._bits(self._norm_sq(row))))
            if self._same_norm(cand, vec):
                return self._join(ket0, [q], cand)
        return None

    def _norm_sq(self, v):
        return sp.expand(sum((x * sp.conjugate(x) for x in v), sp.Integer(0)))

    def _norm_num(self, v, sub):
        return sum(abs(x) ** 2 for x in self._num(v, sub))

    def _same_norm(self, a, b):
        """‖a‖ = ‖b‖ on every sample, up to a relative 1e-9 (0 and 0 are equal)."""
        for s in self.samples:
            na, nb = self._norm_num(a, s), self._norm_num(b, s)
            if abs(na - nb) > 1e-9 * max(na, nb):
                return False
        return True

    def _bits(self, e):
        """e with b² = b and conj(b) = b for every input bit b (0 or 1)."""
        bs = set(self.inputs.values())
        if not bs:
            return e
        e = sp.expand(e.xreplace({sp.conjugate(b): b for b in bs}))
        return e.replace(lambda x: x.is_Pow and x.base in bs and x.exp.is_Integer and x.exp > 0, lambda x: x.base)

    def _cut(self, vals, pos):
        """Is the numeric state vals a product u(qubits at pos) ⊗ w(the other qubits), i.e. of rank one across
        that cut? Tested with every 2x2 minor through the largest amplitude."""
        n = self.n
        rest = [i for i in range(n) if i not in pos]
        m = {}
        for idx, amp in enumerate(vals):
            r = c = 0
            for p in pos:
                r = 2 * r + ((idx >> (n - 1 - p)) & 1)
            for p in rest:
                c = 2 * c + ((idx >> (n - 1 - p)) & 1)
            m[r, c] = amp
        r0, c0 = max(m, key=lambda rc: abs(m[rc]))
        piv = m[r0, c0]
        if piv == 0:
            return True
        tol = 1e-7 * abs(piv) ** 2
        return all(abs(m[r, c] * piv - m[r, c0] * m[r0, c]) <= tol for (r, c) in m)

    def groups_of(self, vec):
        """The finest split of the qubits into groups such that vec is a tensor product of one state per group,
        on every sample (each value of the input bits, random values of the other symbols). Qubits share a
        group only when the state does not factor between them. The finest split is unique: the groups that
        factor out are closed under intersection. None when there is no state (vec is None)."""
        if vec is None:
            return None
        hit = self._groups.get(id(vec))
        if hit is not None and hit[0] is vec:  # the payload and the check of the locus types ask for the same states
            return hit[1]
        nums = [self._num(vec, s) for s in self.samples]
        out, todo = [], [list(self.q)]
        while todo:
            b = todo.pop()
            part = b
            for k in range(len(b) - 1):  # the smallest part holding b[0] that factors out is a group
                for more in itertools.combinations(b[1:], k):
                    pos = [self.q.index(x) for x in (b[0],) + more]
                    if all(self._cut(v, pos) for v in nums):
                        part = [b[0], *more]
                        break
                if part is not b:
                    break
            out.append(part)
            if part is not b:
                todo.append([x for x in b if x not in part])
        res = sorted(out, key=lambda g: self.q.index(g[0]))
        self._groups[id(vec)] = (vec, res)
        return res

    # ------------------------------------------------------------ program execution
    def _sig(self, env):
        """The concrete classical values of a state (the symbolic inputs left out): what tells loop passes apart."""
        return tuple(sorted((x, v) for x, v in env.items()
                            if isinstance(v, int) and not isinstance(v, bool) and x not in self.inputs))

    def _rec(self, key, env, vec, path):
        if isinstance(key, int):  # every visit, keyed by the classical values and the outcome history, for the run
            self.by_env.setdefault(key, []).append((self._sig(env), path, vec))
        if self.quiet and key not in self.always:
            return
        self.records.setdefault(key, {}).setdefault(path, (dict(env), vec))

    def run(self, prog, env, vec):
        self.ctx.clear_operator_cache()
        self._groups.clear()
        self._nums.clear()
        self._fns.clear()
        # Event and line keys are local to an execution, even when reusing this Simulator.
        self.records = {}
        self.by_env = {}
        self.events = {}
        self.quiet = False
        self.always = set()
        self._rec('pre', env, vec, ())
        finals = self._run(prog, [(env, vec, ())], 0)
        for env2, vec2, path in finals:
            self._rec('post', env2, vec2, path)
        return finals

    def probabilities(self, ev):
        """The conditional probability of each outcome of one measurement event, ‖M_i v‖² / Σ_j ‖M_j v‖² for the state v
        just before it, simplified. Returns (shown, numeric): display strings as _scalar writes them (symbolic when the
        state is, e.g. |α|²), and floats where no symbol is left (None where one is).

        An event whose state is an earlier event's up to a scalar (on the samples, as _prop tests it), with the same
        measurement on the same qubits, has the same probabilities and takes them over: in RUS the second round's state
        carries the factor β of the first failure, and SymPy does not always simplify that factor away. The two must
        also agree on which outcomes cannot occur (_zero), since _prop has a tolerance: (1, 0) is within it of
        (1, 1e-8), whose outcome 1 has the probability 1e-16, and its own is 0. A probability that simplifies to none of
        the example's named scalars is compared with each of them on the samples, as named states are."""
        if 'p' in ev:
            return ev['p'], ev['pn']
        dead = [self._zero(v, ev['vec']) for v in ev['outs']]
        for other in self.events.values():
            if other is ev:
                break
            if ((other['meas'], other['qs']) == (ev['meas'], ev['qs']) and self._prop(ev['vec'], other['vec'])
                    and dead == [self._zero(v, other['vec']) for v in other['outs']]):
                ev['p'], ev['pn'] = self.probabilities(other)
                return ev['p'], ev['pn']
        norms = [sp.Integer(0) if d else sp.simplify((v.H * v)[0]) for v, d in zip(ev['outs'], dead)]
        total = sp.simplify(sum(norms))
        ps = [sp.simplify(n / total) if n != 0 else sp.Integer(0) for n in norms]
        ev['p'] = [self._prob_text(p) for p in ps]
        ev['pn'] = [None if p.free_symbols else float(sp.re(sp.N(p))) for p in ps]
        return ev['p'], ev['pn']

    def _prob_text(self, p):
        txt = self._scalar(p) or '1'
        if not p.free_symbols or any(txt == disp for _expr, disp in self.scalars):
            return txt
        for expr, disp in self.scalars:
            try:
                if all(abs(complex(p.evalf(subs=s)) - complex(sp.sympify(expr).evalf(subs=s))) < 1e-9 for s in self.samples):
                    return disp
            except (TypeError, ZeroDivisionError):
                continue
        return txt

    def _run(self, s, states, depth):
        out = []
        if isinstance(s, Seq):
            for t in s.items:
                states = self._run(t, states, depth)
            return states
        if isinstance(s, (Skip, Assert)):
            for st in states:
                self._rec(s.line, *st)
            return states
        if isinstance(s, While):
            pending, done = states, []
            self.always.add(s.end_line)
            was_quiet = self.quiet
            for it in range(self.max_iters + 1):
                nxt = []
                self.quiet = was_quiet or it > 0
                for env, vec, path in pending:
                    if ceval(s.b, env):
                        self._rec(s.line, env, vec, path)
                        nxt.extend(self._run(s.body, [(env, vec, path)], depth + 1))
                    else:
                        done.append((env, vec, path))
                pending = nxt
                if not pending:
                    break
            self.quiet = was_quiet
            for st in done:
                self._rec(s.end_line, *st)
            return done
        if isinstance(s, If):
            for env, vec, path in states:
                self._rec(s.line, env, vec, path)
                br = s.s1 if ceval(s.b, env) else s.s0
                out.extend(self._run(br, [(env, vec, path)], depth))
            for st in out:
                self._rec(s.end_line, *st)
            return out
        for env, vec, path in states:
            if vec is None and not isinstance(s, Assign):
                # The state is unknown (a reset of a qubit that did not factor out; it is shown as unknown). A gate or a
                # reset keeps it unknown. A measurement cannot branch on its outcomes without the state, so the path
                # stops there, recorded with the unknown state. Assignments still run, so later guards read the
                # classical state of this path.
                self._rec(s.line, env, vec, path)
                if not isinstance(s, Measure):
                    out.append((env, vec, path))
                continue
            if isinstance(s, Assign):
                env = dict(env)
                env[s.x] = ceval(s.e, env)
                res = [(env, vec, path)]
            elif isinstance(s, Unitary):  # parameters and subscripts are read from this path's classical state
                qs = tuple(ref_name(q, env) for q in s.qs)
                if len(set(qs)) < len(qs):  # Dist fails: the gate has no transition (Ying, Table 2), the path stops
                    res = []
                else:
                    u = self.ctx.embed(self.ctx.gate_matrix(s.gate, [ceval(t, env) for t in s.params]), qs)
                    res = [(env, u * vec, path)]
            elif isinstance(s, Init):  # the subscript is read from this path's classical state, as for a gate
                q = ref_name(s.q, env)
                if q not in self.q:
                    raise HoleError(f'{q} is not a qubit of this program')
                res = [(env, self._reset(vec, q), path)]
            elif isinstance(s, Measure):
                res = []
                qs = tuple(ref_name(q, env) for q in s.qs)
                outs = [self.ctx.embed(mi, qs) * vec
                        for mi in (self.ctx.meas[s.meas] if len(set(qs)) == len(qs) else [])]  # no transition if Dist fails
                if outs:  # one event per execution: its line, the pass (classical values) and the history before it
                    self.events.setdefault((s.line, path), {'line': s.line, 'x': s.x, 'meas': s.meas, 'qs': list(qs),
                                                            'env': dict(self._sig(env)), 'path': path, 'vec': vec,
                                                            'outs': outs})
                for i, v in enumerate(outs):
                    if self._zero(v, vec):  # an outcome that cannot occur on any input
                        continue
                    env2 = dict(env)
                    env2[s.x] = i
                    res.append((env2, v, path + ((s.line, s.x, i),)))
            else:
                raise TypeError(s)
            for st in res:
                self._rec(s.line, *st)
            out.extend(res)
        return out

    # ------------------------------------------------------------ display
    def _qubit_factor(self, vec, q, sub):
        """Numeric single-qubit factor of vec on qubit q for one sample, or None if q is entangled."""
        v = self._num(vec, sub)
        pos = self.q.index(q)
        cols = {}
        for idx, amp in enumerate(v):
            bit = (idx >> (self.n - 1 - pos)) & 1
            rest = idx & ~(1 << (self.n - 1 - pos))
            cols.setdefault(rest, [0j, 0j])[bit] = amp
        live = [c for c in cols.values() if abs(c[0]) + abs(c[1]) > 1e-9]
        if not live:
            return None
        ref = max(live, key=lambda c: abs(c[0]) + abs(c[1]))
        for c in live:
            if abs(ref[0] * c[1] - ref[1] * c[0]) > 1e-7 * (abs(ref[0]) + abs(ref[1])) * (abs(c[0]) + abs(c[1])):
                return None
        return ref

    def _named_qubit(self, vec, q):
        refs = []
        for sub in self.samples:
            r = self._qubit_factor(vec, q, sub)
            if r is None:
                return None
            refs.append(r)
        for disp, w in self.names:
            if w.shape != (2, 1):
                continue
            ok = True
            for sub, r in zip(self.samples, refs):
                a = self._num(w, sub)
                if abs(a[0]) + abs(a[1]) < 1e-12 or abs(a[0] * r[1] - a[1] * r[0]) > 1e-7 * (abs(a[0]) + abs(a[1])) * (abs(r[0]) + abs(r[1])):
                    ok = False
                    break
            if ok:
                return disp
        return None

    def _name1(self, u):
        for disp, v in self.names:
            if u.shape == v.shape and self._prop(u, v):
                return disp
        return None

    def _scalar(self, c):
        c = sp.simplify(c)
        for expr, disp in self.scalars:
            if sp.simplify(c - expr) == 0:
                return disp
        if c == 1:
            return ''
        txt = sp.sstr(c)
        for a, b in (('**', '^'), ('*', '·'), ('sqrt', '√'), ('pi', 'π'), ('theta', 'θ'),
                     ('exp', 'e^'), ('I', 'i')):
            txt = txt.replace(a, b)
        return txt

    def _coefficient(self, c):
        c = sp.simplify(c)
        text = self._scalar(c)
        return f'({text})' if c.is_Add else text

    def show_group(self, vec, group):
        """Display the factor of vec on the qubits in group (vec must factor across group | rest)."""
        named = [self._named_qubit(vec, q) for q in group]
        if all(named):
            return ' \u2297 '.join(named)
        f = self._factor(vec, group) if len(group) < self.n else (vec, sp.Matrix([1]))
        if f is None:
            return None
        u = f[0]
        if len(group) == 1:
            return self._name1(u) or self._basis(u, 1)
        for disp, v in self.names:  # a state named as a whole, e.g. W|ψ⟩ on all three qubits
            if v.shape[0] == len(u) and self._prop(u, v):
                return disp
        g = self._factor_local(u, group)
        if g is not None:
            return ' ⊗ '.join(g)
        # A product of *names* fixes each factor only up to a scalar. Those scalars become
        # relative amplitudes inside a sum. Use the actual vector whenever we cannot recover them.
        if len(group) == 2:
            terms = []
            for bit in range(2):
                part = u[2 * bit:2 * bit + 2, :]
                if self._zero(part, u):
                    continue
                ref = next(((name, v) for name, v in self.names if v.shape == (2, 1) and self._prop(part, v)), None)
                if ref is None:
                    break
                name, v = ref
                # No pivot chosen at one sample: its denominator might vanish at another input.
                coef = sp.simplify((v.H * part)[0] / (v.H * v)[0])
                terms.append((bit, name, coef))
            else:
                if terms:
                    common = sp.gcd_list([c for _, _, c in terms])
                    if common != 0:
                        return ' + '.join(f'{self._coefficient(c / common)}|{b}⟩{name}' for b, name, c in terms)
        return self._basis(u, len(group))

    def _factor_local(self, u, group):
        """Split a group vector into named single-qubit factors when it is a product."""
        if len(group) == 1:
            nm = self._name1(u)
            return [nm] if nm else None
        m = sp.Matrix(2, 2 ** (len(group) - 1), list(u))
        cols = [m[:, c] for c in range(m.cols) if not self._zero(m[:, c], u)]
        if not cols or not all(self._prop(c, cols[0]) for c in cols[1:]):
            return None
        rows = [m[r, :].T for r in range(2) if not self._zero(m[r, :].T, u)]
        if not rows:
            return None
        left, right = self._representative(cols, u), self._representative(rows, u)
        if left is None or right is None:
            return None
        head = self._name1(left)
        tail = self._factor_local(right, group[1:])
        if head and tail:
            return [head] + tail
        return None

    def _basis(self, u, k):
        terms = []
        for i in range(2 ** k):
            c = sp.simplify(u[i])
            if c != 0:
                terms.append(f'{self._coefficient(c)}|{format(i, f"0{k}b")}⟩')
        return ' + '.join(terms).replace(' + -', ' − ') or '0'


def join_groups(order, gss):
    """The finest grouping coarser than each of gss: two qubits share a group when they do in any of them."""
    rep = {x: x for x in order}

    def find(x):
        while rep[x] != x:
            x = rep[x]
        return x
    for gs in gss:
        for g in gs:
            for x in g:
                rep[find(x)] = find(g[0])
    by = {}
    for x in order:
        by.setdefault(find(x), []).append(x)
    return sorted(by.values(), key=lambda g: order.index(g[0]))


def line_groups(sim):
    """The qubit groups after each recorded line: the finest groups of each state recorded there, joined over
    the outcomes shown on that line. Lines whose states are all unknown get none."""
    out = {}
    for key, recs in sim.records.items():
        gss = [g for g in (sim.groups_of(vec) for env, vec in recs.values()) if g is not None]
        if gss:
            out[key] = join_groups(sim.q, gss)
    return out


def _ref_record(recs, path):
    """The first-pass record that a later pass along `path` is compared with: the same history, else the first one
    whose last outcome is the same (e.g. m=0), else the only one."""
    if path in recs:
        return recs[path]
    last = path[-1][1:] if path else None
    for p, r in recs.items():
        if (p[-1][1:] if p else None) == last:
            return r
    return next(iter(recs.values())) if len(recs) == 1 else None


def states_payload(sim, ctx, prog, measured=None, prob_names=None):
    """STATES / EVO / PROBS in the viewer's format. Each state is keyed by the finest groups of the computed
    state, so that it reads like a formula; the viewer shows it next to the loci the rules derive.

    measured: the measured variables whose outcomes label the routes, a name or a list; by default every variable
    that a measurement statement of the program assigns (measure_vars).

    Paths. A path is the outcome history of a run: every measurement executed so far, in order. Its key (path_key) is
    '<line>:<variable>=<outcome>' per measurement, separated by single spaces, and '' before any measurement; for RUS,
    '6:m=1 6:m=0' is the history "failed once, then succeeded".

    STATES, keyed by line ('pre', '1', '2', ..., 'post'):
      - a line that only the empty history reaches: {"<qubits>": state, ...}, one entry per group of qubits ("a,d");
      - otherwise {"branches": [branch, ...]}, one branch per outcome history that reaches the line (two different
        histories are never merged), in the order of their paths. A branch is
          {"m": the last outcome on the path (of a variable in measured), "label": the history as shown, e.g.
           "m=1, m=0", "path": its path key, "<qubits>": state, ...}.
        A line inside a loop shows the first pass along each history; the loop's od and 'post' show every way out.
      - "byEnv": {"<line>": [row, ...]} for a gate, reset or measurement line inside a loop or with multiple visits,
        one row per visit in execution order, {"env": {classical values}, "path": its path key (left out when
        empty), "<qubits>": state, ...}. The viewer's run matches path, visit number and classical values.

    EVO: {"<line>": text}, what a gate, reset or measurement line does, in words (first pass).

    PROBS, the measurement events, keyed by line and then by the path key of the history before the measurement:
      {"<line>": {"<path key>": {"x": variable, "meas": measurement name, "qs": [the qubits it measured],
                                 "env": {classical values when it ran: the loop pass},
                                 "p": [display string of the conditional probability of outcome 0, of outcome 1, ...],
                                 "pn": [the same as floats, or null where a symbol is left]}}}
      A probability is conditional on the history and the pass: ‖M_i v‖² / Σ_j ‖M_j v‖² for the state v just before
      the measurement. It is symbolic where the simulation is (e.g. "|α|²" for RUS, when the example names the scalar),
      and an exact number otherwise ("1/2"); "0" marks an outcome that cannot occur there. Every execution of a
      measurement is an event of its own, so the same measurement on two lines, the same line in two loop passes and
      the same line after different earlier outcomes each keep their own probabilities. The viewer's run looks up
      PROBS[line][key of the run's history] and multiplies the probabilities of the outcomes it takes."""
    check_view_lines(prog)
    if measured is None:
        measured = measure_vars(prog)
    elif isinstance(measured, str):
        measured = [measured]
    measured = list(measured)
    groups = line_groups(sim)
    single = [[x] for x in ctx.qubits]
    states, evo = {}, {}

    def group_key(g):
        # A qubit called m or path must not overwrite branch metadata (see app.js).
        key = ','.join(g)
        return '@' + key if key in ('m', 'label', 'path', 'env', 'branches', '__proto__') else key

    def show_all(gs, vec):
        if vec is None:
            # A lost joint state says nothing about the purity of each subsystem.
            return {group_key(g): 'unknown' for g in gs}
        out = {}
        for g in gs:
            d = sim.show_group(vec, g)
            out[group_key(g)] = d if d is not None else '–'
        return out

    for key, recs in sim.records.items():
        gs = groups.get(key) or single
        if len(recs) == 1 and () in recs:
            states[str(key)] = show_all(gs, recs[()][1])
        else:
            brs = []
            for path in sorted(recs):  # one branch per outcome history: different histories stay apart
                env, vec = recs[path]
                last = [i for _line, x, i in path if x in measured]
                b = {'m': last[-1] if last else None, 'label': path_label(path, measured), 'path': path_key(path)}
                b.update(show_all(gs, vec))
                brs.append(b)
            states[str(key)] = {'branches': brs}
    order = sorted([k for k in sim.records if isinstance(k, int)])

    def fmt_groups(st):
        parts = []
        for key, value in st.items():
            if key in ('m', 'label', 'path'):
                continue
            name = key.removeprefix('@').replace(',', ', ')
            parts.append(f'({name}) : {value}' if ',' in name else f'{name} : {value}')
        return ', '.join(parts)

    def fmt(st):
        if 'branches' in st:
            return '; '.join(f"{b['label']}: {fmt_groups(b)}" for b in st['branches'])
        return fmt_groups(st)

    stmts = {}
    before = {}  # line -> the record key of the state just before it on the same control path

    in_loop = set()

    def index(t, prev, loop=False):
        if isinstance(t, Seq):
            for u in t.items:
                prev = index(u, prev, loop)
            return prev
        before[t.line] = prev
        if isinstance(t, While):
            index(t.body, t.line, True)
            return t.end_line
        if isinstance(t, If):
            index(t.s1, t.line, loop)
            index(t.s0, t.line, loop)
            return t.end_line
        if loop:
            in_loop.add(t.line)
        stmts[t.line] = t
        return t.line
    index(prog, 'pre')

    # Even equal states need separate visits. The next pass may lie beyond the simulation bound.
    by_env = {}
    for line, sigs in sim.by_env.items():
        if (line not in in_loop and len(sigs) < 2) or not isinstance(stmts.get(line), (Init, Unitary, Measure)):
            continue
        gs = groups.get(line) or single
        recs = sim.records.get(line, {})
        rows = []
        for sig, path, vec in sigs:
            ref = _ref_record(recs, path)
            if ref is not None and vec is not None and ref[1] is not None and sim._prop(vec, ref[1]):
                vec = ref[1]  # the same state up to a scalar (e.g. an earlier outcome's amplitude): show it the same way
            row = {'env': dict(sig)}
            if path:
                row['path'] = path_key(path)
            row.update(show_all(sim.groups_of(vec) or gs, vec))  # this pass's own groups
            rows.append(row)
        by_env[str(line)] = rows
    if by_env:
        states['byEnv'] = by_env

    probs = {}  # line -> {key of the history before it -> event}, in the order the simulation ran them
    for (line, path), ev in sorted(sim.events.items(), key=lambda kv: kv[0][0]):
        p, pn = sim.probabilities(ev)
        probs.setdefault(str(line), {})[path_key(path)] = {'x': ev['x'], 'meas': ev['meas'], 'qs': ev['qs'],
                                                            'env': ev['env'], 'p': p, 'pn': pn}

    for line in order:
        t = stmts.get(line)
        prev = str(before.get(line, 'pre'))
        if isinstance(t, (Unitary, Init)) and prev in states:
            st0, st1 = states[prev], states[str(line)]
            if 'branches' in st0 and 'branches' in st1:  # inside a branch: only the routes that get here
                here = {b['path'] for b in st1['branches']}
                st0 = {'branches': [b for b in st0['branches'] if b['path'] in here]}
            evo[str(line)] = f'{fmt(st0)} \u21a6 {fmt(st1)}'
        if isinstance(t, Measure):
            parts = []
            for path in sorted(sim.records[line]):  # the first pass: each outcome with its event's probability
                ev = sim.events.get((line, path[:-1])) if path and path[-1][0] == line else None
                p = sim.probabilities(ev)[0][path[-1][2]] if ev else '?'
                parts.append(f'{path_label(path, measured)} with probability {p}')
            evo[str(line)] = ' ; '.join(parts) + \
                f' \u2014 {fmt(states[str(line)])}'
    return states, evo, probs
