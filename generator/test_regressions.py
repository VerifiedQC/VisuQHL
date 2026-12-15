"""Regression tests of the generator, the simulator and the locus analysis. Run this file with the generator's
Python environment."""
import unittest
import random
import re
import warnings
from unittest.mock import patch

import numpy as np
import sympy as sp

import qhlgen as q
import qhlview
from sessions import declare, session_types
from simulate import Simulator, states_payload


P0, P1 = sp.diag(1, 0), sp.diag(0, 1)
X = sp.Matrix([[0, 1], [1, 0]])


def context(**kwargs):
    return q.Context(**dict(dict(qubits=['q'], cvars={}, gates={}, meas={}, preds={}, params=[]), **kwargs))


def derive(ctx, source, pre, post):
    return q.Generator(ctx).generate(q.parse_program(source), pre, post)


class RangeTests(unittest.TestCase):
    def test_input_bit_overflow_cannot_prove_nontermination(self):
        ctx = context(cvars={'x': 'bit', 'y': 'bit'})
        prog = q.parse_program('x := y + 1; while x = 2 do skip od')
        loop = q.loops(prog)[0]
        loop.invariant, loop.rank = (q.TRUE, q.QId()), q.Num(1)
        with self.assertRaisesRegex(q.RangeError, 'x can be 2'):
            q.Generator(ctx).generate(prog, (q.TRUE, q.QId()), (q.TRUE, q.QId()))

    def test_input_range_and_guard_are_respected(self):
        ctx = context(cvars={'x': 'bit', 'y': 'bit'})
        prog = q.parse_program('if y = 0 then x := y + 1 else x := y fi')
        self.assertEqual(q.check_domains(ctx, prog), [])
        prog = q.parse_program('x := y; if x = y then skip else x := 2 fi')
        self.assertEqual(q.check_domains(ctx, prog), [])

    def test_unbounded_rhs_is_not_assumed_in_range(self):
        ctx = context(cvars={'x': 'bit', 'n': 'nat'})
        with self.assertRaises(q.RangeError):
            derive(ctx, 'x := n + 2', (q.TRUE, q.QId()), (q.TRUE, q.QId()))

    def test_unbounded_rhs_with_provable_range(self):
        ctx = context(cvars={'x': 'bit', 'n': 'nat'})
        self.assertEqual(q.check_domains(ctx, q.parse_program('x := n - n')), [])

    def test_mutated_untracked_variable_cannot_reuse_its_input_domain(self):
        ctx = context(cvars={'x': 'bit', 'n': 'nat'})
        with self.assertRaises(q.RangeError):
            derive(ctx, 'n := -2; x := monus(0, n)', (q.TRUE, q.QId()), (q.TRUE, q.QId()))

    def test_unknown_solver_result_stops_range_check(self):
        ctx = context(cvars={'x': 'bit', 'n': 'int'})
        with patch.object(q.z3.Solver, 'check', return_value=q.z3.unknown):
            with self.assertRaisesRegex(q.HoleError, 'cannot verify range of x'):
                q.check_domains(ctx, q.parse_program('x := n - n'))

    def test_boolean_rhs_from_untracked_input(self):
        ctx = context(cvars={'x': 'bit', 'n': 'int'})
        self.assertEqual(q.check_domains(ctx, q.parse_program('x := n > 0')), [])


TRIVIAL = (q.TRUE, q.QId())


def with_loop(source, invariant, rank):
    prog = q.parse_program(source)
    loop = q.loops(prog)[0]
    loop.invariant, loop.rank = invariant, rank
    return prog


class DomainInductionTests(unittest.TestCase):
    """Every assignment keeps the declared domain of its variable (nat included), so every
    check may assume the declared domains; untracked variables keep the values that assignments give them."""

    def test_nat_assigned_negative_stops_generation(self):
        # The loop never terminates.
        ctx = context(cvars={'n': 'nat'})
        prog = with_loop('n := -1; while n < 0 do skip od', TRIVIAL, q.Num(1))
        with self.assertRaisesRegex(q.RangeError, r'^n can be -1, outside its declared range 0\.\.$'):
            q.Generator(ctx).generate(prog, TRIVIAL, TRIVIAL)

    def test_same_program_with_int_fails_termination(self):
        ctx = context(cvars={'n': 'int'})
        prog = with_loop('n := -1; while n < 0 do skip od', TRIVIAL, q.Num(1))
        self.assertIn('fails', q.summarize(q.Generator(ctx).generate(prog, TRIVIAL, TRIVIAL)))

    def test_mutated_nat_is_reported_at_its_assignment(self):
        ctx = context(cvars={'x': 'bit', 'n': 'nat'})
        prog = q.parse_program('n := -2; x := monus(0, n)')
        (found,) = q.domain_violations(ctx, prog)
        x, value, s = found
        self.assertEqual((x, value, s.line, found.certain), ('n', -2, 1, True))
        with self.assertRaisesRegex(q.RangeError, '^n can be -2, outside its declared range 0\\.\\.$'):
            derive(ctx, 'n := -2; x := monus(0, n)', TRIVIAL, TRIVIAL)

    def test_untracked_value_is_remembered(self):
        # After n := 0 the analysis knows the value of n, so x := n stays in range.
        ctx = context(cvars={'n': 'int', 'x': 'bit'})
        self.assertEqual(q.check_domains(ctx, q.parse_program('n := 0; x := n')), [])
        ctx = context(cvars={'n': 'nat', 'x': 'bit'})
        self.assertEqual(q.check_domains(ctx, q.parse_program('n := 1; x := n')), [])

    def test_unknown_value_is_worded_as_cannot_show(self):
        # n + 2 is out of range for every n, but the analysis only knows a candidate state, not a reachable one.
        ctx = context(cvars={'x': 'bit', 'n': 'nat'})
        msg = ('cannot show that x stays in its declared range 0..1 at line 1 '
               '(for example x := n + 2 gives 2 when n = 0)')
        self.assertEqual(q.check_domains(ctx, q.parse_program('x := n + 2')), [msg])
        with self.assertRaisesRegex(q.RangeError, 'cannot show that x stays'):
            derive(ctx, 'x := n + 2', TRIVIAL, TRIVIAL)
        self.assertFalse(q.domain_violations(ctx, q.parse_program('x := n + 2'))[0].certain)

    def test_nat_decrement_cannot_be_shown(self):
        ctx = context(cvars={'n': 'nat'})
        msg = ('cannot show that n stays in its declared range 0.. at line 1 '
               '(for example n := n − 1 gives -1 when n = 0)')
        self.assertEqual(q.check_domains(ctx, q.parse_program('n := n - 1')), [msg])
        with self.assertRaisesRegex(q.RangeError, 'cannot show that n stays'):
            derive(ctx, 'n := n - 1', TRIVIAL, TRIVIAL)

    def test_nat_counter_is_accepted(self):
        ctx = context(cvars={'k': 'nat', 'N': 'nat'})
        source = 'k := 0; while k < N do k := k + 1 od'
        self.assertEqual(q.check_domains(ctx, q.parse_program(source)), [])
        prog = with_loop(source, (q.parse_expr('k <= N'), q.QId()), q.parse_expr('N - k'))
        root = q.Generator(ctx).generate(prog, TRIVIAL, (q.parse_expr('k = N'), q.QId()))
        self.assertEqual(set(q.summarize(root)), {'rule', 'checked'})

    def test_value_assigned_in_loop_is_forgotten(self):
        # n is 10 after the loop; its value 0 before the loop must not be assumed there.
        ctx = context(cvars={'n': 'int', 'i': (0, 2), 'x': 'bit'})
        prog = q.parse_program('n := 0;\ni := 0;\nwhile i < 2 do\n  n := n + 5;\n  i := i + 1\nod;\nx := n')
        bad = q.check_domains(ctx, prog)
        self.assertEqual(len(bad), 1)
        self.assertTrue(bad[0].startswith('cannot show that x stays in its declared range 0..1 at line 7'), bad)
        # a guard on the remembered variable itself: the fixpoint still ends
        ctx = context(cvars={'n': 'int', 'x': 'bit'})
        bad = q.check_domains(ctx, q.parse_program('n := 0; while n < 3 do n := n + 1 od; x := n'))
        self.assertEqual(len(bad), 1)
        self.assertTrue(bad[0].startswith('cannot show that x stays'), bad)

    def test_measured_untracked_variable_takes_each_outcome(self):
        ctx = context(cvars={'m': 'nat', 'x': 'bit'}, meas={'M': [P0, P1]})
        self.assertEqual(q.check_domains(ctx, q.parse_program('m := M[q]; x := m')), [])

    def test_remembered_value_resolves_a_subscript(self):
        ctx = context(qubits=['q[0]', 'q[1]'], cvars={'n': 'int'}, gates={'X': X})
        prog = q.parse_program('n := 1; X[q[n]]')
        self.assertEqual(list(q.may_touch(ctx, prog).values()), [['q[1]']])


class FiniteEntryTests(unittest.TestCase):
    """A nan or inf passes every floating-point comparison, so it stops generation."""

    @staticmethod
    def numeric(**kwargs):
        return context(sampler=lambda rng: {}, **kwargs)

    def check_gate(self, gate, words):
        ctx = self.numeric(gates={'U': gate}, preds={'P': lambda S: np.diag([1., 0.])})
        with self.assertRaisesRegex(q.IllegalMatrixError, words):
            derive(ctx, 'U[q]', (q.TRUE, q.QName('P')), TRIVIAL)

    def test_numeric_gate_with_nan(self):
        self.check_gate(lambda S: np.diag([1., float('nan')]), r'gate U has a non-finite entry: \(1, 1\) is nan on a random sample')

    def test_numeric_gate_with_inf(self):
        self.check_gate(lambda S: np.diag([1., float('inf')]), r'gate U has a non-finite entry: \(1, 1\) is inf')

    def test_fixed_numeric_gate_with_nan(self):
        self.check_gate(np.diag([1., float('nan')]), r'gate U has a non-finite entry: \(1, 1\) is nan$')

    def test_numeric_predicate_with_nan(self):
        ctx = self.numeric(preds={'P': lambda S: np.diag([1., float('nan')])})
        with self.assertRaisesRegex(q.IllegalMatrixError, 'predicate P has a non-finite entry'):
            derive(ctx, 'skip', (q.TRUE, q.QName('P')), TRIVIAL)
        with self.assertRaisesRegex(q.IllegalMatrixError, 'predicate P has a non-finite entry'):
            derive(ctx, 'skip', (q.TRUE, q.QName('P')), (q.TRUE, q.QName('P')))  # no VC compares it

    def test_numeric_measurement_with_nan(self):
        ctx = self.numeric(cvars={'m': 'bit'}, meas={'M': [lambda S: np.diag([1., 0.]), lambda S: np.diag([0., np.nan])]})
        with self.assertRaisesRegex(q.IllegalMatrixError, 'measurement M has a non-finite entry: operator 1'):
            derive(ctx, 'm := M[q]', TRIVIAL, TRIVIAL)

    def test_sampler_with_nan(self):
        ctx = context(preds={'P': lambda S: np.diag([1., 0.])}, sampler=lambda rng: {'theta': [0.5, float('nan')]})
        with self.assertRaisesRegex(q.IllegalMatrixError, r"sampler returned a non-finite value in random sample 1: S\['theta'\]\[1\] = nan"):
            derive(ctx, 'skip', (q.TRUE, q.QName('P')), TRIVIAL)

    def test_exact_predicate_with_inf(self):
        for bad in (sp.oo, -sp.oo, sp.nan, sp.zoo):
            ctx = context(preds={'P': sp.diag(1, bad)})
            with self.assertRaisesRegex(q.IllegalMatrixError, r'predicate P has a non-finite entry: \(1, 1\)'):
                derive(ctx, 'skip', (q.TRUE, q.QName('P')), (q.TRUE, q.QName('P')))

    def test_exact_gate_and_measurement_with_nan(self):
        ctx = context(gates={'U': sp.diag(1, sp.nan)})
        with self.assertRaisesRegex(q.IllegalMatrixError, 'gate U has a non-finite entry'):
            derive(ctx, 'U[q]', TRIVIAL, TRIVIAL)
        ctx = context(cvars={'m': 'bit'}, meas={'M': [P0, sp.diag(0, sp.zoo)]})
        with self.assertRaisesRegex(q.IllegalMatrixError, 'measurement M has a non-finite entry: operator 1'):
            derive(ctx, 'm := M[q]', TRIVIAL, TRIVIAL)

    def test_overflow_in_floating_point_is_a_hole(self):
        # Exact: P = 10^400·I is Hermitian and positive semidefinite, but B − A is infinite in floating point.
        ctx = context(preds={'P': sp.eye(2) * sp.Integer(10) ** 400})
        root = derive(ctx, 'skip', TRIVIAL, (q.TRUE, q.QName('P')))
        self.assertEqual(q.summarize(root), {'rule': 2, 'hole': 1})
        # Numeric: a difference with an inf entry is a hole, never tested.
        ctx = self.numeric(preds={'P': lambda S: np.diag([1., 0.])})
        real = q.qeval_np
        with patch.object(q, 'qeval_np', lambda c, a, env, S: np.full((2, 2), np.inf) if a == q.QId() else real(c, a, env, S)):
            status, note = q._check_numeric(ctx, q.TRUE, q.QName('P'), q.QId())
        self.assertEqual(status, 'hole')
        self.assertIn('non-finite', note)


