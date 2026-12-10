"""Regression tests for Rule-Loop-tot in Generator.gen_while.

Fresh bound variable. Every application of Rule-Loop-tot gets its own variable z1, z2, ... in its termination
premise {φ ∧ b ∧ t = z, I} S {t < z, I}. An inner loop's termination premise is derived inside the outer loop's, so
with one shared z its left side held both t_outer < z and t_inner = z, which can be unsatisfiable, and the checker
then reported a vacuous entailment as checked.
  test_nested_wrong_rank: outer bound function 10 − i, inner bound function 5 + j, which grows. With a shared z the
  inner termination entailment inside the outer termination premise had 10 − (i + 1) < z ∧ 5 + j = z on its left
  (with i < 2 and j < 2, z ≥ 9 and z ≤ 6): the old generator marked it checked. Now it fails with a counterexample.
  test_sequential_loops: two loops one after the other get different variables, and neither is a declared variable.
  test_fresh_name_avoids_used_names: a candidate that the program or the specification already uses is skipped.

Termination premises. The user's quantum invariant is replaced by I only inside a termination premise.
  test_top_level_identity_post: a top-level loop whose postcondition has quantum part I keeps the user's invariant P
  (the old generator, which guessed from the quantum part I, replaced P by I).
  test_nested_in_termination_premise: an inner loop inside a termination premise still keeps I and the classical facts
  its body cannot change, instead of its own invariant; the same inner loop in the invariant premise keeps its invariant.
  test_termination_premise_holds_only_identity (2026-12-03): an inner loop there whose body assigns a variable of the
  premise's postcondition keeps I too, with the user's classical invariant alone. Before, it kept the user's quantum
  invariant, so 2I stood inside a termination premise, also in a derivation with every verification condition checked.

Checker hardening (2026-12-01); each of these failed, or showed the wrong result, on the checker before it.
  A. Value analysis (check_domains, domain_violations, reach): a fixpoint at each loop head with no pass limit; a value
  outside the declared domain is recorded with its statement and its environment dropped, so a runaway loop stops.
  Bits are tracked like bounded integers, measurements included. Before: bits were not tracked (m := 2 passed), a loop
  was cut after 60 passes (x in 0..60 reaching 61 passed), and a runaway loop listed x = 6 .. 60.
  B. Powers in Z3 (pow_ranges, to_z3): a variable exponent is encoded exactly once 0 ≤ e ≤ POW_MAX is proved from the
  entailment's own hypotheses; otherwise the condition is a hole. Before: n = 31 ⊨ 2^n = 2147483648 failed with an
  arbitrary value for the power, and 2^n ≥ 1 for a nat n failed with 2^31 = 0.
  C. Matrix legality (classify_matrix, IllegalMatrixError): every named predicate is proved Hermitian and positive
  semidefinite, found illegal (generation stops), or noted (payload 'matrixNotes' and a warning line). Before: the
  nilpotent predicate [[0, 1], [0, 0]] ≤ I was checked by the projector rule. The verdicts are cached on the Context
  by matrix content, so a re-run classifies only what changed (test_matrix_classified_once_per_content).

Measurement events (simulate.py, 2026-12-01). Every execution of a measurement is an event with its line, its pass and
the outcomes before it, and its own conditional probabilities (payload 'probs', keyed by line and history). Before,
the probabilities were kept per measurement name, so a later line or pass overwrote an earlier one, and the states of
two histories that reached the same line with the same last outcome were merged.
  D. test_events_same_gate_two_lines: M on two lines, 1/2 and 1/4. test_events_loop_passes: one line, 1/2 in the first
  pass and 1/4 in the second, and the loop exit keeps all four histories apart. test_events_two_variables: the second
  variable's probabilities depend on the first outcome (1/2 or 1, with "0" for the outcome that cannot occur).

Reset with a classical subscript (2026-12-01): q[e] := |0⟩ for any classical expression e, like a gate's qubits.
  E. test_init_dynamic_subscript: l := l + 1; q[l] := |0⟩ in a loop over l. Axiom-Init substitutes into the subscript
  (F_B[q[l + 1]](Z(l + 1)) before l := l + 1), every verification condition is checked, the value analysis lists the
  qubits it may reset, the session types and the simulation reset q[l] for the value l has in each pass.

Gates, measurements and the projector rule (2026-12-01, second round); each of these failed on the checker before it.
  F. Legality of gates and measurements (classify_gate, classify_measurement, Context.gate, Context.measurement,
  Context.note_np_op): a gate matrix must be unitary (U†U = I) and a measurement complete (Σ M_i†M_i = I). Each is
  proved by SymPy, found illegal (generation stops with IllegalMatrixError), or noted (payload 'matrixNotes' and a
  warning line), with the sampling, seed and caching of the predicate check. Before: gates and measurement operators
  were used as given, and a non-unitary gate or an incomplete measurement gave a derivation with marks.
    test_gate_not_unitary_raises: a constant gate, a gate with a symbol not declared real, one member G(2) of a gate
    family and a gate of a numeric context, each not unitary, stop generation with the gate's name and the reason.
    test_measurement_incomplete_raises: a measurement with the operator |0⟩⟨0| alone, and one of a numeric context
    whose second operator is |1⟩⟨1|/2, stop generation.
    test_gate_measurement_proved: R_y(θ) with θ real, C(R_l) at l = 2 and the measurement {|0⟩⟨0|, |1⟩⟨1|} are proved,
    with no note and no warning.
    test_gate_tested_is_noted: in a numeric context a gate given as a function, a gate given as a fixed array and a
    measurement are tested in floating point, and each gets a note and a warning line.
  G. Projector rule marks (_projector_rule, _supported): its result is checked when A = A† and B ≥ 0 are proved, and
  tested when one rests on numeric evidence, with that fact and the predicates in the detail. Before: B ≥ 0 on numeric
  evidence gave checked (test_projector_rule_marks).

The quantum pre-test (_psd_counterexample, 2026-12-01). A difference matrix B − A without symbols has one value.
  H. test_pretest_constant_once: it is converted to floating point and given to mpmath's eigenvalue routine once, and no
  random value is drawn. Before: the same matrix was evaluated ctx.samples (12) times.
  test_pretest_symbolic_samples: a difference with symbols is still evaluated at ctx.samples random values from ctx.rng,
  and the counterexamples are the ones the pre-test gave before this change (theta=2.03 at the first value,
  c0=1.1+0.42j at the fourth). This test passes on the old pre-test too; it pins its behaviour.

Run:  generator/.venv/bin/python generator/test_gen.py      (also collected by pytest, if installed)
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sympy as sp  # noqa: E402

from qhlgen import (TRUE, Bin, Context, Generator, QId, QName, Var, conj, loops, parse_expr,  # noqa: E402
                    parse_program, payload)

P = sp.Matrix([[1, 0], [0, 0]])

NESTED = """i := 0;
while i < 2 do
  j := 0;
  while j < 2 do
    j := j + 1
  od;
  i := i + 1