class SizeTests(unittest.TestCase):
    """A matrix must fit its qubits."""

    def test_gate_too_large_for_its_qubits(self):
        ctx = context(gates={'U': sp.eye(4)}, preds={'P': P0})
        pair = (q.TRUE, q.QName('P'))
        with self.assertRaisesRegex(q.IllegalMatrixError, r'^gate U is 4×4 but acts on 1 qubit \(expected 2×2\)$'):
            derive(ctx, 'U[q]', pair, pair)

    def test_gate_size_checked_where_no_vc_evaluates_it(self):
        ctx = context(gates={'U': sp.eye(4)})
        pair = (q.TRUE, q.FU('U', ('q',), q.QId()))
        with self.assertRaisesRegex(q.IllegalMatrixError, 'gate U is 4×4 but acts on 1 qubit'):
            derive(ctx, 'skip', pair, pair)

    def test_predicate_of_wrong_size(self):
        ctx = context(preds={'P': sp.eye(3)})
        pair = (q.TRUE, q.QName('P'))
        words = r'^predicate P is 3×3 but the program has 1 qubit \(expected 2×2\)$'
        with self.assertRaisesRegex(q.IllegalMatrixError, words):
            derive(ctx, 'skip', pair, pair)  # the same-predicate shortcut evaluates nothing
        with self.assertRaisesRegex(q.IllegalMatrixError, words):
            derive(ctx, 'skip', pair, TRIVIAL)

    def test_measurement_operator_of_wrong_size(self):
        ms = [sp.diag(1, 0, 0, 0), sp.diag(0, 1, 1, 1)]  # complete, but on two qubits
        ctx = context(cvars={'m': 'bit'}, meas={'M': ms})
        words = r'measurement M: operator 0 is 4×4 but M acts on 1 qubit \(expected 2×2\)'
        with self.assertRaisesRegex(q.IllegalMatrixError, words):
            derive(ctx, 'm := M[q]', TRIVIAL, TRIVIAL)
        pre = (q.TRUE, q.MSum('M', ('q',), ((0, q.QId()), (1, q.QId()))))
        with self.assertRaisesRegex(q.IllegalMatrixError, words):
            derive(ctx, 'm := M[q]', pre, TRIVIAL)  # the generated precondition is pre itself: no VC evaluates M

    def test_numeric_predicate_of_wrong_size(self):
        ctx = context(preds={'P': lambda S: np.eye(4)}, sampler=lambda rng: {})
        pair = (q.TRUE, q.QName('P'))
        with self.assertRaisesRegex(q.IllegalMatrixError, 'predicate P is 4×4 but the program has 1 qubit'):
            derive(ctx, 'skip', pair, TRIVIAL)
        with self.assertRaisesRegex(q.IllegalMatrixError, 'predicate P is 4×4 but the program has 1 qubit'):
            derive(ctx, 'skip', pair, pair)

    def test_numeric_gate_of_wrong_size(self):
        ctx = context(gates={'U': lambda S: np.eye(4)}, sampler=lambda rng: {})
        with self.assertRaisesRegex(q.IllegalMatrixError, 'gate U is 4×4 but acts on 1 qubit'):
            derive(ctx, 'U[q]', TRIVIAL, (q.TRUE, q.QId()))

    def test_two_qubit_gate_on_two_qubits(self):
        cnot = sp.Matrix([[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]])
        p = sp.diag(1, 0, 0, 0)
        ctx = context(qubits=['a', 'b'], gates={'CNOT': cnot}, preds={'P': p})
        root = derive(ctx, 'CNOT[a, b]', (q.TRUE, q.QName('P')), (q.TRUE, q.QName('P')))
        self.assertEqual(q.summarize(root), {'rule': 2, 'checked': 1})
        ctx = context(qubits=['a', 'b'], gates={'CNOT': lambda S: np.array(cnot, dtype=float)},
                      preds={'P': lambda S: np.diag([1., 0., 0., 0.])}, sampler=lambda rng: {})
        root = derive(ctx, 'CNOT[a, b]', (q.TRUE, q.QName('P')), (q.TRUE, q.QName('P')))
        self.assertEqual(q.summarize(root), {'rule': 2, 'tested': 1})


class CacheTests(unittest.TestCase):
    def check_gate_change(self, original, change):
        ctx = context(gates={'U': original}, preds={'P': P0})
        pair = (q.TRUE, q.QName('P'))
        self.assertNotIn('fails', q.summarize(derive(ctx, 'U(0)[q]', pair, pair)))
        change(ctx)
        self.assertEqual(q.summarize(derive(ctx, 'U(0)[q]', pair, pair)).get('fails'), 1)

    def test_simulation_refreshes_mutable_operators_and_inputs(self):
        op = sp.eye(2)
        ctx = context(gates={'U': op})
        p = q.parse_program('U[q]')
        v = sp.Matrix([1, 0])
        sim = Simulator(ctx, names=[])
        for state, flip in [(0, False), (1, True), (0, True)]:
            if flip:
                op[:, :] = X
            sim.run(p, {}, v)
            states, _, _ = states_payload(sim, ctx, p)
            self.assertEqual(states['post']['q'], f'|{state}⟩')
            if state == 1:
                v[:, :] = sp.Matrix([0, 1])

    def test_independent_analyses_refresh_gate_closures(self):
        op = [sp.eye(2)]
        ctx = context(gates={'U': lambda _: op[0]})
        p = q.parse_program('U(0)[q]')
        pre = declare(ctx, ('Nor', {'q': 0}))
        for i in (0, 1):
            op[0] = (sp.eye(2), X)[i]
            rows = session_types(ctx, p, pre)['rows']
            self.assertEqual(rows['post']['gamma'], [[['q'], 'Nor', str(i)]])
        op[0] = sp.eye(2)
        sim = Simulator(ctx, names=[])
        sim.run(p, {}, sp.Matrix([1, 0]))
        self.assertEqual(states_payload(sim, ctx, p)[0]['post']['q'], '|0⟩')

    def test_replaced_gate_function(self):
        self.check_gate_change(lambda _: sp.eye(2), lambda ctx: ctx.gates.update(U=lambda _: X))

    def test_gate_function_closure_changed(self):
        value = [sp.eye(2)]
        self.check_gate_change(lambda _: value[0], lambda ctx: value.__setitem__(0, X))

    def test_gate_mutated_in_place(self):
        gate = sp.eye(2)
        self.check_gate_change(gate, lambda ctx: gate.__setitem__((slice(None), slice(None)), X))

    def test_measurement_mutated_in_place(self):
        ms = [P0.copy(), P1.copy()]
        ctx = context(cvars={'m': 'bit'}, meas={'M': ms}, preds={'P0': P0, 'P1': P1})
        pre = (q.TRUE, q.QId())
        post = (q.TRUE, q.QCase(q.parse_expr('m = 0'), q.QName('P0'), q.QName('P1')))
        self.assertNotIn('fails', q.summarize(derive(ctx, 'm := M[q]', pre, post)))
        ms[0][:, :], ms[1][:, :] = P1, P0
        self.assertIn('fails', q.summarize(derive(ctx, 'm := M[q]', pre, post)))


class LegalityTests(unittest.TestCase):
    def test_callable_predicate_without_any_vc(self):
        ctx = context(preds={'P': lambda n: sp.Matrix([[0, 1], [0, 0]])})
        pair = (q.TRUE, q.QName('P', (q.Num(0),)))
        with self.assertRaisesRegex(q.IllegalMatrixError, 'P.*not Hermitian'):
            derive(ctx, 'skip', pair, pair)

    def test_same_predicate_in_checked_vc(self):
        ctx = context(cvars={'n': 'nat'}, preds={'P': lambda: sp.diag(1, -1)})
        with self.assertRaisesRegex(q.IllegalMatrixError, 'P.*not positive'):
            derive(ctx, 'skip', (q.TRUE, q.QName('P')), (q.parse_expr('n >= 0'), q.QName('P')))

    def test_callable_gate_without_any_vc(self):
        ctx = context(gates={'U': lambda n: 2 * sp.eye(2)})
        pre = (q.TRUE, q.FU('U', ('q',), q.QId(), (q.Num(0),)))
        with self.assertRaisesRegex(q.IllegalMatrixError, 'U.*not unitary'):
            derive(ctx, 'U(0)[q]', pre, (q.TRUE, q.QId()))

    def test_numeric_callable_predicate_without_any_vc(self):
        ctx = context(preds={'P': lambda S: np.diag([1., -1.])}, sampler=lambda rng: {})
        pair = (q.TRUE, q.QName('P'))
        with self.assertRaises(q.IllegalMatrixError):
            derive(ctx, 'skip', pair, pair)

    def test_numeric_callable_measurement_without_any_vc(self):
        ctx = context(cvars={'m': 'bit'}, meas={'M': [lambda S: np.diag([1., 0.])]}, sampler=lambda rng: {})
        pre = (q.TRUE, q.MSum('M', ('q',), ((0, q.QId()),)))
        with self.assertRaisesRegex(q.IllegalMatrixError, 'M.*not complete'):
            derive(ctx, 'm := M[q]', pre, (q.TRUE, q.QId()))

    def test_numeric_callable_gate_without_any_vc(self):
        ctx = context(gates={'U': lambda S, n: 2 * np.eye(2)}, sampler=lambda rng: {})
        pre = (q.TRUE, q.FU('U', ('q',), q.QId(), (q.Num(0),)))
        with self.assertRaisesRegex(q.IllegalMatrixError, 'U.*not unitary'):
            derive(ctx, 'U(0)[q]', pre, (q.TRUE, q.QId()))

    def test_gate_family_checks_reachable_arguments_only(self):
        # The generated body axiom has a weaker precondition than the loop guard. U(1) is not used.
        ctx = context(cvars={'i': (0, 1)}, gates={'U': lambda i: [sp.eye(2)][i]})
        prog = q.parse_program('i := 0; while i < 1 do U(i)[q]; i := i + 1 od')
        w = q.loops(prog)[0]
        w.invariant, w.rank = (q.TRUE, q.QId()), q.parse_expr('1 - i')
        q.Generator(ctx).generate(prog, (q.TRUE, q.QId()), (q.TRUE, q.QId()))
        self.assertEqual({key for key in ctx.legal if key[0] == 'gate'}, {('gate', 'U', (0,))})

    def test_case_predicate_only_checks_selected_branch(self):
        ctx = context(preds={'Good': lambda: P0, 'Bad': lambda: sp.diag(1, -1)})
        a = q.QCase(q.TRUE, q.QName('Good'), q.QName('Bad'))
        derive(ctx, 'skip', (q.TRUE, a), (q.TRUE, a))
        self.assertNotIn(('predicate', 'Bad', ()), ctx.legal)

    def test_finite_predicate_family_checks_every_allowed_member(self):
        ctx = context(cvars={'n': 'bit'}, preds={'P': lambda n: sp.diag(1, 1 - 2 * n)})
        a = q.QName('P', (q.Var('n'),))
        pair = (q.parse_expr('n = 0'), a)
        derive(ctx, 'skip', pair, pair)  # the illegal P(1) is outside this specification
        with self.assertRaisesRegex(q.IllegalMatrixError, 'P.*not positive'):
            derive(ctx, 'skip', (q.TRUE, a), (q.TRUE, a))

    def test_unbounded_family_is_explicitly_unchecked(self):
        ctx = context(cvars={'n': 'nat'}, preds={'P': lambda n: sp.eye(2)})
        pair = (q.TRUE, q.QName('P', (q.Var('n'),)))
        derive(ctx, 'skip', pair, pair)
        self.assertTrue(any('P' in note and 'not checked' in note for note in ctx.matrix_notes()))


class TotalCorrectnessTests(unittest.TestCase):
    """Derivations are for total correctness, so a loop without a bound function is a hole wherever it stands. The
    program below never leaves its inner loop, and that loop has no bound function."""

    SOURCE = 'x := 1;\nwhile x > 0 do\nwhile true do\nskip\nod;\nx := x - 1\nod'

    @staticmethod
    def rules(node, acc):
        if not node.get('entail'):
            acc.append((node['rule'], node['status']))
        for k in node['kids']:
            TotalCorrectnessTests.rules(k, acc)
        return acc

    def derive(self, outer_rank):
        ctx = context(cvars={'x': 'int'})
        prog = q.parse_program(self.SOURCE)
        outer, inner = q.loops(prog)
        outer.invariant, outer.rank = (q.parse_expr('x >= 0'), q.QId()), outer_rank
        inner.invariant = (q.parse_expr('x > 0'), q.QId())
        gen = q.Generator(ctx)
        return gen, prog, gen.generate(prog, TRIVIAL, TRIVIAL)

    def test_identical_placeholders_are_not_a_proof_of_skip(self):
        ctx = context()
        for pair in ((q.CHole(), q.QId()), (q.TRUE, q.QHole()),
                     (q.TRUE, q.QCase(q.TRUE, q.QHole(), q.QId()))):
            with self.assertRaisesRegex(q.HoleError, 'placeholder'):
                derive(ctx, 'skip', pair, pair)

    def test_loop_without_bound_function_under_loop_tot_is_a_hole(self):
        gen, prog, root = self.derive(q.Var('x'))
        loops = [(r, st) for r, st in self.rules(root, []) if r.startswith('Loop')]
        # the outer loop, and the inner loop in its body premise and in its termination premise
        self.assertEqual(loops, [('Loop-tot', 'rule'), ('Loop-tot', 'hole'), ('Loop-tot', 'hole')])
        self.assertEqual(q.summarize(root).get('hole'), 2)
        holes = [n for n in q.index_nodes(root).values() if n['status'] == 'hole']
        self.assertTrue(all('no bound function given' in n['note'] for n in holes))
        self.assertTrue(all(len(n['kids']) == 1 for n in holes))  # the invariant premise is kept
        data = q.payload(gen, root, prog, self.SOURCE, 'nested')
        self.assertIn('no bound function given', qhlview.failures(data))
        self.assertEqual(data['counts'].get('hole'), 2)

    def test_outermost_loop_without_bound_function_is_a_hole(self):
        _, _, root = self.derive(None)
        loops = [(r, st) for r, st in self.rules(root, []) if r.startswith('Loop')]
        # the outer loop and the inner loop in its body premise; neither has a termination premise
        self.assertEqual(loops, [('Loop-tot', 'hole'), ('Loop-tot', 'hole')])
        self.assertEqual(q.summarize(root).get('hole'), 2)
        holes = [n for n in q.index_nodes(root).values() if n['status'] == 'hole']
        self.assertTrue(all('the bound function that proves termination is missing' in n['note'] for n in holes))