od"""

SEQUENTIAL = """x := 0;
while x < 2 do
  x := x + 1
od;
y := 0;
while y < 2 do
  y := y + 1
od"""

INNER_INV = '0 <= i and i < 2 and 0 <= j and j <= 2'


def context(cvars):
    return Context(qubits=['q'], cvars=cvars, gates={}, meas={}, preds={'P': P}, params=[])


def nested(inner_rank):
    ctx = context({'i': (0, 2), 'j': (0, 2)})
    prog = parse_program(NESTED)
    outer, inner = loops(prog)
    outer.invariant = (parse_expr('0 <= i and i <= 2'), QName('P'))
    outer.rank = parse_expr('10 - i')
    inner.invariant = (parse_expr(INNER_INV), QName('P'))
    inner.rank = parse_expr(inner_rank)
    gen = Generator(ctx)
    return gen, gen.generate(prog, (TRUE, QName('P')), (parse_expr('i = 2'), QName('P')))


def find(node, test):
    out = [node] if test(node) else []
    for k in node['kids']:
        out += find(k, test)
    return out


def loop_tot(node):
    return find(node, lambda n: n['rule'] == 'Loop-tot')


def bound_var(loop):
    """The z of a Loop-tot node: its second premise has postcondition (t < z, I)."""
    lt = loop['kids'][1]['post'][0]
    assert isinstance(lt, Bin) and lt.op == '<' and isinstance(lt.r, Var), lt
    return lt.r.name


def termination_entailment(loop):
    """The Rule-Conseq entailment that strengthens the termination premise's precondition to φ ∧ b ∧ t = z."""
    ents = [k for k in loop['kids'][1]['kids'] if k.get('entail') and k['rule'] == 'Conseq']
    assert len(ents) == 1, ents
    return ents[0]


def statuses(root):
    return [n['status'] for n in find(root, lambda n: n.get('entail'))]


def test_nested_wrong_rank():
    gen, root = nested('5 + j')
    outer = loop_tot(root)[0]
    inner_in_term = loop_tot(outer['kids'][1])
    assert len(inner_in_term) == 1
    zo, zi = bound_var(outer), bound_var(inner_in_term[0])
    assert zo != zi, (zo, zi)
    ent = termination_entailment(inner_in_term[0])
    assert ent['status'] == 'fails', (ent['status'], ent['note'])
    assert 'counterexample' in ent['note'], ent['note']


def test_sequential_loops():
    ctx = context({'x': (0, 2), 'y': (0, 2)})
    prog = parse_program(SEQUENTIAL)
    for w in loops(prog):
        c = w.b.l.name
        w.invariant = (parse_expr(f'0 <= {c} and {c} <= 2'), QName('P'))
        w.rank = parse_expr(f'2 - {c}')
    gen = Generator(ctx)
    root = gen.generate(prog, (TRUE, QName('P')), (parse_expr('y = 2'), QName('P')))
    names = [bound_var(w) for w in loop_tot(root)]
    assert len(names) == 2 and len(set(names)) == 2, names
    cvars = payload(gen, root, prog, SEQUENTIAL, 'test')['cvars']
    assert not set(names) & set(cvars), (names, cvars)
    assert 'z' not in cvars, cvars
    assert set(statuses(root)) == {'checked'}, statuses(root)


def test_fresh_name_avoids_used_names():
    # the loop counter is called z1 and the precondition mentions z2, so the bound variable must be z3
    src = 'z1 := 0;\nwhile z1 < 2 do\n  z1 := z1 + 1\nod'
    ctx = context({'z1': (0, 2)})
    prog = parse_program(src)
    w = loops(prog)[0]
    w.invariant = (parse_expr('0 <= z1 and z1 <= 2'), QName('P'))
    w.rank = parse_expr('2 - z1')
    gen = Generator(ctx)
    root = gen.generate(prog, (parse_expr('z2 = 0'), QName('P')), (parse_expr('z1 = 2'), QName('P')))
    assert [bound_var(w) for w in loop_tot(root)] == ['z3']
    assert set(statuses(root)) == {'checked'}, statuses(root)


def test_top_level_identity_post():
    ctx = context({'x': (0, 2)})
    prog = parse_program('x := 0;\nwhile x < 2 do\n  x := x + 1\nod')
    w = loops(prog)[0]
    inv = (parse_expr('0 <= x and x <= 2'), QName('P'))
    w.invariant = inv
    w.rank = parse_expr('2 - x')
    gen = Generator(ctx)
    root = gen.generate(prog, (TRUE, QName('P')), (TRUE, QId()))
    (loop,) = loop_tot(root)
    assert loop['pre'] == inv, loop['pre']
    assert set(statuses(root)) == {'checked'}, statuses(root)


def test_nested_in_termination_premise():
    gen, root = nested('2 - j')
    outer = loop_tot(root)[0]
    zo = bound_var(outer)
    # in the invariant premise the inner loop keeps its own invariant
    (inner_inv,) = loop_tot(outer['kids'][0])
    assert inner_inv['pre'] == (parse_expr(INNER_INV), QName('P')), inner_inv['pre']
    # in the termination premise it keeps I and the fact 10 − (i + 1) < z of the outer premise, which j := j + 1 cannot change
    (inner_term,) = loop_tot(outer['kids'][1])
    fact = Bin('<', parse_expr('10 - (i + 1)'), Var(zo))
    assert inner_term['pre'] == (conj(parse_expr(INNER_INV), fact), QId()), inner_term['pre']
    assert len({zo, bound_var(inner_inv), bound_var(inner_term)}) == 3
    assert set(statuses(root)) == {'checked'}, statuses(root)