class GeneratorReuseTests(unittest.TestCase):
    """A second generate() on the same Generator starts afresh: the proved map, the node ids and the bound variables
    are those of a fresh Generator."""

    def test_second_run_matches_a_fresh_generator(self):
        def program():
            prog = q.parse_program('i := 0; while i < 2 do i := i + 1 od')
            loop = q.loops(prog)[0]
            loop.invariant, loop.rank = (q.TRUE, q.QId()), q.parse_expr('2 - i')
            return prog
        ctx = context(cvars={'i': (0, 2)})
        reused, prog = q.Generator(ctx), program()
        reused.generate(prog, TRIVIAL, TRIVIAL)
        second = reused.generate(prog, TRIVIAL, TRIVIAL)
        fresh_gen, fresh_prog = q.Generator(ctx), program()
        fresh = fresh_gen.generate(fresh_prog, TRIVIAL, TRIVIAL)
        self.assertEqual(q.to_json(reused, second), q.to_json(fresh_gen, fresh))
        ids = set(q.index_nodes(second))
        self.assertTrue(set(reused.proved.values()) <= ids)
        self.assertEqual(q.ast_json(reused, prog, q.index_nodes(second)),
                         q.ast_json(fresh_gen, fresh_prog, q.index_nodes(fresh)))


class SimulatorUnknownStateTests(unittest.TestCase):
    """After a reset of a qubit that does not factor out the state is unknown, but the classical part still runs:
    x := 1 is executed and the if takes the then branch."""

    def test_assignment_after_unknown_state(self):
        e0, e1 = sp.Matrix([1, 0]), sp.Matrix([0, 1])
        bell = (sp.kronecker_product(e0, e0) + sp.kronecker_product(e1, e1)) / sp.sqrt(2)
        ctx = context(qubits=['a', 'b'], cvars={'x': 'bit', 'm': 'bit'}, meas={'M': [P0, P1]})
        source = 'a := |0>;\nx := 1;\nif x = 1 then\n  b := |0>\nelse\n  skip\nfi;\nm := M[b]'
        prog = q.parse_program(source)
        sim = Simulator(ctx, names=[('|0⟩', e0), ('|1⟩', e1)])
        finals = sim.run(prog, {'x': 0}, bell)
        self.assertEqual(finals, [])  # the measurement cannot branch on an unknown state: the path stops there
        self.assertEqual(sim.records[2], {(): ({'x': 1}, None)})
        self.assertIn(4, sim.records)  # the then branch ran
        self.assertNotIn(6, sim.records)
        self.assertEqual(sim.records[8], {(): ({'x': 1}, None)})
        self.assertEqual(sim.events, {})
        states, _evo, probs = states_payload(sim, ctx, prog)
        for key in ('1', '4'):
            self.assertEqual(states[key], {'a': 'unknown', 'b': 'unknown'})
        self.assertEqual(probs, {})
        types = session_types(ctx, prog, declare(ctx, ('EN', 'a', 'b')), sim=sim)
        self.assertEqual(types['check']['conservative'], 0)


class FailuresTextTests(unittest.TestCase):
    """qhlview.failures says 'everything is checked' only when it is true."""

    @staticmethod
    def data(statuses, notes=()):
        kids = [{'id': f'e{i}', 'rule': 'Conseq', 'status': s, 'entail': True, 'lhs': ['true', ''], 'rhs': ['true', ''],
                 'kids': []} for i, s in enumerate(statuses)]
        return {'tree': {'id': 'n1', 'rule': 'Seq', 'status': 'rule', 'prog': 'skip', 'kids': kids},
                'matrixNotes': list(notes)}

    def test_all_checked(self):
        self.assertEqual(qhlview.failures(self.data(['checked', 'checked'])), 'everything is checked')

    def test_tested_and_notes(self):
        self.assertEqual(qhlview.failures(self.data(['checked', 'tested', 'tested'])),
                         'no failure and no hole; 2 verification conditions are tested, not proved')
        self.assertEqual(qhlview.failures(self.data(['checked'], ['Gate U: unitary only tested in floating point.'])),
                         'no failure and no hole\n1 note (tested on samples or not checked, so not proved): '
                         'see matrixNotes')

    def test_rus_example_is_everything_checked(self):
        self.assertEqual(qhlview.failures(qhlview.read('rus')), 'everything is checked')
        self.assertTrue(qhlview.failures(qhlview.read('hubbardqsp')).startswith(
            'no failure and no hole; 44 verification conditions are tested, not proved'))


def kids_of(node):
    return [k for k in node['kids']]


def entailments(node, acc=None):
    """(lhs, rhs, status) of every Rule-Conseq entailment in the tree, as text."""
    acc = [] if acc is None else acc
    if node.get('entail') and node['rule'] == 'Conseq':
        acc.append((q.show(node['lhs'][0], False), q.show(node['rhs'][0], False), node['status']))
    for k in node['kids']:
        entailments(k, acc)
    return acc


class AssertPositionTests(unittest.TestCase):
    """An assert may stand anywhere: first, alone, as a whole branch or as a loop body."""

    ANN = {'A': TRIVIAL, 'B': TRIVIAL, 'X': (q.parse_expr('x = 0'), q.QId())}

    def derive(self, source, cvars=None, annotations=None, rank=None, invariant=TRIVIAL):
        ctx = context(cvars=cvars or {}, gates={'X': X})
        prog = q.parse_program(source)
        for w in q.loops(prog):
            w.invariant, w.rank = invariant, rank
        gen = q.Generator(ctx, annotations=self.ANN if annotations is None else annotations)
        return gen, prog, gen.generate(prog, TRIVIAL, TRIVIAL)

    def test_leading_asserts(self):
        _, _, root = self.derive('assert A; assert B; skip')
        self.assertEqual(q.summarize(root), {'rule': 2, 'checked': 1})
        self.assertEqual(entailments(root), [('true', 'true', 'checked')])  # A ⊨ B, a kid of the Seq node
        self.assertEqual(root['rule'], 'Seq')

    def test_lone_assert(self):
        _, _, root = self.derive('assert A')
        self.assertEqual((root['rule'], q.summarize(root)), ('Conseq', {'rule': 1, 'checked': 1}))

    def test_assert_as_a_branch(self):
        _, _, root = self.derive('if x = 0 then assert A else skip fi', {'x': 'bit'})
        self.assertEqual(q.summarize(root), {'rule': 4, 'checked': 3})
        then = root['kids'][0]  # one Rule-Conseq: (x = 0) ⊨ A and A ⊨ post
        self.assertEqual([k['rule'] for k in then['kids']], ['Conseq', 'Conseq'])
        self.assertTrue(all(k.get('entail') for k in then['kids']))
        _, _, root = self.derive('if x = 0 then skip else assert A; assert B fi', {'x': 'bit'})
        self.assertNotIn('fails', q.summarize(root))

    def test_trailing_and_middle_asserts_unchanged(self):
        self.assertEqual(q.summarize(self.derive('skip; assert A')[2]), {'rule': 2, 'checked': 1})
        self.assertEqual(q.summarize(self.derive('skip; assert A; assert B; skip')[2]), {'rule': 3, 'checked': 1})

    def test_adjacent_assertions_are_linked(self):
        _, _, root = self.derive('assert A; assert X; assert B', {'x': 'bit'})
        self.assertEqual(entailments(root), [('true', 'x = 0', 'fails'), ('x = 0', 'true', 'checked'),
                                             ('true', 'true', 'checked')])

    def test_assert_as_loop_body(self):
        _, _, root = self.derive('i := 0; while i < 2 do assert A od', {'i': (0, 2)})
        # without a bound function the loop is a hole, and its invariant premise around the assertion is checked
        self.assertEqual(q.summarize(root), {'rule': 4, 'hole': 1, 'checked': 3})
        # under Rule-Loop-tot the loop never ends; the termination premise ignores the assertion and fails on its own
        _, _, root = self.derive('i := 0; while i < 2 do assert A od', {'i': (0, 2)}, rank=q.parse_expr('2 - i'))
        self.assertEqual(q.summarize(root).get('fails'), 1)
        self.assertIn(('i < 2 ∧ 2 − i = z1', '2 − i < z1', 'fails'), entailments(root))

    def test_termination_premise_ignores_assertions(self):
        # The user's assertion cannot mention the bound variable z1, so cutting the termination premise at it would
        # lose n = z1, and (n ≥ 0, I) ⊨ (n < z1, I) would fail.
        p = (q.parse_expr('n >= 0'), q.QId())
        _, _, root = self.derive('n := 3; while n > 0 do n := n - 1; assert A od', {'n': 'int'}, {'A': p},
                                 rank=q.Var('n'), invariant=p)
        self.assertEqual(q.summarize(root), {'rule': 8, 'checked': 6})

    def test_missing_name_raises_key_error_in_every_position(self):
        for source in ('skip; assert C', 'assert C; skip', 'assert C', 'if x = 0 then assert C else skip fi',
                       'i := 0; while i < 1 do assert C; i := i + 1 od'):
            with self.subTest(source=source), self.assertRaises(KeyError):
                self.derive(source, {'x': 'bit', 'i': (0, 1)}, rank=q.parse_expr('1 - i'))

    def test_payload_simulation_and_sessions(self):
        e0 = sp.Matrix([1, 0])
        for source in ('assert A', 'assert A;\nassert B;\nX[q]', 'if x = 0 then\n  assert A\nelse\n  X[q]\nfi',
                       'i := 2;\nwhile i < 2 do\n  assert A\nod', 'i := 0;\nwhile i < 2 do\n  assert A\nod'):
            with self.subTest(source=source):
                gen, prog, root = self.derive(source, {'x': 'bit', 'i': (0, 2)})
                data = q.payload(gen, root, prog, source, 'asserts')
                self.assertEqual(data['counts'], q.summarize(root))
                sim = Simulator(gen.ctx, names=[('|0⟩', e0)])
                sim.run(prog, {'x': 0, 'i': None}, e0)
                states_payload(sim, gen.ctx, prog)
                # a loop body that never runs, or a loop that never ends: rows no state reaches are left out
                session_types(gen.ctx, prog, declare(gen.ctx, ('Nor', {'q': 0})), sim=sim)


def countdown(kind, source='n := 3; while n > 0 do n := n - 1 od'):
    ctx = context(cvars={'n': kind})
    prog = with_loop(source, (q.parse_expr('n >= 0'), q.QId()), q.Var('n'))
    return q.summarize(q.Generator(ctx).generate(prog, TRIVIAL, TRIVIAL))


class GuardFactTests(unittest.TestCase):
    """A guard the value analysis cannot evaluate is remembered on each side as a fact for the Z3 range check, so
    n := n − 1 inside while n > 0 with n a nat is accepted."""

    def check(self, cvars, source):
        return q.check_domains(context(cvars=cvars, meas={'M': [P0, P1]}), q.parse_program(source))

    def test_nat_countdown_is_accepted(self):
        self.assertEqual(countdown('nat'), countdown('int'))
        self.assertEqual(countdown('nat'), {'rule': 8, 'checked': 5})
        self.assertEqual(self.check({'n': 'nat', 'N': 'nat'}, 'n := N; while n > 0 do n := n - 1 od'), [])
        self.assertEqual(self.check({'n': 'nat'}, 'if n > 0 then n := n - 1 else skip fi'), [])

    def test_unsafe_steps_still_cannot_be_shown(self):
        self.assertEqual(self.check({'n': 'nat'}, 'while n > 0 do n := n - 2 od'),
                         ['cannot show that n stays in its declared range 0.. at line 1 '
                          '(for example n := n − 2 gives -1 when n = 1)'])
        self.assertEqual(len(self.check({'n': 'nat'}, 'if n > 0 then skip else n := n - 1 fi')), 1)

    def test_fact_is_dropped_when_its_variable_changes(self):
        self.assertEqual(self.check({'n': 'nat'}, 'if n > 0 then n := 0; n := n - 1 else skip fi'),
                         ['n can be -1, outside its declared range 0..'])
        self.assertEqual(len(self.check({'n': 'nat', 'N': 'nat'}, 'if n > 0 then n := N; n := n - 1 else skip fi')), 1)
        self.assertEqual(self.check({'n': 'nat'}, 'if n > 0 then n := M[q]; n := n - 1 else skip fi'),
                         ['n can be -1, outside its declared range 0..'])
        # at a loop head, the facts about what the body assigns are dropped: three decrements need more than n > 0
        self.assertEqual(len(self.check({'n': 'nat', 'k': 'nat'},
                                        'if n > 0 then while k < 3 do n := n - 1; k := k + 1 od else skip fi')), 1)
        # ... and the others are kept through the loop
        self.assertEqual(self.check({'n': 'nat', 'k': 'nat'},
                                    'while n > 0 do k := n; while k > 0 do k := k - 1 od; n := n - 1 od'), [])

    def test_fact_with_unconfined_power_is_left_out(self):
        with self.assertRaisesRegex(q.HoleError, 'exponent e not shown to lie in 0..64'):
            self.check({'n': 'nat', 'e': 'nat'}, 'if 2 ^ e > 4 then n := 2 ^ e - 5 else skip fi')
        self.assertEqual(self.check({'n': 'nat', 'e': 'nat'},
                                    'if e < 5 then if 2 ^ e > 4 then n := 2 ^ e - 5 else skip fi else skip fi'), [])

    def test_reach_sees_bindings_only(self):
        ctx = context(qubits=['q[0]', 'q[1]'], cvars={'n': 'nat', 'l': (0, 1)}, gates={'X': X})
        prog = q.parse_program('if n > 0 then l := 1 else l := 0 fi; X[q[l]]')
        envs = set().union(*q.reach(ctx, prog).values())
        self.assertTrue(all(isinstance(x, str) and isinstance(v, int) for e in envs for x, v in e))
        self.assertEqual(list(q.may_touch(ctx, prog).values()), [['q[0]', 'q[1]']])


class OverflowTests(unittest.TestCase):
    """Finite entries whose products or sums overflow decide nothing in floating point."""

    def run_quietly(self, f):
        with warnings.catch_warnings():
            warnings.simplefilter('error')  # no RuntimeWarning may leak
            return f()

    def test_huge_numeric_gate_is_not_unitary(self):
        ctx = context(gates={'U': lambda S: 1e200 * np.eye(2)}, sampler=lambda rng: {})
        pre = (q.TRUE, q.FU('U', ('q',), q.QId(), ()))
        with self.assertRaisesRegex(q.IllegalMatrixError, r'entry \(0, 0\) of U is 1e\+200, more than 1 in modulus'):
            self.run_quietly(lambda: derive(ctx, 'U[q]', pre, TRIVIAL))

    def test_overflowing_eigenvalues_still_refute(self):
        ctx = context(preds={'P': lambda S: np.diag([1e308, -1e308])}, sampler=lambda rng: {})
        pair = (q.TRUE, q.QName('P'))
        with self.assertRaisesRegex(q.IllegalMatrixError, 'not positive semidefinite: it has the eigenvalue -1e\\+308'):
            self.run_quietly(lambda: derive(ctx, 'skip', pair, pair))

    def test_identity_gap_with_overflowing_moduli(self):
        g = np.array([[1.5e308 + 1.5e308j, 0], [0, 1]])
        self.assertEqual(q._identity_gap(g), (0, 0))

    def test_overflow_in_a_numeric_check_is_a_hole(self):
        ctx = context(preds={'P': lambda S: np.diag([1.7e308, 1.7e308])}, sampler=lambda rng: {})
        root = self.run_quietly(lambda: derive(ctx, 'skip', TRIVIAL, (q.TRUE, q.QName('P'))))
        self.assertEqual(q.summarize(root), {'rule': 2, 'hole': 1})

    def test_exact_gate_that_floating_point_cannot_hold(self):
        leg = self.run_quietly(lambda: q.classify_gate(sp.eye(2) * sp.Integer(10) ** 200))
        self.assertEqual(leg.status, 'illegal')  # U†U = 10^400·I does not fit a float
        self.assertIn('U†U is 1.000E+400 instead of 1', leg.detail)


class QubitExistenceTests(unittest.TestCase):
    """Every qubit a statement or a formula names must exist, whether or not a VC evaluates it."""

    def test_missing_gate_target(self):
        ctx = context(gates={'U': sp.eye(2)})
        with self.assertRaisesRegex(q.HoleError, '^missing is not a qubit of this program'):
            derive(ctx, 'U[missing]', (q.TRUE, q.FU('U', ('missing',), q.QId(), ())), TRIVIAL)

    def test_missing_reset_target(self):
        with self.assertRaisesRegex(q.HoleError, '^missing is not a qubit of this program'):
            derive(context(), 'missing := |0>', (q.TRUE, q.FB('missing', q.QId())), TRIVIAL)

    def test_reachable_subscript_out_of_range(self):
        ctx = context(qubits=['q[0]', 'q[1]'], cvars={'l': (0, 2)}, gates={'X': X})
        with self.assertRaisesRegex(q.HoleError, r'q\[2\] is not a qubit of this program \(line 1, q\[l\] with l = 2\)'):
            derive(ctx, 'l := 2; X[q[l]]', TRIVIAL, TRIVIAL)

    def test_guarded_subscripts_pass(self):
        ctx = context(qubits=['q[0]', 'q[1]'], cvars={'l': (0, 5)}, gates={'X': X})
        prog = with_loop('l := 0; while l < 2 do X[q[l]]; l := l + 1 od', TRIVIAL, q.parse_expr('2 - l'))
        self.assertNotIn('hole', q.summarize(q.Generator(ctx).generate(prog, TRIVIAL, TRIVIAL)))
        gate = q.FU('X', (q.QRef('q', q.Var('l')),), q.QId())
        derive(ctx, 'skip', (q.TRUE, q.QCase(q.parse_expr('l < 2'), gate, q.QId())), TRIVIAL)  # q[l] only where l < 2
        with self.assertRaisesRegex(q.HoleError, r'q\[2\] is not a qubit of this program \(in the precondition'):
            derive(ctx, 'skip', (q.TRUE, gate), TRIVIAL)


class QubitRangeTests(unittest.TestCase):
    """A qubit that does not exist in a classical state that a verification condition compares, such as q[l] at l = 2
    in a program with two qubits, stops generation with a QubitRangeError. Its message names the qubit, the formula or
    the named predicate, the classical values and the verification condition. Other errors of a script stay as they are."""

    def test_formula_subscript(self):
        ctx = context(qubits=['q[0]', 'q[1]'], cvars={'l': (0, 3)}, gates={'X': X})
        gate = q.FU('X', (q.QRef('q', q.Var('l')),), q.QId())
        with self.assertRaisesRegex(q.QubitRangeError,
                                    r'^q\[2\] is not a qubit of this program \(in F_X\[q\[l\]\]\), for l=2$'):
            q.check_entail(ctx, (q.TRUE, q.QId()), (q.TRUE, gate))

    def test_formula_subscript_numeric(self):
        ctx = context(qubits=['q[0]', 'q[1]'], cvars={'l': (0, 3)}, sampler=lambda rng: {})
        reset = q.FB(q.QRef('q', q.Var('l')), q.QId())
        with self.assertRaisesRegex(q.QubitRangeError,
                                    r'^q\[2\] is not a qubit of this program \(in F_B\[q\[l\]\]\), for l=2$'):
            q.check_entail(ctx, (q.TRUE, q.QId()), (q.TRUE, reset))

    def test_named_predicate_in_a_verification_condition(self):
        ctx = context(qubits=['q[0]', 'q[1]'], cvars={'l': (0, 5)})
        ctx.preds['P'] = lambda l: ctx.embed(sp.Matrix([[1, 0], [0, 0]]), (f'q[{l}]',))
        prog = with_loop('l := 0; while l < 2 do l := l + 1 od', (q.TRUE, q.QName('P', (q.Var('l'),))),
                         q.parse_expr('2 - l'))
        with self.assertRaisesRegex(q.QubitRangeError, r'^q\[2\] is not a qubit of this program, in the predicate '
                                                       r'P\(2\), for l=1, in the verification condition before line 1$'):
            q.Generator(ctx).generate(prog, (q.TRUE, q.QName('P', (q.Num(0),))), (q.TRUE, q.QId()))

    def test_numeric_predicate_with_qubit_index(self):
        qubits = ['q[0]', 'q[1]']

        def proj(S, l):
            return q._embed_np(np.diag([1., 0.]), [q.qubit_index(qubits, f'q[{l}]')], 2)
        ctx = context(qubits=qubits, cvars={'l': (0, 3)}, preds={'P': proj}, sampler=lambda rng: {})
        with self.assertRaisesRegex(q.QubitRangeError,
                                    r'^q\[2\] is not a qubit of this program, in the predicate P\(2\), for l=2$'):
            q.check_entail(ctx, (q.TRUE, q.QName('P', (q.Var('l'),))), (q.TRUE, q.QId()))

    def test_other_script_errors_stay(self):
        def broken(S, l):
            raise ValueError('a mistake in the script')
        ctx = context(qubits=['q[0]', 'q[1]'], cvars={'l': (0, 3)}, preds={'P': broken}, sampler=lambda rng: {})
        with self.assertRaises(ValueError) as caught:
            q.check_entail(ctx, (q.TRUE, q.QName('P', (q.Var('l'),))), (q.TRUE, q.QId()))
        self.assertNotIsInstance(caught.exception, q.HoleError)
        self.assertEqual(str(caught.exception), 'a mistake in the script')


class SimulatorResetTests(unittest.TestCase):
    """A reset keeps the norm of the state on every input: |j⟩ is reset to |0⟩ for j = 0 and for j = 1, and the
    measurement after U(j) gives outcome j."""

    def test_reset_of_an_input_bit(self):
        j = sp.Symbol('j')
        ctx = q.Context(qubits=['a'], cvars={'m': 'bit', 'j': 'bit'},
                        gates={'U': lambda v: sp.eye(2) if v == 0 else X}, meas={'M': [P0, P1]}, preds={}, params=[])
        prog = q.parse_program('a := |0>; U(j)[a]; m := M[a]')
        for jv in (0, 1):
            sim = Simulator(ctx, names=[('|0⟩', sp.Matrix([1, 0]))], inputs={'j': j})
            finals = sim.run(prog, {'m': None, 'j': jv}, sp.Matrix([1 - j, j]))
            self.assertEqual([(e['m'], list(v)) for e, v, _ in finals], [(jv, [1 - jv, jv])])

    def test_reset_keeps_the_norm(self):
        u0, u1 = sp.symbols('u0 u1')
        e0, plus = sp.Matrix([1, 0]), sp.Matrix([1, 1]) / sp.sqrt(2)
        ctx = context(qubits=['a', 'b'])
        sim = Simulator(ctx, names=[('|0⟩', e0), ('any', sp.Matrix([u0, u1]))])  # names give the symbols samples
        vec = sp.kronecker_product(sp.Matrix([u0, u1]), plus)
        new = sim._reset(vec, 'a')
        self.assertTrue(sim._same_norm(new, vec))
        self.assertTrue(sim._prop(new, sp.kronecker_product(e0, plus)))
        # a product whose first column vanishes on some input: |j⟩ ⊗ |0⟩, reset b
        j = sp.Symbol('j')
        sim = Simulator(ctx, names=[('|0⟩', e0)], inputs={'j': j})
        vec = sp.kronecker_product(sp.Matrix([1 - j, j]), e0)
        new = sim._reset(vec, 'b')
        self.assertIsNotNone(new)
        self.assertEqual(sp.simplify(new - vec), sp.zeros(4, 1))


class SimulatorScaleTests(unittest.TestCase):
    """Proportionality and zero tests are relative to the state: (0, 1e-8) is not proportional to (1, 1e-8), and the
    second measurement below has its own probabilities."""

    def run_twice(self, eps):
        ctx = context(qubits=['a'], cvars={'m': 'bit', 'k': 'bit'}, meas={'M': [P0, P1]})
        sim = Simulator(ctx, names=[('|0⟩', sp.Matrix([1, 0]))])
        sim.run(q.parse_program('m := M[a]; k := M[a]'), {'m': None, 'k': None}, sp.Matrix([sp.sqrt(1 - eps ** 2), eps]))
        return {tuple(h[-1] for h in path): sim.probabilities(ev)[1] for (_line, path), ev in sim.events.items()}

    def test_tiny_amplitude(self):
        probs = self.run_twice(sp.Float('1e-8'))
        self.assertEqual(probs[(1,)], [0.0, 1.0])
        self.assertEqual(probs[(0,)], [1.0, 0.0])
        self.assertAlmostEqual(probs[()][1], 1e-16, delta=1e-20)

    def test_small_unnormalised_path_keeps_its_outcomes(self):
        ctx = context(qubits=['a'], cvars={'m': 'bit'}, meas={'M': [P0, P1]})
        sim = Simulator(ctx, names=[('|0⟩', sp.Matrix([1, 0]))])
        finals = sim.run(q.parse_program('m := M[a]'), {'m': None}, sp.Matrix([sp.Float('1e-6'), sp.Float('1e-11')]))
        self.assertEqual(sorted(e['m'] for e, _, _ in finals), [0, 1])

    def test_prop_is_scale_invariant(self):
        sim = Simulator(context(), names=[])
        self.assertFalse(sim._prop(sp.Matrix([0, sp.Float('1e-8')]), sp.Matrix([1, sp.Float('1e-8')])))
        self.assertTrue(sim._prop(sp.Matrix([sp.Float('1e-9'), sp.Float('2e-9')]), sp.Matrix([1, 2])))
        self.assertFalse(sim._prop(sp.zeros(2, 1), sp.Matrix([1, 0])))