def premise_parts(root):
    """The quantum parts of all nodes and entailments inside the termination premises of root."""
    parts = []

    def walk(node, inside):
        if inside:
            sides = ('lhs', 'rhs') if node.get('entail') else ('pre', 'post')
            parts.extend(node[side][1] for side in sides)
        for i, kid in enumerate(node['kids']):
            walk(kid, inside or (node['rule'] == 'Loop-tot' and i == 1))

    walk(root, False)
    return parts


def changing_inner(guard, outer_phi, inner_phi):
    """i := i + j puts j into the postcondition 2 ∸ (i + j) < z of the inner loop, and the inner loop assigns j."""
    ctx = Context(qubits=['q'], cvars={'i': (0, 3), 'j': (0, 1)}, gates={}, meas={}, preds={'A': sp.eye(2) / 2},
                  params=[])
    prog = parse_program(f'i := 0; while {guard} do j := 0; while j < 1 do j := j + 1 od; i := i + j od')
    outer, inner = loops(prog)
    outer.invariant, outer.rank = (parse_expr(outer_phi), QName('A')), parse_expr('2 - i')
    inner.invariant, inner.rank = (parse_expr(inner_phi), QName('A')), parse_expr('1 - j')
    return Generator(ctx).generate(prog, (TRUE, QName('A')), (TRUE, QName('A')))


def test_termination_premise_holds_only_identity():
    # the inner loop changes a fact of the premise: it keeps I and the user's classical invariant, which cannot
    # mention z, so the postcondition of the premise is still not derived
    root = changing_inner('i < 2', 'i <= 2', 'i <= 1 and j <= 1')
    parts = premise_parts(root)
    assert parts and all(Q.is_identity(a) for a in parts), parts
    assert statuses(root).count('fails') == 1, statuses(root)
    # a loop body that never runs: every verification condition is checked, and the premise still holds only I
    root = changing_inner('i < 0', 'i = 0', 'i < 0')
    assert set(statuses(root)) == {'checked'}, statuses(root)
    parts = premise_parts(root)
    assert parts and all(Q.is_identity(a) for a in parts), parts


# ---------------------------------------------------------------- hardening of the checker (2026-12-01)
# These tests reach new names through the module (Q.domain_violations, Q.POW_MAX, Q.classify_matrix,
# Q.IllegalMatrixError), so this file still imports, and the older tests still run, on a qhlgen without them.

import io  # noqa: E402
from contextlib import redirect_stdout  # noqa: E402

import numpy as np  # noqa: E402

import qhlgen as Q  # noqa: E402

P0, P1 = sp.Matrix([[1, 0], [0, 0]]), sp.Matrix([[0, 0], [0, 1]])


def program(cvars, src, meas=None):
    ctx = Context(qubits=['q'], cvars=cvars, gates={}, meas=meas or {}, preds={'P': P}, params=[])
    return ctx, parse_program(src)


def stmt_at(prog, line):
    """The (non-sequence) statement that starts on this line."""
    found = []

    def walk(s):
        if isinstance(s, Q.Seq):
            for t in s.items:
                walk(t)
            return
        if s.line == line:
            found.append(s)
        if isinstance(s, Q.If):
            walk(s.s1)
            walk(s.s0)
        if isinstance(s, Q.While):
            walk(s.body)
    walk(prog)
    return found[0]


# A. Value analysis: a fixpoint over the environments at each loop head, with no pass limit. A value outside the
# declared domain is recorded with its statement and the environment is dropped, so a runaway loop stops.

def test_domains_bit_assignment():
    ctx, prog = program({'m': 'bit'}, 'm := 2')
    assert Q.check_domains(ctx, prog) == ['m can be 2, outside its declared range 0..1'], Q.check_domains(ctx, prog)
    assert [(x, v, s.line) for x, v, s in Q.domain_violations(ctx, prog)] == [('m', 2, 1)]


def test_domains_more_than_sixty_passes():
    src = 'x := 0;\nwhile x < 61 do\n  x := x + 1\nod'
    ctx, prog = program({'x': (0, 60)}, src)  # the 61st assignment gives 61
    assert Q.check_domains(ctx, prog) == ['x can be 61, outside its declared range 0..60'], Q.check_domains(ctx, prog)
    assert [(x, v, s.line) for x, v, s in Q.domain_violations(ctx, prog)] == [('x', 61, 3)]
    ctx, prog = program({'x': (0, 61)}, src)
    assert Q.check_domains(ctx, prog) == []


def test_domains_runaway_loop_stops():
    ctx, prog = program({'x': (0, 5)}, 'x := 0;\nwhile true do\n  x := x + 1\nod')
    assert Q.check_domains(ctx, prog) == ['x can be 6, outside its declared range 0..5'], Q.check_domains(ctx, prog)
    # an untracked counter (nat) keeps its test open both ways; the bounded one still stops at its first escape. The
    # true side remembers the guard n > 0, so n - 1 stays a nat (2026-12-02: nat assignments are checked, and facts
    # from guards are kept; between the two changes this listed a "cannot show" for n as well)
    ctx, prog = program({'x': (0, 3), 'n': 'nat'}, 'x := 0;\nwhile n > 0 do\n  x := x + 1;\n  n := n - 1\nod')
    assert Q.check_domains(ctx, prog) == ['x can be 4, outside its declared range 0..3'], Q.check_domains(ctx, prog)


def test_domains_measured_bit():
    three = [P0, P1, sp.zeros(2)]
    ctx, prog = program({'m': 'bit'}, 'm := M[q]', meas={'M': three})  # outcome 2 does not fit a bit
    assert Q.check_domains(ctx, prog) == ['m can be 2, outside its declared range 0..1'], Q.check_domains(ctx, prog)
    # a bit set by an assignment is known: the then-branch cannot run, so x := 5 is never reached
    ctx, prog = program({'m': 'bit', 'x': (0, 1)}, 'm := 1;\nif m = 0 then\n  x := 5\nelse\n  skip\nfi')
    assert Q.check_domains(ctx, prog) == [], Q.check_domains(ctx, prog)
    # a measured bit takes each outcome, and each branch sees only its own
    src = 'm := M[q];\nif m = 1 then\n  x := 5\nelse\n  x := m\nfi'
    ctx, prog = program({'m': 'bit', 'x': (0, 1)}, src, meas={'M': [P0, P1]})
    assert Q.check_domains(ctx, prog) == ['x can be 5, outside its declared range 0..1'], Q.check_domains(ctx, prog)
    at = Q.reach(ctx, prog)
    assert at[id(stmt_at(prog, 5))] == {(('m', 0),)}, at[id(stmt_at(prog, 5))]
    assert at[id(stmt_at(prog, 3))] == {(('m', 1),)}, at[id(stmt_at(prog, 3))]