COIN = [sp.eye(2) / sp.sqrt(2), sp.eye(2) / sp.sqrt(2)]  # complete and leaves q alone: the loop below runs forever on m = 0


class EffectBoundTests(unittest.TestCase):
    """Loop invariants of loops without a bound function. A predicate above I or an illegal measurement sum stops
    generation, and a loop without a bound function never proves the false triples below: it is a hole."""

    def partial(self, source, invariant, pre, post, **kwargs):
        ctx = context(**kwargs)
        prog = with_loop(source, invariant, None)
        return q.Generator(ctx).generate(prog, pre, post)

    def test_invariant_above_identity_is_rejected(self):
        # A named predicate above I stops generation (UpperBoundTests).
        two = (q.TRUE, q.QName('Two'))
        with self.assertRaisesRegex(q.IllegalMatrixError, r'^predicate Two is not at most I: it has the eigenvalue 2$'):
            self.partial('while true do skip od', two, two, (q.FALSE, q.QName('Two')), preds={'Two': 2 * sp.eye(2)})
        inv = (q.TRUE, q.QCase(q.parse_expr('m = 0'), q.QName('Two'), q.QName('Zero')))
        ctx = dict(cvars={'m': 'bit'}, meas={'Coin': COIN}, preds={'Two': 2 * sp.eye(2), 'Zero': sp.zeros(2, 2)})
        with self.assertRaisesRegex(q.IllegalMatrixError, 'predicate Two is not at most I'):
            self.partial('m := Coin[q]; while m = 0 do skip od', inv, TRIVIAL, (q.TRUE, q.QName('Zero')), **ctx)

    def test_nonterminating_loop_is_a_hole(self):
        inv = (q.TRUE, q.QName('P0'))
        root = self.partial('while true do skip od', inv, inv, (q.FALSE, q.QName('P0')), preds={'P0': P0})
        (loop,) = [n for n in q.index_nodes(root).values() if n['rule'].startswith('Loop')]
        self.assertEqual((loop['rule'], loop['status']), ('Loop-tot', 'hole'))
        self.assertIn('the bound function that proves termination is missing', loop['note'])
        self.assertEqual(len(loop['kids']), 1)  # the invariant premise only

    def test_predicate_above_identity_is_rejected_where_the_classical_part_excludes_it(self):
        # 2I stands where x = 1, which φ excludes. QHL+ asks every predicate symbol for an effect, so it is rejected too.
        a = q.QCase(q.parse_expr('x = 0'), q.QName('P0'), q.QName('Two'))
        preds = {'P0': P0, 'Two': 2 * sp.eye(2)}
        inv = (q.parse_expr('x = 0'), a)
        with self.assertRaisesRegex(q.IllegalMatrixError, 'predicate Two is not at most I'):
            self.partial('while x = 0 do skip od', inv, inv, (q.FALSE, a), cvars={'x': 'bit'}, preds=preds)

    def test_loop_tot_and_holes_unchanged(self):
        ctx = context(cvars={'i': (0, 2)}, preds={'Half': sp.eye(2) / 2})
        prog = with_loop('i := 0; while i < 2 do i := i + 1 od', (q.TRUE, q.QName('Half')), q.parse_expr('2 - i'))
        root = q.Generator(ctx).generate(prog, (q.TRUE, q.QName('Half')), (q.TRUE, q.QName('Half')))
        (loop,) = [n for n in q.index_nodes(root).values() if n['rule'].startswith('Loop')]
        self.assertEqual((loop['rule'], [k['rule'] for k in loop['kids']]), ('Loop-tot', ['Conseq', 'Conseq', 'arith']))
        prog = with_loop('i := 0; while i < 2 do i := i + 1 od', None, None)  # no invariant: a hole
        root = q.Generator(ctx).generate(prog, TRIVIAL, TRIVIAL)
        self.assertEqual([(n['rule'], n['kids']) for n in q.index_nodes(root).values() if n['rule'].startswith('Loop')],
                         [('Loop', [])])
        self.assertFalse(any(n['rule'] == 'Loop-par' for n in q.index_nodes(root).values()))

    def test_repeated_outcome_is_rejected(self):
        ctx = dict(cvars={'m': 'bit'}, meas={'Coin': COIN, 'M': [P0, P1]}, preds={'Zero': sp.zeros(2, 2)})
        two = q.MSum('M', ('q',), ((0, q.QId()), (0, q.QId()), (1, q.QId()), (1, q.QId())))  # Σ = 2I
        inv = (q.TRUE, q.QCase(q.parse_expr('m = 0'), two, q.QName('Zero')))
        with self.assertRaisesRegex(q.HoleError, r'^the measurement sum over M lists outcome 0 twice \(in the loop '
                                                 r'invariant at line 1\)$'):
            self.partial('m := Coin[q]; while m = 0 do skip od', inv, TRIVIAL, (q.TRUE, q.QName('Zero')), **ctx)

    def test_outcome_out_of_range_is_rejected(self):
        ctx = context(cvars={'m': 'bit'}, meas={'M': [P0, P1]}, preds={'P0': P0})
        for i in (2, -1, True, q.Num(0)):
            bad = (q.TRUE, q.MSum('M', ('q',), ((0, q.QId()), (i, q.QId()))))
            with self.subTest(outcome=i), self.assertRaisesRegex(q.HoleError, r'has the outcome .*, but M has 2 '
                                                                               r'operators \(in the precondition\)'):
                derive(ctx, 'skip', bad, TRIVIAL)
        assertion = (q.TRUE, q.MSum('M', ('q',), ((1, q.QId()), (1, q.QId()))))
        with self.assertRaisesRegex(q.HoleError, r'lists outcome 1 twice \(in assertion A\)'):
            q.Generator(ctx, annotations={'A': assertion}).generate(q.parse_program('skip; assert A'), TRIVIAL, TRIVIAL)
        one = (q.TRUE, q.MSum('M', ('q',), ((1, q.QName('P0')),)))  # an outcome may be left out: its A_i is 0
        self.assertNotIn('fails', q.summarize(derive(ctx, 'skip', one, one)))


def ry(t):
    return sp.Matrix([[sp.cos(t / 2), -sp.sin(t / 2)], [sp.sin(t / 2), sp.cos(t / 2)]])


class FloatEntryTests(unittest.TestCase):
    """A matrix with floating-point entries is never proved legal, and a VC that evaluates one is at most tested. For
    [[0.28, −0.96], [0.96, 0.28]], U†U is (1 − 5.3e-17)·I exactly, but SymPy's Float arithmetic rounds c² + s² to 1."""

    def gate_vc(self, gate):
        ctx = context(gates={'U': gate})
        root = derive(ctx, 'U[q]', TRIVIAL, TRIVIAL)
        (ent,) = [n for n in q.index_nodes(root).values() if n.get('entail')]
        return ctx, ent

    def test_float_gate(self):
        for gate in (sp.Matrix([[0.28, -0.96], [0.96, 0.28]]), ry(2.533), np.array([[0.28, -0.96], [0.96, 0.28]])):
            with self.subTest(gate=gate):
                ctx, ent = self.gate_vc(gate)
                leg = ctx.legal[('gate', 'U', ())]
                self.assertEqual((leg.holds, leg.inexact), ('numeric', True))
                self.assertEqual(ent['status'], 'tested')
                self.assertIn('the entries of gate U are floating-point numbers', ent['note'])
                self.assertEqual(ctx.matrix_notes(), ['Gate U: unitary only tested in floating point (numeric evidence: '
                                                      'its entries are floating-point numbers).'])

    def test_rational_gate_still_proved(self):
        r = sp.Rational
        for gate in (sp.Matrix([[r(7, 25), -r(24, 25)], [r(24, 25), r(7, 25)]]), ry(sp.pi / 3), sp.Matrix([[0, 1], [1, 0]]),
                     sp.Matrix([[1, 0], [0, sp.exp(sp.I * sp.pi / 4)]])):
            with self.subTest(gate=gate):
                ctx, ent = self.gate_vc(gate)
                self.assertEqual(ctx.legal[('gate', 'U', ())].status, 'proved')
                self.assertEqual((ent['status'], ent['note']), ('checked', 'classical: Z3; quantum: equal (SymPy)'))
                self.assertEqual(ctx.matrix_notes(), [])

    def test_float_predicate_is_tested(self):
        ctx = context(gates={'X': X}, preds={'P': sp.diag(0.5, 0), 'Q': sp.diag(0, 0.5)})
        root = derive(ctx, 'X[q]', (q.TRUE, q.QName('Q')), (q.TRUE, q.QName('P')))
        self.assertEqual(q.summarize(root), {'rule': 2, 'tested': 1})
        self.assertIn('Predicate P: Hermitian, positive semidefinite and at most I only tested in floating point (numeric evidence: '
                      'its entries are floating-point numbers).', ctx.matrix_notes())

    def test_projector_rule_with_float_entries_is_tested(self):
        ctx = context(preds={'A': P0, 'B': sp.diag(1, 0.5)})  # A = P0 ≤ B
        root = derive(ctx, 'skip', (q.TRUE, q.QName('A')), (q.TRUE, q.QName('B')))
        (ent,) = [n for n in q.index_nodes(root).values() if n.get('entail')]
        self.assertEqual(ent['status'], 'tested')
        self.assertIn('c times a projector', ent['note'])
        self.assertIn('the entries of predicate B are floating-point numbers', ent['note'])

    def test_numpy_gate_in_an_exact_context(self):
        ctx = context(gates={'X': np.array([[0., 1.], [1., 0.]])}, preds={'P0': P0, 'P1': P1})
        root = derive(ctx, 'X[q]', (q.TRUE, q.QName('P1')), (q.TRUE, q.QName('P0')))
        self.assertEqual(q.summarize(root), {'rule': 2, 'tested': 1})
        ctx = context(gates={'X': np.array([[0, 1], [1, 0]])}, preds={'P0': P0, 'P1': P1})  # integers are exact
        self.assertEqual(q.summarize(derive(ctx, 'X[q]', (q.TRUE, q.QName('P1')), (q.TRUE, q.QName('P0')))),
                         {'rule': 2, 'checked': 1})

    def test_which_entries_are_inexact(self):
        th = sp.Symbol('theta', real=True)
        for m in (sp.Matrix([[1.0]]), sp.Matrix([[sp.cos(sp.Float(2.533), evaluate=False)]]), sp.Matrix([[0.5 * th]]),
                  np.array([[1.0]]), np.array([[1j]]), np.array([[0.5]], dtype=object)):
            self.assertTrue(q._inexact(m), m)
        for m in (sp.Matrix([[1, sp.Rational(1, 3)], [sp.sqrt(2), sp.exp(sp.I * sp.pi / 4)]]), ry(th), sp.Matrix([[sp.pi]]),
                  np.array([[0, 1]]), np.array([[1, sp.sqrt(2)]], dtype=object)):
            self.assertFalse(q._inexact(m), m)


class DeclaredDomainTests(unittest.TestCase):
    """A declared domain must be 'bit', 'nat', 'int' or a pair (lo, hi) of integers with lo ≤ hi. The empty range
    'l': (3, 1) would give Z3 the hypothesis 3 ≤ l ≤ 1, under which every VC that mentions l holds."""

    def test_empty_range(self):
        with self.assertRaisesRegex(ValueError, r'^classical variable l: the range \(3, 1\) is empty'):
            context(cvars={'l': (3, 1)})

    def test_malformed_domains(self):
        for d in ('bool', 'Bit', 'natural', (1, 2, 3), (1.0, 3), (0, True), [1], None, 3, (0, sp.Integer(2))):
            with self.subTest(domain=d), self.assertRaisesRegex(ValueError, r'^classical variable x: the domain .* is '
                                                                            r"not 'bit', 'nat', 'int' or a pair"):
                context(cvars={'x': d})

    def test_valid_domains(self):
        ctx = context(cvars={'a': 'bit', 'b': 'nat', 'c': 'int', 'd': (1, 3), 'e': (2, 2), 'f': (-3, -1), 'g': [0, 2]})
        self.assertEqual([ctx.values(x) for x in 'abcdefg'], [[0, 1], None, None, [1, 2, 3], [2], [-3, -2, -1], [0, 1, 2]])
        self.assertEqual(ctx.domain('undeclared'), 'int')
        root = derive(ctx, 'd := e; f := 0 - d', TRIVIAL, (q.parse_expr('d = 2 and f = -2'), q.QId()))
        self.assertEqual(q.summarize(root), {'rule': 3, 'checked': 1})