# B. Powers in Z3: a variable exponent is encoded exactly once 0 ≤ e ≤ POW_MAX is proved from the hypotheses of the
# entailment (its left side and the declared domains); otherwise the condition is a hole, never a fabricated value.

def test_pow_large_exponent():
    ctx = context({'n': 'nat'})
    st, note = Q.check_classical(ctx, parse_expr('n = 31'), parse_expr('2 ^ n = 2147483648'))
    assert st == 'proved', (st, note)
    st, note = Q.check_classical(ctx, parse_expr('n = 31'), parse_expr('2 ^ n = 2147483647'))
    assert st == 'fails' and 'n=31' in note, (st, note)


def test_pow_unbounded_exponent_is_hole():
    ctx = context({'n': 'nat'})
    st, note = Q.check_classical(ctx, TRUE, parse_expr('2 ^ n >= 1'))
    assert st == 'hole' and f'exponent n not shown to lie in 0..{getattr(Q, "POW_MAX", "?")}' in note, (st, note)
    # possibly negative: the lower bound 0 is part of the proof
    ctx = context({'c': (-2, 3)})
    st, note = Q.check_classical(ctx, TRUE, parse_expr('2 ^ c >= 1'))
    assert st == 'hole' and 'exponent c not shown' in note, (st, note)
    assert Q.check_classical(ctx, parse_expr('c >= 0'), parse_expr('2 ^ c >= 1'))[0] == 'proved'
    # in a quantum entailment: no classical state satisfies 2^n = 0, so a comparison there must not be reported
    # as failing (with an unconstrained power it was: n = 31, 2^n = 0, and I ≤ P fails)
    ctx = Context(qubits=['q'], cvars={'x': 'bit', 'n': 'nat'}, gates={}, meas={},
                  preds={'J': lambda x: P0 if x == 0 else P1}, params=[])
    st, note = Q.check_quantum(ctx, parse_expr('x = 0 and 2 ^ n = 0'), QId(), QName('J', (Var('x'),)))
    assert st == 'hole' and 'exponent n not shown' in note, (st, note)


def test_pow_expression_exponent():
    ctx = context({'c': (0, 3)})
    assert Q.check_classical(ctx, TRUE, parse_expr('2 ^ (c + 1) <= 16')) == ('proved', 'Z3')
    st, note = Q.check_classical(ctx, TRUE, parse_expr('2 ^ (c + 1) <= 8'))
    assert st == 'fails' and 'c=3' in note, (st, note)
    # the exponent bound may come from the left side; a power there is used once its exponent is in range
    ctx = context({'n': 'nat'})
    assert Q.check_classical(ctx, parse_expr('n <= 40 and 2 ^ n = 8'), parse_expr('n = 3'))[0] == 'proved'


# C. Matrix legality: every named predicate is classified as proved legal (Hermitian and positive semidefinite),
# found illegal (generation stops), or unknown (the checks run as before, with a note on the payload).

def generate_with(preds, pre, post, sampler=None):
    ctx = Context(qubits=['q'], cvars={}, gates={}, meas={}, preds=preds, params=[], sampler=sampler, samples=4)
    prog = parse_program('skip')
    gen = Generator(ctx)
    out = io.StringIO()
    with redirect_stdout(out):
        root = gen.generate(prog, (TRUE, QName(pre)), (TRUE, QName(post)))
    return gen, prog, root, out.getvalue()


def expect_illegal(preds, pre, post, words, sampler=None):
    try:
        gen, prog, root, _ = generate_with(preds, pre, post, sampler)
    except getattr(Q, 'IllegalMatrixError', ()) as e:
        for w in words:
            assert w in str(e), str(e)
    else:
        raise AssertionError(f'illegal predicate accepted: {[(n["status"], n["note"]) for n in find(root, lambda n: n.get("entail"))]}')


def test_matrix_non_hermitian_raises():
    N = sp.Matrix([[0, 1], [0, 0]])  # nilpotent: tr(N) = tr(N²) = 0, so the projector rule's identities hold trivially
    expect_illegal({'N': N, 'I': sp.eye(2)}, 'N', 'I', ['N', 'not Hermitian'])
    expect_illegal({'N': lambda S: np.array([[0, 1], [0, 0]], dtype=complex), 'I': lambda S: np.eye(2)}, 'N', 'I',
                   ['N', 'not Hermitian'], sampler=lambda rng: {})


def test_matrix_hermitian_not_psd():
    c = Q.classify_matrix(sp.diag(1, -1))
    assert (c.hermitian, c.psd) == ('proved', 'illegal'), c
    expect_illegal({'D': sp.diag(1, -1), 'I': sp.eye(2)}, 'D', 'I', ['D', 'not positive semidefinite'])


def test_matrix_projector_proved():
    plus = sp.Matrix([1, 1]) / sp.sqrt(2)
    c = Q.classify_matrix(plus * plus.H)
    assert (c.hermitian, c.psd) == ('proved', 'proved'), c
    c0, c1 = sp.symbols('c0 c1')
    psi = sp.Matrix([c0, c1])
    c = Q.classify_matrix(psi * psi.H, normalized=((c0, c1),))  # c·P with c = |c0|² + |c1|², 1 for a state
    assert (c.hermitian, c.psd, c.upper) == ('proved', 'proved', 'proved'), c
    c = Q.classify_matrix(psi * psi.H)  # without the declaration c0 and c1 are any numbers, and c can exceed 1
    assert c.upper == 'illegal' and 'not at most I' in c.detail, c
    # the projector rule proves |+><+| ≤ I exactly, with no note
    gen, prog, root, printed = generate_with({'Plus': plus * plus.H, 'I': sp.eye(2)}, 'Plus', 'I')
    assert statuses(root) == ['checked'], statuses(root)
    assert payload(gen, root, prog, 'skip', 't').get('matrixNotes') == [] and 'warning' not in printed