class ZeroSampleTests(unittest.TestCase):
    """A test on no sample is no evidence: with Context(samples=0, sampler=…) a quantum VC is a hole."""

    def test_numeric_context(self):
        ctx = context(gates={'X': lambda S: np.array([[0., 1.], [1., 0.]])}, preds={'P0': lambda S: np.diag([1., 0.])},
                      samples=0, sampler=lambda rng: {})
        root = derive(ctx, 'X[q]', (q.TRUE, q.QName('P0')), (q.TRUE, q.QName('P0')))
        (ent,) = [n for n in q.index_nodes(root).values() if n.get('entail')]
        self.assertEqual(ent['status'], 'hole')
        self.assertIn('no numeric sample requested', ent['note'])

    def test_exact_fallback(self):
        c0 = sp.Symbol('c0')
        n = c0 * sp.conjugate(c0)
        preds = {'A': sp.diag(sp.Rational(1, 2), 0), 'B': sp.diag(1, n / (1 + n))}  # SymPy cannot decide A ≤ B
        statuses = []
        for samples in (0, 12):
            ctx = context(preds=preds, samples=samples)
            root = derive(ctx, 'skip', (q.TRUE, q.QName('A')), (q.TRUE, q.QName('B')))
            (ent,) = [n for n in q.index_nodes(root).values() if n.get('entail')]
            statuses.append(ent['status'])
        self.assertEqual(statuses, ['hole', 'tested'])

    def test_bad_sample_counts(self):
        for samples in (-1, 1.5, '3', True, None):
            with self.subTest(samples=samples), self.assertRaisesRegex(ValueError, 'samples must be a non-negative integer'):
                context(samples=samples)
        self.assertEqual(context(samples=np.int64(2)).samples, 2)


class ParameterAssumptionTests(unittest.TestCase):
    """Samples respect the declared assumptions of a parameter: exp(t)·I ≤ I holds for t declared negative, and no
    sample may refute it with a value of t outside that domain."""

    def test_negative_parameter_is_sampled_negative(self):
        t = sp.Symbol('t', negative=True)
        ctx = context(preds={'A': sp.exp(t) * sp.eye(2), 'B': sp.eye(2)})
        root = derive(ctx, 'skip', (q.TRUE, q.QName('A')), (q.TRUE, q.QName('B')))
        (ent,) = [n for n in q.index_nodes(root).values() if n.get('entail')]
        self.assertNotEqual(ent['status'], 'fails', ent.get('note'))

    def test_wrong_entailment_still_fails_inside_the_domain(self):
        t = sp.Symbol('t', negative=True)
        ctx = context(preds={'A': sp.eye(2), 'B': sp.exp(t) * sp.eye(2)})
        root = derive(ctx, 'skip', (q.TRUE, q.QName('A')), (q.TRUE, q.QName('B')))
        (ent,) = [n for n in q.index_nodes(root).values() if n.get('entail')]
        self.assertEqual(ent['status'], 'fails')
        value = float(re.search(r't=(-?[0-9.]+)', ent['note']).group(1))
        self.assertLess(value, 0)

    def test_nonzero_integer_parameter_is_never_zero(self):
        n = sp.Symbol('n', integer=True, nonzero=True)
        ctx = context(preds={'A': sp.eye(2) / (n ** 2 + 1), 'B': sp.eye(2) / 2}, seed=1)
        root = derive(ctx, 'skip', (q.TRUE, q.QName('A')), (q.TRUE, q.QName('B')))
        (ent,) = [n_ for n_ in q.index_nodes(root).values() if n_.get('entail')]
        self.assertNotEqual(ent['status'], 'fails', ent.get('note'))

    def test_draws_follow_the_assumptions(self):
        rng = random.Random(1)
        for sym, ok in ((sp.Symbol('a', negative=True), lambda v: v < 0), (sp.Symbol('b', positive=True), lambda v: v > 0),
                        (sp.Symbol('n', integer=True, nonnegative=True), lambda v: isinstance(v, int) and v >= 0),
                        (sp.Symbol('z', integer=True, nonzero=True), lambda v: isinstance(v, int) and v != 0),
                        (sp.Symbol('i', imaginary=True), lambda v: v.real == 0)):
            for _ in range(20):
                self.assertTrue(ok(q._param_value(sym, rng)), sym)
        self.assertIsNone(q._param_value(sp.Symbol('e', even=True), rng))


class ExactZeroTests(unittest.TestCase):
    """An exact gate entry counts as zero in the locus rules only when SymPy proves it zero. The gate below sends
    |00⟩ to c|00⟩ + s|11⟩ with s ≈ 2e-25: G-Ctrl must not type it, as it would give the separate loci a: Nor(0),
    b: Nor(0)."""

    def types(self, gate):
        ctx = context(qubits=['a', 'b'], gates={'U': gate})
        rows = session_types(ctx, q.parse_program('U[a, b]'), declare(ctx, ('Nor', {'a': 0, 'b': 0})))['rows']
        return rows['post']['gamma'], rows['1']['rule']

    def test_tiny_entangling_entry_merges(self):
        t = sp.Rational(1, 10 ** 25)
        c, s = (1 - t ** 2) / (1 + t ** 2), 2 * t / (1 + t ** 2)  # exact, c² + s² = 1
        gate = sp.eye(4)
        gate[0, 0], gate[0, 3], gate[3, 0], gate[3, 3] = c, -s, s, c
        gamma, rules = self.types(gate)
        self.assertEqual(gamma, [[['a', 'b'], 'EN', None]])
        self.assertEqual(rules, ['G-Merge'])
        self.assertNotIn('G-Ctrl', rules)

    def test_controlled_gate_keeps_its_control(self):
        cnot = sp.Matrix([[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]])
        gamma, rules = self.types(cnot)
        self.assertEqual(gamma, [[['a'], 'Nor', '0'], [['b'], 'Nor', '0']])
        self.assertIn('G-Ctrl', rules)


class ReviewOfDecember6Tests(unittest.TestCase):
    """Locus types after a measurement of two loci, undefined preconditions, and constant differences."""

    def test_measurement_of_two_sessions_merges_what_is_left(self):
        # Entanglement swapping: {a, c} and {b, d} are Bell pairs; measuring a, b with M_k = |k⟩⟨Φ_k| entangles c, d.
        # Leaving c and d in separate loci would be unsound, and no simulation would catch it.
        s = 1 / sp.sqrt(2)
        e = [sp.Matrix([1 if i == k else 0 for i in range(4)]) for k in range(4)]
        bell = [s * (e[0] + e[3]), s * (e[0] - e[3]), s * (e[1] + e[2]), s * (e[1] - e[2])]
        ctx = context(qubits=['a', 'b', 'c', 'd'], cvars={'m': (0, 3)}, meas={'B': [e[k] * bell[k].H for k in range(4)]})
        rows = session_types(ctx, q.parse_program('m := B[a, b]'), declare(ctx, ('EN', 'a', 'c'), ('EN', 'b', 'd')))['rows']
        self.assertEqual(rows['post']['gamma'], [[['a'], 'Nor', None], [['b'], 'Nor', None], [['c', 'd'], 'EN', None]])

    def test_undefined_precondition_fails(self):
        # The precondition is the one the rules derive, so no entailment is generated; it must still be defined.
        cnot = sp.Matrix([[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]])
        ctx = context(qubits=['q[0]', 'q[1]'], gates={'CNOT': cnot}, preds={'P': sp.diag(1, 0, 0, 0), 'Q': sp.eye(4)})
        prog = q.parse_program('CNOT[q[1], q[1]]')
        for name in ('P', 'Q'):  # equal to the derived precondition, and as undefined as it but different
            root = derive(ctx, 'CNOT[q[1], q[1]]', (q.TRUE, q.FU('CNOT', prog.qs, q.QName(name))), (q.TRUE, q.QName('P')))
            self.assertIn('fails', q.summarize(root))

    def test_constant_difference_is_decided_exactly(self):
        # B − A = diag(0, −10^-10) lies above the tolerance of the floating-point test, so it is decided exactly.
        t = sp.Rational(1, 10 ** 10)
        for a, b, status in ((sp.diag(1, 1 - t), sp.diag(1, 1 - 2 * t), 'fails'),
                             (sp.diag(1, 1 - 2 * t), sp.diag(1, 1 - t), 'checked')):
            root = derive(context(preds={'A': a, 'B': b}), 'skip', (q.TRUE, q.QName('A')), (q.TRUE, q.QName('B')))
            self.assertEqual(root['kids'][0]['status'], status)
        # B − A = (1 − t)|w⟩⟨w| ≥ 0 has the eigenvalue 0, which rounding can make negative.
        w = sp.Matrix([1, sp.sqrt(2) * sp.I]) / sp.sqrt(3)
        ctx = context(preds={'A': t * sp.diag(1, 0), 'B': t * sp.diag(1, 0) + (1 - t) * w * w.H})
        root = derive(ctx, 'skip', (q.TRUE, q.QName('A')), (q.TRUE, q.QName('B')))
        self.assertEqual(root['kids'][0]['status'], 'checked')


class NormalizedStateTests(unittest.TestCase):
    """Parameters declared as the amplitudes of one state (Context, normalized) are sampled with unit norm."""

    c0, c1 = sp.symbols('c0 c1')
    t = sp.Symbol('t', real=True)

    def test_a_group_has_unit_norm(self):
        rng = random.Random(1)
        for _ in range(50):
            a, b, t = q._param_values([self.c0, self.c1, self.t], rng, ((self.c0, self.c1),))
            self.assertAlmostEqual(abs(a) ** 2 + abs(b) ** 2, 1)
            self.assertTrue(0 <= t <= 2 * np.pi)  # a parameter outside the group is drawn as without groups
        r0, r1 = sp.symbols('r0 r1', real=True)
        signs = set()
        for _ in range(50):
            a, b = q._param_values([r0, r1], rng, ((r0, r1),))
            self.assertAlmostEqual(a ** 2 + b ** 2, 1)
            signs.add(a > 0)
        self.assertEqual(signs, {True, False})  # a real amplitude takes both signs

    def test_a_member_alone_is_part_of_a_state(self):
        rng = random.Random(1)
        for _ in range(50):
            (a,) = q._param_values([self.c0], rng, ((self.c0, self.c1),))
            self.assertLess(abs(a), 1)

    def test_no_group_leaves_the_draws_unchanged(self):
        syms = [self.c0, self.c1, self.t]
        r1, r2 = random.Random(3), random.Random(3)
        self.assertEqual(q._param_values(syms, r1), [q._param_value(x, r2) for x in syms])

    def test_counterexamples_are_states(self):
        # |ψ⟩⟨ψ| ≤ I holds for a state |ψ⟩ and fails for a vector longer than 1.
        psi = sp.Matrix([self.c0, self.c1])
        kw = dict(preds={'A': psi * psi.H, 'B': sp.eye(2)}, params=[self.c0, self.c1])
        with self.assertRaisesRegex(q.IllegalMatrixError, r'predicate A is not at most I: .*declare the amplitudes with normalized='):
            derive(context(**kw), 'skip', (q.TRUE, q.QName('A')), (q.TRUE, q.QName('B')))
        ctx = context(normalized=[(self.c0, self.c1)], **kw)
        root = derive(ctx, 'skip', (q.TRUE, q.QName('A')), (q.TRUE, q.QName('B')))
        self.assertEqual(root['kids'][0]['status'], 'tested')
        self.assertEqual(ctx.legal[('predicate', 'A', ())].status, 'proved')  # c·P with c = |c0|² + |c1|², 1 for a state

    def test_a_predicate_that_needs_the_norm_is_legal(self):
        # I − |ψ⟩⟨ψ| is positive semidefinite exactly when |ψ⟩ is no longer than 1.
        psi = sp.Matrix([self.c0, self.c1])
        m = sp.eye(2) - psi * psi.H
        self.assertEqual(q.classify_matrix(m).psd, 'illegal')
        self.assertEqual(q.classify_matrix(m, normalized=((self.c0, self.c1),)).psd, 'numeric')

    def test_bad_groups_are_rejected(self):
        n = sp.Symbol('n', integer=True)
        p = sp.Symbol('p', positive=True)
        for params, groups, why in (([self.c0], [(self.c0, self.c1)], 'c1 is not one of the parameters'),
                                    ([self.c0, self.c1], [(self.c0, self.c1), (self.c1,)], 'c1 is in two groups'),
                                    ([self.c0, n], [(self.c0, n)], 'n cannot be an amplitude'),
                                    ([self.c0, p], [(self.c0, p)], 'p cannot be an amplitude')):
            with self.assertRaisesRegex(ValueError, why):
                context(params=params, normalized=groups)


class SessionAnalysisTests(unittest.TestCase):
    """The locus analysis returns, and its rule table is complete (sessions-soundness.md)."""

    def test_bit_guard_with_a_bounded_counter_returns(self):
        # The guard reads the bit m, which the analysis does not track, so the counter k could go on past its range.
        # A value outside the declared range is not followed, so the analysis returns.
        import signal
        import sessions
        ctx = context(qubits=['a'], cvars={'m': 'bit', 'k': (0, 2)}, gates={'H': sp.Matrix([[1, 1], [1, -1]]) / sp.sqrt(2)},
                      meas={'M': [P0, P1]})
        prog = q.parse_program('m := 1;\nk := 0;\nwhile m = 1 and k < 2 do\nH[a];\nm := M[a];\nk := k + 1\nod')

        def late(*_):
            raise TimeoutError('the locus analysis did not return')
        before = signal.signal(signal.SIGALRM, late)
        signal.alarm(20)
        try:
            out = session_types(ctx, prog, declare(ctx, ('Nor', {'a': 0})))
        finally:
            signal.alarm(0)
            signal.signal(signal.SIGALRM, before)
        self.assertEqual(out['rows']['post']['gamma'], [[['a'], 'Nor', None]])
        self.assertEqual(len(sessions.RULES), 13)
        self.assertIn('rule-T-Seq', sessions.defs())


class UpperBoundTests(unittest.TestCase):
    """A named predicate is an effect, 0 ≤ A ≤ I, as QHL+ asks: {I} skip {2I} stops generation, although 2I is
    Hermitian and positive semidefinite."""

    c0, c1 = sp.symbols('c0 c1')

    def test_postcondition_two_identity_is_rejected(self):
        ctx = context(preds={'A': sp.eye(2), 'B': 2 * sp.eye(2)})
        with self.assertRaisesRegex(q.IllegalMatrixError, r'^predicate B is not at most I: it has the eigenvalue 2$'):
            derive(ctx, 'skip', (q.TRUE, q.QName('A')), (q.TRUE, q.QName('B')))

    def test_effects_are_proved(self):
        w = sp.Matrix([1, sp.sqrt(2) * sp.I]) / sp.sqrt(3)
        for m in (sp.eye(2), sp.zeros(2, 2), sp.eye(2) / 2, P0, w * w.H, sp.diag(1, sp.Rational(1, 2)), sp.diag(sp.Rational(1, 3), sp.Rational(1, 2))):
            with self.subTest(m=m):
                leg = q.classify_matrix(m)
                self.assertEqual((leg.status, leg.upper), ('proved', 'proved'))
        ctx = context(preds={'A': sp.eye(2) / 2, 'B': sp.eye(2)})
        root = derive(ctx, 'skip', (q.TRUE, q.QName('A')), (q.TRUE, q.QName('B')))
        self.assertEqual((q.summarize(root), ctx.matrix_notes()), ({'rule': 2, 'checked': 1}, []))

    def test_constants_above_identity_are_refuted(self):
        for m in (sp.diag(1, sp.Rational(3, 2)), (1 + sp.Rational(1, 10 ** 6)) * P0, sp.Matrix([[1, 1], [1, 1]])):
            with self.subTest(m=m):
                leg = q.classify_matrix(m)
                self.assertEqual((leg.status, leg.upper), ('illegal', 'illegal'))
                self.assertIn('not at most I', leg.detail)

    def test_state_projector_needs_the_declared_norm(self):
        psi = sp.Matrix([self.c0, self.c1])
        leg = q.classify_matrix(psi * psi.H, normalized=((self.c0, self.c1),))
        self.assertEqual((leg.status, leg.upper), ('proved', 'proved'))
        leg = q.classify_matrix(sp.kronecker_product(psi * psi.H, sp.eye(2)), normalized=((self.c0, self.c1),))  # rank 2
        self.assertEqual((leg.status, leg.upper), ('proved', 'proved'))
        leg = q.classify_matrix(psi * psi.H)
        self.assertEqual(leg.upper, 'illegal')
        self.assertIn('declare the amplitudes with normalized=', leg.detail)

    def test_unproved_bound_is_a_matrix_note(self):
        t = sp.Symbol('t', real=True)
        ctx = context(preds={'A': sp.cos(t) ** 2 * P0, 'B': sp.eye(2)}, params=[t])  # at most I, which SymPy is not asked to see
        root = derive(ctx, 'skip', (q.TRUE, q.QName('A')), (q.TRUE, q.QName('B')))
        self.assertNotIn('fails', q.summarize(root))
        self.assertEqual(ctx.matrix_notes(), ['Predicate A: Hermitian proved; positive semidefinite proved; at most I only '
                                              'tested on random samples (numeric evidence), 12 samples.'])

    def test_scaled_projector_above_identity_is_refuted_on_a_sample(self):
        t = sp.Symbol('t', real=True)
        leg = q.classify_matrix((1 + t ** 2) * P0)
        self.assertEqual(leg.upper, 'illegal')
        self.assertRegex(leg.detail, r'^not at most I: it has the eigenvalue .* at t=')

    def test_numeric_context(self):
        sampler = lambda rng: {}  # noqa: E731
        ctx = context(preds={'A': lambda S: np.eye(2), 'B': lambda S: 2 * np.eye(2)}, sampler=sampler)
        with self.assertRaisesRegex(q.IllegalMatrixError, 'predicate B is not at most I: it has the eigenvalue 2'):
            derive(ctx, 'skip', (q.TRUE, q.QName('A')), (q.TRUE, q.QName('B')))
        ctx = context(preds={'A': lambda S: np.eye(2) / 2, 'B': lambda S: np.eye(2)}, sampler=sampler)
        derive(ctx, 'skip', (q.TRUE, q.QName('A')), (q.TRUE, q.QName('B')))
        self.assertEqual(ctx.legal[('predicate', 'B', ())].upper, 'numeric')
        self.assertTrue(all('at most I only tested' in n for n in ctx.matrix_notes()), ctx.matrix_notes())

    def test_sampled_gamma_column_is_noted(self):
        # The payload of a numeric context with a Γ column says that the rules were chosen on samples.
        prog = q.parse_program('skip')
        for sampler, expect in ((None, False), (lambda rng: {}, True)):
            preds = {'A': sp.eye(2)} if sampler is None else {'A': lambda S: np.eye(2)}
            ctx = context(preds=preds, sampler=sampler)
            gen = q.Generator(ctx)
            root = gen.generate(prog, (q.TRUE, q.QName('A')), (q.TRUE, q.QName('A')))
            for extra in ({}, {'types': {'rows': []}}):
                notes = q.payload(gen, root, prog, 'skip', 't', extra)['matrixNotes']
                self.assertEqual(q.SAMPLED_SESSIONS in notes, expect and bool(extra))


def walk(n):
    yield n
    for k in n.get('kids', []):
        yield from walk(k)


class ReviewOfDecember14Tests(unittest.TestCase):
    """The precondition of an assignment or a measurement keeps the variable in its declared range, also in states that
    a premise admits and the program does not reach. A sampled counterexample is confirmed with more digits."""

    def test_unreachable_loop_cannot_leave_the_range(self):
        # {true} while x = 1 do x := x + 1 od {x = 0} is a sub-triple of the tree: from x = 1 it ends in x = 2.
        ctx = context(cvars={'x': (0, 1)})
        prog = with_loop('x := 0; while x = 1 do x := x + 1 od', TRIVIAL, q.parse_expr('1 - x'))
        root = q.Generator(ctx).generate(prog, TRIVIAL, (q.parse_expr('x = 0'), q.QId()))
        self.assertEqual(q.summarize(root).get('fails'), 2)

    def test_range_bound_only_when_not_implied(self):
        ctx = context(cvars={'k': 'nat', 'l': (1, 3), 'b': 'bit'})
        gen = q.Generator(ctx)
        self.assertEqual(gen.range_cond('k', q.parse_expr('k + 1')), q.TRUE)  # k >= 0 gives k + 1 >= 0
        self.assertEqual(q.show(gen.range_cond('l', q.parse_expr('l + 1')), False), 'l + 1 ≤ 3')
        self.assertEqual(gen.range_cond('b', q.Num(2)), q.FALSE)
        self.assertEqual(gen.range_cond('l', q.Num(2)), q.TRUE)

    def test_measurement_outcome_outside_the_range(self):
        P = [sp.Matrix([[1, 0], [0, 0]]), sp.Matrix([[0, 0], [0, 1]])]
        # Reachable, the value analysis stops generation. Unreachable, the precondition of the measurement is false.
        ctx = context(cvars={'m': (1, 1), 'x': 'bit'}, meas={'M': P})
        with self.assertRaisesRegex(q.RangeError, 'm can be 0'):
            derive(ctx, 'm := M[q]', TRIVIAL, TRIVIAL)
        root = derive(ctx, 'x := 0; if x = 1 then m := M[q] else skip fi', TRIVIAL, TRIVIAL)
        meas = [n for n in walk(root) if n['rule'] == 'MeasΣ']
        self.assertEqual([n['pre'][0] for n in meas], [q.FALSE])

    def test_cancelling_large_angles_are_not_a_counterexample(self):
        # R(10^9 + t) R(-10^9) R(-t) = I exactly; in double precision e^{i(10^9 + t)} loses about 7 digits.
        t = sp.Symbol('t', real=True)
        R = lambda a: sp.diag(1, sp.exp(sp.I * a))  # noqa: E731
        plus = sp.Matrix([1, 1]) / sp.sqrt(2)
        ctx = context(gates={'G1': R(10**9 + t), 'G2': R(-10**9), 'G3': R(-t)}, preds={'P': plus * plus.H}, params=[t])
        root = derive(ctx, 'G1[q]; G2[q]; G3[q]', (q.TRUE, q.QName('P')), (q.TRUE, q.QName('P')))
        self.assertNotIn('fails', q.summarize(root))

    def test_a_real_counterexample_is_still_reported(self):
        t = sp.Symbol('t', real=True)
        plus = sp.Matrix([1, 1]) / sp.sqrt(2)
        ctx = context(gates={'G': sp.diag(1, sp.exp(sp.I * t))}, preds={'P': plus * plus.H}, params=[t])
        root = derive(ctx, 'G[q]', (q.TRUE, q.QName('P')), (q.TRUE, q.QName('P')))
        self.assertIn('fails', q.summarize(root))



class IntegerPowerTests(unittest.TestCase):
    def test_nested_power_bases_remain_grouped_in_proof_text(self):
        with_base = q.parse_expr('(2 ^ 3) ^ 2 = 64')
        self.assertEqual(q.show(with_base), '(2<sup>3</sup>)<sup>2</sup> = 64')
        self.assertEqual(q.show(with_base, False), '(2^(3))^(2) = 64')
        self.assertEqual(qhlview._plain(q.show(with_base)), q.show(with_base, False))
        self.assertEqual(qhlview._plain('U<sup>2<sup>2 − c</sup></sup>'), 'U^(2^(2 − c))')
        self.assertEqual(q.show(q.Bin('^', q.Num(-2), q.Num(2))), '(-2)<sup>2</sup>')
        self.assertEqual(q.show(q.parse_expr('2 ^ 3 ^ 2')), '2<sup>3<sup>2</sup></sup>')

    def test_numpy_integer_cannot_wrap_a_predicate_argument(self):
        ctx = context(preds={'A': lambda k: sp.eye(2) if k else sp.zeros(2), 'B': sp.zeros(2)})
        arg = q.Bin('^', q.Num(np.int64(2)), q.Num(64))
        self.assertEqual(q.ceval(arg, {}), 2 ** 64)
        self.assertEqual(q.ceval(q.parse_expr('n ^ 64'), {'n': np.int64(2)}), 2 ** 64)
        root = derive(ctx, 'skip', (q.TRUE, q.QName('A', (arg,))), (q.TRUE, q.QName('B')))
        self.assertIn('fails', q.summarize(root))
        for value in (False, 0.5, sp.Rational(1, 3)):
            with self.assertRaises(TypeError):
                q.Num(value)

    def test_fractional_power_cannot_prove_the_wrong_branch(self):
        ctx = context(cvars={'x': 'bit', 'i': 'bit'})
        guard = '2 * 2 ^ (0-i) = 1'
        prog = q.parse_program(f'if {guard} then x := 1 else x := 0 fi')
        with self.assertRaisesRegex(q.HoleError, 'nonnegative'):
            q.Generator(ctx).generate(prog, TRIVIAL, (q.parse_expr('x = 0'), q.QId()))
        with self.assertRaisesRegex(q.HoleError, 'nonnegative'):
            q.ceval(prog.b, {'i': 1})
        # An impossible equality in the *integer* abstraction used to justify its own encoding.
        self.assertEqual(q.check_classical(ctx, prog.b, q.FALSE)[0], 'hole')
        self.assertEqual(q.check_classical(ctx, q.TRUE, q.Not(prog.b))[0], 'hole')
        self.assertNotEqual(q._state_possible(ctx, prog.b, {'i': 1})[0], 'no')

    def test_hidden_negative_exponents_and_nested_powers(self):
        ctx = context(cvars={'i': 'bit'})
        for source in ['if false then x := 2 ^ (0-i) else skip fi', 'x := 2 ^ (2 ^ (0-i))',
                       'q[2 ^ (0-i)] := |0>', 'G(2 ^ (0-i))[q]']:
            with self.subTest(source=source), self.assertRaisesRegex(q.HoleError, 'nonnegative'):
                derive(ctx, source, TRIVIAL, TRIVIAL)
        with self.assertRaisesRegex(q.HoleError, 'nonnegative'):
            derive(ctx, 'skip', (q.TRUE, q.QName('A', (q.parse_expr('2 ^ (0-i)'),))), TRIVIAL)
        with self.assertRaisesRegex(q.HoleError, 'nonnegative'):
            derive(ctx, 'skip', TRIVIAL, (q.parse_expr('2 ^ (0-i) > 0'), q.QId()))

    def test_exact_case_split_and_unresolved_exponent(self):
        ctx = context(cvars={'i': 'bit', 'n': 'nat'})
        for expr in ['2 ^ (2 ^ i) <= 4', '2 ^ monus(0,i) = 1']:
            self.assertEqual(q.check_classical(ctx, q.TRUE, q.parse_expr(expr))[0], 'proved')
        self.assertEqual(q.check_classical(ctx, q.TRUE, q.parse_expr('2 ^ n = 2 ^ n'))[0], 'hole')