def test_matrix_unknown_is_noted():
    c0 = sp.Symbol('c0')
    n = c0 * sp.conjugate(c0)
    D = sp.diag(n / (1 + n), 1)  # between 0 and I, but neither a projector multiple nor a constant
    c = Q.classify_matrix(D)
    assert (c.hermitian, c.psd, c.upper) == ('proved', 'numeric', 'numeric'), c
    gen, prog, root, printed = generate_with({'D': D, 'One': sp.eye(2)}, 'D', 'One')
    notes = payload(gen, root, prog, 'skip', 't')['matrixNotes']
    assert len(notes) == 1 and notes[0].startswith('Predicate D:') and 'numeric' in notes[0], notes
    assert printed.count('warning:') == 1 and 'D' in printed, printed
    # numeric context: evidence from the samples the checker draws
    gen, prog, root, printed = generate_with({'A': lambda S: np.diag([1.0, 0.0]), 'I': lambda S: np.eye(2)}, 'A', 'I',
                                             sampler=lambda rng: {})
    notes = payload(gen, root, prog, 'skip', 't')['matrixNotes']
    assert [n.split(':')[0] for n in notes] == ['Predicate A', 'Predicate I'], notes


def test_matrix_classified_once_per_content():
    """Runs on one reused context (the notebook re-runs derive) classify each matrix once; a matrix changed under the
    same name, by assignment or in place, is classified again, and every run reports what a fresh one would."""
    seen, classify = [], Q.classify_matrix

    def counting(m, *args, **kw):
        seen.append(sp.ImmutableMatrix(m))
        return classify(m, *args, **kw)

    def run(ctx):
        out = io.StringIO()
        with redirect_stdout(out):
            gen, prog = Generator(ctx), parse_program('skip')
            root = gen.generate(prog, (TRUE, QName('A')), (TRUE, QName('F', (Q.Num(1),))))
        return statuses(root), payload(gen, root, prog, 'skip', 't')['matrixNotes'], out.getvalue()

    plus = sp.Matrix([1, 1]) / sp.sqrt(2)
    c0 = sp.Symbol('c0')
    D = sp.diag(c0 * sp.conjugate(c0) / (1 + c0 * sp.conjugate(c0)), 1)  # legal, but only on numeric evidence: a warning and a note in every run
    Q.classify_matrix = counting
    try:
        ctx = Context(qubits=['q'], cvars={}, gates={}, meas={}, params=[],
                      preds={'A': plus * plus.H, 'D': D, 'F': lambda k: sp.diag(1, k)})
        cold = run(ctx)
        assert cold[0] == ['checked'] and len(cold[1]) == 1 and cold[2].count('warning:') == 1, cold
        assert sorted(map(str, seen)) == sorted(map(str, [plus * plus.H, D, sp.eye(2)])), seen
        assert run(ctx) == cold and len(seen) == 3, seen  # the warm run classifies nothing and reports the same
        ctx.preds['A'] = A = sp.Matrix([[0, 0], [0, 1]])  # a new matrix under the same name
        run(ctx)
        assert len(seen) == 4 and seen[-1] == A, seen
        A[1, 1] = sp.Rational(1, 2)  # changed in place
        run(ctx)
        assert len(seen) == 5 and seen[-1] == sp.diag(0, sp.Rational(1, 2)), seen
        ctx.preds['A'] = sp.diag(1, -1)  # illegal: every run stops, the warm one from the cache
        for _ in range(2):
            try:
                run(ctx)
            except Q.IllegalMatrixError as e:
                assert 'A is' in str(e) and 'not positive semidefinite' in str(e), str(e)
            else:
                raise AssertionError('illegal predicate accepted')
        assert len(seen) == 6, seen
    finally:
        Q.classify_matrix = classify


def test_projector_rule_needs_positive_b():
    a = sp.Matrix([[1, 0], [0, 0]])
    b = sp.diag(1, -1)  # B·A = A, but B is not positive, so A ≤ B is false
    assert Q._projector_rule(a, sp.eye(2), b_positive=True)
    assert not Q._projector_rule(a, b, b_positive=False)


# F. Legality of gates and measurements: a gate must be unitary and a measurement complete. Each is proved, found
# illegal (generation stops), or noted, like a named predicate.

I2 = sp.eye(2)


def generate_ops(src, gates, meas, preds, pre, post, qubits=('q',), cvars=None, sampler=None):
    ctx = Context(qubits=list(qubits), cvars=cvars or {}, gates=gates, meas=meas, preds=preds, params=[], sampler=sampler,
                  samples=4)
    prog = parse_program(src)
    gen = Generator(ctx)
    out = io.StringIO()
    with redirect_stdout(out):
        root = gen.generate(prog, pre, post)
    return gen, prog, root, out.getvalue()


def expect_illegal_op(words, *args, **kw):
    try:
        gen, prog, root, _ = generate_ops(*args, **kw)
    except getattr(Q, 'IllegalMatrixError', ()) as e:
        for w in words:
            assert w in str(e), str(e)
    else:
        raise AssertionError(f'illegal gate or measurement accepted: {[(n["status"], n["note"]) for n in find(root, lambda n: n.get("entail"))]}')


def test_gate_not_unitary_raises():
    spec = dict(preds={'I': I2}, pre=(TRUE, QName('I')), post=(TRUE, QName('I')))
    expect_illegal_op(['gate U', 'not unitary', 'entry (0, 1) of U†U is 1 instead of 0'], 'U[q]',
                      {'U': sp.Matrix([[1, 1], [0, 1]])}, {}, **spec)
    t = sp.Symbol('t')  # not declared real: at a complex value |e^{it}| ≠ 1
    expect_illegal_op(['gate R', 'not unitary', ' at t=', 'not declared real'], 'R[q]', {'R': sp.diag(1, sp.exp(sp.I * t))},
                      {}, **spec)
    # a gate family: G(1) is unitary, G(2) is not, and only G(2) is named
    expect_illegal_op(['gate G(2)', 'not unitary'], 'G(2)[q]', {'G': lambda l: sp.diag(1, l)}, {}, **spec)
    # numeric context: tested on the samples the checks draw
    expect_illegal_op(['gate G', 'not unitary', 'on a random sample'], 'G[q]',
                      {'G': lambda S: np.diag([1.0, S['x']])}, {}, preds={'I': lambda S: np.eye(2)},
                      pre=(TRUE, QName('I')), post=(TRUE, QName('I')), sampler=lambda rng: {'x': rng.uniform(2, 3)})


def test_measurement_incomplete_raises():
    expect_illegal_op(['measurement M', 'not complete', 'entry (1, 1) of Σ M_i†M_i is 0 instead of 1'], 'm := M[q]', {},
                      {'M': [P0]}, {'I': I2}, (TRUE, QName('I')), (TRUE, QName('I')), cvars={'m': 'bit'})
    half = lambda S: np.diag([0.0, 0.5])  # noqa: E731
    expect_illegal_op(['measurement M', 'not complete'], 'm := M[q]', {}, {'M': [lambda S: np.diag([1.0, 0.0]), half]},
                      {'I': lambda S: np.eye(2)}, (TRUE, QName('I')), (TRUE, QName('I')), cvars={'m': 'bit'},
                      sampler=lambda rng: {})


def test_gate_measurement_proved():
    th = sp.Symbol('theta', real=True)
    ry = sp.Matrix([[sp.cos(th / 2), -sp.sin(th / 2)], [sp.sin(th / 2), sp.cos(th / 2)]])
    assert Q.classify_gate(ry).status == 'proved', Q.classify_gate(ry)
    assert Q.classify_measurement([P0, P1]).status == 'proved'
    cr = lambda l: sp.diag(1, 1, 1, sp.exp(2 * sp.pi * sp.I / 2 ** l))  # noqa: E731
    src = 'l := 2;\nRY[q];\nCR(l)[q, p];\nm := M[q]'
    gen, prog, root, printed = generate_ops(src, {'RY': ry, 'CR': cr}, {'M': [P0, P1]}, {'I': sp.eye(4)},
                                            (TRUE, QName('I')), (TRUE, QName('I')), qubits=('q', 'p'),
                                            cvars={'l': (2, 3), 'm': 'bit'})
    assert set(statuses(root)) == {'checked'}, statuses(root)
    legal = gen.ctx.legal
    for key in (('gate', 'RY', ()), ('gate', 'CR', (2,)), ('measurement', 'M', ())):
        assert legal[key].status == 'proved', (key, legal.get(key))
    assert payload(gen, root, prog, src, 't')['matrixNotes'] == [] and 'warning' not in printed, printed


def test_gate_tested_is_noted():
    def rot(S):
        c, s = np.cos(S['t']), np.sin(S['t'])
        return np.array([[c, -s], [s, c]])
    src = 'G[q];\nX[q];\nm := M[q]'
    gates = {'G': rot, 'X': np.array([[0.0, 1.0], [1.0, 0.0]])}
    meas = {'M': [lambda S: np.diag([1.0, 0.0]), lambda S: np.diag([0.0, 1.0])]}
    gen, prog, root, printed = generate_ops(src, gates, meas, {'I': lambda S: np.eye(2)}, (TRUE, QName('I')),
                                            (TRUE, QName('I')), cvars={'m': 'bit'},
                                            sampler=lambda rng: {'t': rng.uniform(0, 6)})
    notes = payload(gen, root, prog, src, 't')['matrixNotes']
    heads = {n.split(':')[0]: n for n in notes}
    assert set(heads) == {'Predicate I', 'Gate G', 'Gate X', 'Measurement M'}, notes
    assert 'unitary only tested on random samples' in heads['Gate G'], heads['Gate G']
    assert 'unitary only tested in floating point' in heads['Gate X'], heads['Gate X']
    assert 'complete only tested on random samples' in heads['Measurement M'], heads['Measurement M']
    for w in ('warning: gate G:', 'warning: gate X:', 'warning: measurement M:'):
        assert w in printed, printed


# G. The projector rule's mark: checked when A = A† and B ≥ 0 are proved, tested when one rests on numeric evidence.

def test_projector_rule_marks():
    c0 = sp.Symbol('c0')
    numeric_b = sp.diag(1, c0 * sp.conjugate(c0) / (1 + c0 * sp.conjugate(c0)))  # an effect, but only on numeric evidence; B·P0 = P0
    gen, prog, root, printed = generate_with({'A': P0, 'B': numeric_b}, 'A', 'B')
    (ent,) = find(root, lambda n: n.get('entail'))
    assert ent['status'] == 'tested', (ent['status'], ent['note'])
    assert 'c times a projector' in ent['note'] and 'B ≥ 0' in ent['note'] and 'numeric' in ent['note'], ent['note']
    assert Q._projector_rule(P0, numeric_b, b_positive='numeric') == 'numeric'
    proved_b = sp.diag(1, sp.Rational(1, 2))  # positive by SymPy's Cholesky test
    gen, prog, root, printed = generate_with({'A': P0, 'B': proved_b}, 'A', 'B')
    (ent,) = find(root, lambda n: n.get('entail'))
    assert ent['status'] == 'checked' and 'c times a projector' in ent['note'], (ent['status'], ent['note'])
    assert Q._projector_rule(P0, proved_b, b_positive='proved') == 'proved'


# H. The quantum pre-test: a constant difference matrix is evaluated once, one with symbols at ctx.samples values.

def pretest(d):
    """(result of _psd_counterexample on a fresh context, calls of mpmath.eighe, whether ctx.rng advanced)."""
    import mpmath
    ctx = Context(qubits=['q'], cvars={}, gates={}, meas={}, preds={}, params=[])
    calls, eighe = [], mpmath.eighe
    mpmath.eighe = lambda *a, **k: (calls.append(1), eighe(*a, **k))[1]
    try:
        state = ctx.rng.getstate()
        out = Q._psd_counterexample(ctx, d)
    finally:
        mpmath.eighe = eighe
    assert ctx.samples == 12
    return out, len(calls), ctx.rng.getstate() != state