class DisplaySoundnessTests(unittest.TestCase):
    cx = sp.Matrix([[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]])
    plus = sp.Matrix([1, 1]) / sp.sqrt(2)
    zero = sp.Matrix([1, 0])

    def test_prime_in_fixed_target_must_not_hide_an_alias(self):
        ctx = context(qubits=["q'[0]", "q'[1]"], cvars={'x': 'bit'})
        d = q.Dist(q.parse_program("U[q'[0], q'[x]]").qs)
        self.assertFalse(q.ceval(d, {'x': 0}))
        self.assertIn('fails', q.summarize(derive(ctx, 'skip', TRIVIAL, (d, q.QId()))))
        for fixed in ["q'[0]", "q'[1]", "q'", "q'[01]", "q'[-1]"]:
            for pair in [(fixed, d.qs[1]), (d.qs[1], fixed)]:
                cond = q.Dist(pair)
                for x in (0, 1):
                    expected = q.ceval(cond, {'x': x})
                    self.assertEqual(q.ceval(q.csimp(cond), {'x': x}), expected)
                    status = q.check_classical(ctx, q.parse_expr(f'x = {x}'), cond)[0]
                    self.assertEqual(status, 'proved' if expected else 'fails')

    def test_formula_shows_targets_and_substitutions(self):
        P = q.QName('P')
        m = q.MSum('M', (q.QRef('q', q.Var('x')),), ((0, P), (1, P)))
        self.assertIn('M_0[q[x]]†', q.qshow(m, False))
        marked = q.qsubst(m, 'x', q.Mark(q.Num(0), 'sb'))
        self.assertIn('q[<span class="sb">0</span>]', q.qshow(marked))
        for op in (lambda t: q.FU('X', (t,), P), lambda t: q.MSum('M', (t,), m.branches)):
            self.assertNotEqual(q.qshow(op('a')), q.qshow(op('b')))

    def test_colliding_viewer_rows_do_not_overwrite_states(self):
        ctx = context(gates={'X': X})
        source = 'X[q]; X[q]'
        p = q.parse_program(source)
        g = q.Generator(ctx)
        root = g.generate(p, TRIVIAL, TRIVIAL)
        sim = Simulator(ctx, names=[])
        sim.run(p, {}, self.zero)
        with self.assertRaisesRegex(ValueError, 'separate line'):
            states_payload(sim, ctx, p)
        with self.assertRaisesRegex(ValueError, 'separate line'):
            q.payload(g, root, p, source, 'two X gates')
        for s in (source, 'if true then\nskip\nelse\nskip fi', 'while false do skip\nod'):
            with self.assertRaisesRegex(ValueError, 'separate line'):
                session_types(ctx, q.parse_program(s), declare(ctx, ('Nor', {'q': 0})))
        p = q.parse_program('X[q];\nX[q]')
        sim = Simulator(ctx, names=[('|0⟩', self.zero), ('|1⟩', sp.Matrix([0, 1]))])
        sim.run(p, {}, self.zero)
        states, _, _ = states_payload(sim, ctx, p)
        self.assertEqual([states[k]['q'] for k in ('1', '2', 'post')], ['|1⟩', '|0⟩', '|0⟩'])

    def test_overwriting_a_measurement_index_joins_reasons(self):
        ctx = context(qubits=['a', 'q[0]', 'q[1]', 'b'], cvars={'m': (0, 1)}, meas={'M': [P0, P1]})
        p = q.parse_program('m := M[a];\nm := M[q[m]]')
        pre = declare(ctx, ('Had', {'a': 0, 'q[0]': 0}), ('EN', 'q[1]', 'b'))
        sim = Simulator(ctx, names=[])
        bell = sp.Matrix([1, 0, 0, 1]) / sp.sqrt(2)
        sim.run(p, {}, sp.kronecker_product(self.plus, self.plus, bell))
        t = session_types(ctx, p, pre, sim=sim)
        for row in [t['rows']['2'], *t.get('byEnv', {}).get('2', [])]:
            self.assertIn([['q[1]', 'b'], 'EN', None], row['gamma'])
            self.assertEqual(row['rule'], ['Join'])
            self.assertNotIn('split', row)

    def test_measurement_alternatives_join_within_one_pass(self):
        ctx = context(qubits=['c', 'a', 'b'], cvars={'x': (0, 1)}, meas={'M': [P0, P1]},
                      gates={'U': lambda x: self.cx if x else sp.eye(4)})
        p = q.parse_program('x := M[c];\nU(x)[a,b]')
        pre = declare(ctx, ('Had', {'c': 0, 'a': 0}), ('Nor', {'b': 0}))
        sim = Simulator(ctx, names=[])
        sim.run(p, {'x': None}, sp.kronecker_product(self.plus, self.plus, self.zero))
        for run in (None, sim):
            t = session_types(ctx, p, pre, sim=run)
            merged = [['a', 'b'], 'EN', None]
            self.assertIn(merged, t['rows']['2']['gamma'])
            self.assertNotIn('env', t['rows']['2'])
            self.assertEqual(t['rows']['2']['rule'], ['Join'])
            by_x = {r['env']['x']: r['gamma'] for r in t['byEnv']['2']}
            self.assertNotIn(merged, by_x[0])
            self.assertIn(merged, by_x[1])

    def test_header_and_body_retain_first_round(self):
        ctx = context(cvars={'i': (0, 2)}, gates={'X': X})
        p = q.parse_program('i := 0;\nwhile i < 2 do\nX[q];\ni := i + 1\nod')
        t = session_types(ctx, p, declare(ctx, ('Nor', {'q': 0})))
        self.assertEqual(t['rows']['2']['env'], {'i': 0})
        self.assertEqual(t['rows']['3']['env'], {'i': 0})
        self.assertEqual(t['rows']['5']['env'], {'i': 2})

    def test_factor_selection_respects_joint_amplitude_normalization(self):
        a, b = sp.symbols('a b', real=True)
        ctx = context(qubits=['q', 'r'], params=[a, b], normalized=[(a, b)])
        sim = Simulator(ctx, names=[])
        for sample in sim.samples:
            self.assertAlmostEqual(sample[a] ** 2 + sample[b] ** 2, 1)
        p = q.parse_program('skip')
        sim.run(p, {}, sp.Matrix([a ** 2 + b ** 2 - 1, 0, 1, 0]))
        self.assertEqual(states_payload(sim, ctx, p)[0]['post']['r'], '|0⟩')

    def test_display_cannot_infer_states_from_zero_samples(self):
        from sessions import Typer
        ctx = context(cvars={'m': 'bit'}, meas={'M': [P0, P1]})
        names = [('|0⟩', self.zero), ('|1⟩', sp.Matrix([0, 1]))]
        for count in [0, -1, False, 0.5]:
            with self.assertRaisesRegex(ValueError, 'positive integer'):
                Simulator(ctx, names, samples=count)
            with self.assertRaisesRegex(ValueError, 'positive integer'):
                Typer(ctx, declare(ctx, ('Nor', {'q': 1})), samples=count)
        sim = Simulator(ctx, names, samples=1)
        p = q.parse_program('m := M[q]')
        sim.run(p, {}, names[1][1])
        states, _, probs = states_payload(sim, ctx, p)
        self.assertEqual(states['pre']['q'], '|1⟩')
        self.assertEqual(probs['1']['']['p'], ['0', '1'])

    def test_symbolic_input_cannot_silently_choose_a_classical_branch(self):
        j = sp.Symbol('j', integer=True)
        ctx = context(cvars={'j': 'bit'}, gates={'X': X, 'U': lambda n: X if n == 0 else sp.eye(2)})
        for source in ('if j = 0 then\nX[q]\nelse\nskip\nfi', 'while j != 0 do\nskip\nod', 'U(j)[q]'):
            sim = Simulator(ctx, names=[], inputs={'j': j})
            with self.assertRaisesRegex(q.HoleError, 'j needs a concrete integer'):
                sim.run(q.parse_program(source), {'j': j}, self.zero)

    def test_qubit_name_cannot_overwrite_outcome_history(self):
        for name in ('m', 'label', 'path', 'env', 'branches'):
            ctx = context(qubits=[name], cvars={'x': 'bit'}, meas={'M': [P0, P1]})
            prog = q.parse_program(f'x := M[{name}]')
            sim = Simulator(ctx, names=[])
            sim.run(prog, {}, self.zero)
            states, evo, _ = states_payload(sim, ctx, prog)
            branch = states['post']['branches'][0]
            self.assertEqual((branch['path'], branch['m']), ('1:x=0', 0))
            self.assertEqual(branch['@' + name], '|0⟩')
            self.assertIn(f'{name} : |0⟩', evo['1'])

    def test_reused_simulator_shows_only_the_latest_execution(self):
        ctx = context(cvars={'j': 'bit'}, gates={'X': X})
        p = q.parse_program('if j = 0 then\nX[q]\nelse\nskip\nfi')
        sim = Simulator(ctx, names=[])
        for j in (1, 0):
            sim.run(p, {'j': j}, self.zero)
            states, _, _ = states_payload(sim, ctx, p)
            self.assertEqual(states['post']['q'], f'|{1 - j}⟩')
            self.assertNotIn('2' if j else '4', states)

    def test_reasons_distinguish_input_phase_and_measurement_output(self):
        h = sp.Matrix([[1, 1], [1, -1]]) / sp.sqrt(2)
        ctx = context(gates={'U': h * sp.diag(1, -sp.I)}, cvars={'x': 'bit'}, meas={'M': [P0 * h, P1 * h]})
        prog = q.parse_program('U[q];\nx := M[q]')
        rows = session_types(ctx, prog, declare(ctx, ('Had', {'q': sp.Rational(1, 4)})))['rows']
        self.assertEqual(rows['1']['gamma'], [[['q'], 'Nor', '0']])
        self.assertIn('relative phase of the first row', rows['1']['why'][0])
        self.assertIn('basis output', rows['2']['why'][0])
        self.assertNotIn('measured in the computational basis', rows['2']['why'][0])

    def test_sampled_factors_must_not_cancel_on_live_inputs(self):
        ctx = context(qubits=['a', 'b'], cvars={'j': 'bit'})
        j = sp.Symbol('j', real=True)
        sim = Simulator(ctx, names=[], inputs={'j': j})
        v = sp.kronecker_product(self.zero, sp.Matrix([j / sp.sqrt(2), 1 - j - j / sp.sqrt(2)]))
        p = q.parse_program('skip')
        sim.run(p, {'j': j}, v)
        states, _, _ = states_payload(sim, ctx, p)
        for k in (0, 1):
            a, b = sim._factor(v, ['a'])
            self.assertNotEqual(a[0].subs(j, k), 0)
            self.assertEqual(a[1].subs(j, k), 0)
            self.assertNotEqual(b.subs(j, k), sp.zeros(2, 1))
        self.assertNotIn('1 - j|0⟩', states['post']['a'])
        self.assertEqual(sim._basis(sp.Matrix([1 - j, j]), 1), '(1 - j)|0⟩ + j|1⟩')

    def test_bell_resets_do_not_claim_each_locus_is_mixed(self):
        ctx = context(qubits=['a', 'b'])
        p = q.parse_program('a := |0>;\nb := |0>')
        sim = Simulator(ctx, names=[('|0⟩', self.zero)])
        sim.run(p, {}, (sp.eye(4)[:, 0] + sp.eye(4)[:, 3]) / sp.sqrt(2))
        states, evo, _ = states_payload(sim, ctx, p)
        for key in ('1', '2', 'post'):
            self.assertEqual(states[key], {'a': 'unknown', 'b': 'unknown'})
        self.assertNotIn('mixed', str(evo))
        t = session_types(ctx, p, declare(ctx, ('EN', 'a', 'b')), sim=sim)
        self.assertTrue(all(entry[1] == 'Nor' for entry in t['rows']['post']['gamma']))

    def test_repeated_identical_classical_keys_keep_separate_visits(self):
        ctx = context(gates={'X': X})
        p = q.parse_program('while true do\nX[q]\nod')
        sim = Simulator(ctx, names=[('|0⟩', self.zero), ('|1⟩', sp.Matrix([0, 1]))], max_iters=2)
        sim.run(p, {}, self.zero)
        states, _, _ = states_payload(sim, ctx, p)
        self.assertEqual([r['q'] for r in states['byEnv']['2']], ['|1⟩', '|0⟩', '|1⟩'])

    def test_ghz_relative_phase_survives_export(self):
        ctx = context(qubits=['a', 'b', 'c'], gates={'CX': self.cx, 'Z': sp.diag(1, -1),
                      'H': sp.Matrix([[1, 1], [1, -1]]) / sp.sqrt(2)})
        p = q.parse_program('H[a];\nCX[a,b];\nCX[a,c];\nZ[a]')
        sim = Simulator(ctx, names=[('|0⟩', self.zero), ('|1⟩', sp.Matrix([0, 1]))])
        sim.run(p, {}, sp.eye(8)[:, 0])
        states, _, _ = states_payload(sim, ctx, p)
        self.assertNotEqual(states['3'], states['4'])
        self.assertEqual(states['4'], states['post'])
        self.assertIn('− √(2)/2|111⟩', states['post']['a,b,c'])

    def test_unequal_complex_amplitudes_survive_export(self):
        ctx = context(qubits=['a', 'b', 'c'])
        sim = Simulator(ctx, names=[('|0⟩', self.zero), ('|1⟩', sp.Matrix([0, 1]))])
        v = sp.eye(8)[:, 0] + 2 * sp.I * sp.eye(8)[:, 7]
        self.assertEqual(sim.show_group(v, ctx.qubits), '|000⟩ + 2·i|111⟩')


if __name__ == '__main__':
    unittest.main()