def test_pretest_constant_once():
    assert pretest(sp.diag(1, 2)) == (None, 1, False), pretest(sp.diag(1, 2))
    assert pretest(sp.diag(1, -1)) == ('', 1, False), pretest(sp.diag(1, -1))  # a counterexample with no values


def test_pretest_symbolic_samples():
    th, c0 = sp.Symbol('theta', real=True), sp.Symbol('c0')
    assert pretest(sp.diag(c0 * sp.conjugate(c0), 1)) == (None, 12, True)
    assert pretest(sp.diag(sp.cos(th), 1)) == ('theta=2.03', 1, True)
    assert pretest(sp.Matrix([[1, c0], [sp.conjugate(c0), 1]])) == ('c0=1.1+0.42j', 4, True)


# D. Measurement events: one per execution of a measurement, keyed by line and by the outcomes before it.

from simulate import Simulator, states_payload  # noqa: E402

E0, E1 = sp.Matrix([1, 0]), sp.Matrix([0, 1])
HAD = sp.Matrix([[1, 1], [1, -1]]) / sp.sqrt(2)
ROT = sp.Matrix([[sp.Rational(1, 2), -sp.sqrt(3) / 2], [sp.sqrt(3) / 2, sp.Rational(1, 2)]])  # |0⟩ ↦ |0⟩/2 + √3|1⟩/2


def simulate(qubits, cvars, gates, src, vec, max_iters=3):
    ctx = Context(qubits=qubits, cvars=cvars, gates=gates, meas={'M': [P0, P1]}, preds={}, params=[])
    prog = parse_program(src)
    sim = Simulator(ctx, names=[('|0⟩', E0), ('|1⟩', E1)], max_iters=max_iters)
    sim.run(prog, {}, vec)
    states, evo, probs = states_payload(sim, ctx, prog)
    return states, probs


def test_events_same_gate_two_lines():
    src = 'H[a];\nm := M[a];\nR[b];\nn := M[b]'
    states, probs = simulate(['a', 'b'], {'m': 'bit', 'n': 'bit'}, {'H': HAD, 'R': ROT}, src, sp.kronecker_product(E0, E0))
    assert sorted(probs) == ['2', '4'], probs
    assert probs['2'][''] == {'x': 'm', 'meas': 'M', 'qs': ['a'], 'env': {}, 'p': ['1/2', '1/2'], 'pn': [0.5, 0.5]}, probs['2']
    for k in ('2:m=0', '2:m=1'):  # after either outcome of line 2, line 4 has its own probabilities
        ev = probs['4'][k]
        assert (ev['meas'], ev['p'], ev['pn']) == ('M', ['1/4', '3/4'], [0.25, 0.75]), ev
        assert ev['env'] == {'m': int(k[-1])}, ev
    assert probs['2']['']['p'] != probs['4']['2:m=0']['p']


def test_events_loop_passes():
    src = 'l := 0;\nwhile l < 2 do\n  q := |0>;\n  G(l)[q];\n  m := M[q];\n  l := l + 1\nod'
    states, probs = simulate(['q'], {'l': (0, 2), 'm': 'bit'}, {'G': lambda l: HAD if l == 0 else ROT}, src, E0)
    evs = probs['5']
    assert list(evs) == ['', '5:m=0', '5:m=1'], list(evs)
    assert (evs['']['env'], evs['']['p']) == ({'l': 0}, ['1/2', '1/2']), evs['']
    for k, m in (('5:m=0', 0), ('5:m=1', 1)):
        assert (evs[k]['env'], evs[k]['p']) == ({'l': 1, 'm': m}, ['1/4', '3/4']), evs[k]
    assert evs['']['pn'] != evs['5:m=0']['pn']
    # the loop exit and the postcondition keep the four histories apart (before: one entry per last outcome)
    for key in ('7', 'post'):
        brs = states[key]['branches']
        assert [b['path'] for b in brs] == ['5:m=0 5:m=0', '5:m=0 5:m=1', '5:m=1 5:m=0', '5:m=1 5:m=1'], brs
        assert [b['label'] for b in brs] == ['m=0, m=0', 'm=0, m=1', 'm=1, m=0', 'm=1, m=1'], brs
        assert [b['m'] for b in brs] == [0, 1, 0, 1] and [b['q'] for b in brs] == ['|0⟩', '|1⟩', '|0⟩', '|1⟩'], brs
    # the gate's second pass differs from the first: one byEnv row per pass and history
    rows = states['byEnv']['4']
    assert [(r['env'], r.get('path')) for r in rows] == [({'l': 0}, None), ({'l': 1, 'm': 0}, '5:m=0'),
                                                         ({'l': 1, 'm': 1}, '5:m=1')], rows


def test_events_two_variables():
    vec = (sp.kronecker_product(E0, E0) + sp.kronecker_product(E0, E1) + sp.kronecker_product(E1, E0)) / sp.sqrt(3)
    states, probs = simulate(['a', 'b'], {'m': 'bit', 'n': 'bit'}, {}, 'm := M[a];\nn := M[b]', vec)
    assert probs['1'][''] ['p'] == ['2/3', '1/3'], probs['1']
    assert probs['2']['1:m=0']['p'] == ['1/2', '1/2'], probs['2']
    assert (probs['2']['1:m=1']['p'], probs['2']['1:m=1']['pn']) == (['1', '0'], [1.0, 0.0]), probs['2']
    assert probs['2']['1:m=0']['p'] != probs['2']['1:m=1']['p']
    brs = states['2']['branches']  # both variables label the routes; m is the last outcome
    assert [(b['label'], b['path'], b['m']) for b in brs] == [('m=0, n=0', '1:m=0 2:n=0', 0), ('m=0, n=1', '1:m=0 2:n=1', 1),
                                                              ('m=1, n=0', '1:m=1 2:n=0', 0)], brs


# E. Reset with a classical subscript: q[l] := |0⟩ resets the qubit that l names in each classical state.

def zeros_up_to(l):
    """Z(l) = |0⟩⟨0| on q[1] … q[l] and I on the rest."""
    out = sp.Matrix([[1]])
    for i in (1, 2, 3):
        out = sp.kronecker_product(out, P0 if i <= l else sp.eye(2))
    return out


def test_init_dynamic_subscript():
    from sessions import declare, session_types
    src = 'l := 0;\nwhile l < 3 do\n  l := l + 1;\n  q[l] := |0>\nod'
    qubits = ['q[1]', 'q[2]', 'q[3]']
    ctx = Context(qubits=qubits, cvars={'l': (0, 3)}, gates={}, meas={},
                  preds={'Z': zeros_up_to, 'Zero': zeros_up_to(3)}, params=[])
    prog = parse_program(src)
    init = stmt_at(prog, 4)
    assert isinstance(init, Q.Init) and init.q == Q.QRef('q', Var('l')), init
    assert Q.pshow(init, False) == 'q[l] := |0⟩'
    w = loops(prog)[0]
    w.invariant = (parse_expr('0 <= l and l <= 3'), QName('Z', (Var('l'),)))
    w.rank = parse_expr('3 - l')
    gen = Generator(ctx)
    root = gen.generate(prog, (TRUE, QId()), (parse_expr('l = 3'), QName('Zero')))
    assert set(statuses(root)) == {'checked'} and len(statuses(root)) == 5, statuses(root)
    # going back over l := l + 1 substitutes into the subscript of F_B, as into a gate's
    (ass,) = [n for n in find(loop_tot(root)[0]['kids'][0], lambda n: n['rule'] == 'Ass')]
    fb = ass['pre'][1]
    assert fb == Q.FB(Q.QRef('q', parse_expr('l + 1')), QName('Z', (parse_expr('l + 1'),))), fb
    assert Q.qshow(fb, False) == 'F_B[q[l + 1]](Z(l + 1))', Q.qshow(fb, False)
    # the value analysis and the viewer's program: the reset may touch every q[i], resolved by l in a run
    assert Q.may_touch(ctx, prog)[id(init)] == qubits
    data = payload(gen, root, prog, src, 't')
    js = data['program']['items'][1]['body']['items'][1]
    assert (js['kind'], js['qs'], js['dyn'], js['may']) == ('init', ['q[l]'], True, qubits), js
    assert js['refs'] == [{'arr': 'q', 'idx': {'t': 'var', 'n': 'l'}}], js['refs']
    # session types and simulation: each pass resets the qubit that l names then
    u0, u1 = sp.symbols('u0 u1')
    plus = sp.Matrix([1, 1]) / sp.sqrt(2)
    sim = Simulator(ctx, names=[('|0⟩', E0), ('|1⟩', E1), ('|+⟩', plus), ('any', sp.Matrix([u0, u1]))])
    vec = sp.kronecker_product(sp.kronecker_product(E1, plus), sp.Matrix([u0, u1]))
    sim.run(prog, {}, vec)
    states, _evo, probs = states_payload(sim, ctx, prog)
    assert probs == {}
    assert states['pre'] == {'q[1]': '|1⟩', 'q[2]': '|+⟩', 'q[3]': 'any'}, states['pre']
    assert states['4'] == {'q[1]': '|0⟩', 'q[2]': '|+⟩', 'q[3]': 'any'}, states['4']  # the first pass, l = 1
    assert [(r['env'], r['q[1]'], r['q[2]'], r['q[3]']) for r in states['byEnv']['4']] == [
        ({'l': 1}, '|0⟩', '|+⟩', 'any'), ({'l': 2}, '|0⟩', '|0⟩', 'any'), ({'l': 3}, '|0⟩', '|0⟩', '|0⟩')], states['byEnv']['4']
    assert states['post'] == {'q[1]': '|0⟩', 'q[2]': '|0⟩', 'q[3]': '|0⟩'}, states['post']
    types = session_types(ctx, prog, declare(ctx, ('Nor', {'q[1]': 1}), ('Had', {'q[2]': 0}), ('CH', 'q[3]')), sim=sim)
    passes = types['byEnv']['4']
    assert [(p['env'], p['why']) for p in passes] == [({'l': i}, [f'q[{i}] is reset to |0⟩: it leaves its session as Nor(0)'])
                                                       for i in (1, 2, 3)], passes
    assert passes[2]['gamma'] == [[[q], 'Nor', '0'] for q in qubits], passes[2]
    assert types['rows']['post']['gamma'] == [[[q], 'Nor', '0'] for q in qubits], types['rows']['post']
    assert types['check']['conservative'] == 0 and types['check']['agree'] == len(types['check']['rows'])


def test_parse_subscripted_targets():
    s = parse_program('q[l + 1] := |0>')
    assert isinstance(s, Q.Init) and s.q == Q.QRef('q', parse_expr('l + 1')), s
    assert parse_program('q[2] := |0>').q == 'q[2]'
    g = parse_program('H[q[l]]')
    assert isinstance(g, Q.Unitary) and g.qs == (Q.QRef('q', Var('l')),), g
    m = parse_program('m := M[q[l]]')
    assert isinstance(m, Q.Measure) and m.x == 'm', m
    try:
        parse_program('q[l] := 5')
    except SyntaxError as e:
        assert 'only a qubit' in str(e), str(e)
    else:
        raise AssertionError('q[l] := 5 parsed')


HARDENING = [test_domains_bit_assignment, test_domains_more_than_sixty_passes, test_domains_runaway_loop_stops,
             test_domains_measured_bit, test_pow_large_exponent, test_pow_unbounded_exponent_is_hole,
             test_pow_expression_exponent, test_matrix_non_hermitian_raises, test_matrix_hermitian_not_psd,
             test_matrix_projector_proved, test_matrix_unknown_is_noted, test_matrix_classified_once_per_content,
             test_projector_rule_needs_positive_b, test_gate_not_unitary_raises, test_measurement_incomplete_raises,
             test_gate_measurement_proved, test_gate_tested_is_noted, test_projector_rule_marks,
             test_pretest_constant_once, test_pretest_symbolic_samples,
             test_events_same_gate_two_lines, test_events_loop_passes, test_events_two_variables,
             test_init_dynamic_subscript, test_parse_subscripted_targets]


if __name__ == '__main__':
    test_nested_wrong_rank()
    test_sequential_loops()
    test_fresh_name_avoids_used_names()
    test_top_level_identity_post()
    test_nested_in_termination_premise()
    test_termination_premise_holds_only_identity()
    for t in HARDENING:
        t()
    print('ok')
