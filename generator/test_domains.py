"""Regression test for the declared-range check (Generator.generate runs check_domains).

The program  x := 0; while x < 2 do x := x + 1 od  leaves its loop with x = 2. The value only appears at the loop
head where the guard fails, so the analysis must look there, not only at the entry of each statement.
  x declared 0..1: generation stops with a RangeError that names x, the value 2 and the range 0..1.
  x declared 0..2: the derivation is built; the exit entailment fails for the postcondition x = 1 (counterexample
                   x=2), and the other three verification conditions are checked.

Run:  generator/.venv/bin/python generator/test_domains.py      (also collected by pytest, if installed)
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sympy as sp  # noqa: E402

from qhlgen import (TRUE, Context, Generator, QName, RangeError, check_domains, loops, parse_expr,  # noqa: E402
                    parse_program, summarize)

SOURCE = """x := 0;
while x < 2 do
  x := x + 1
od"""


def derive(lo, hi):
    ctx = Context(qubits=['q'], cvars={'x': (lo, hi)}, gates={}, meas={}, preds={'I': sp.eye(2)}, params=[])
    prog = parse_program(SOURCE)
    loop = loops(prog)[0]
    loop.invariant = (TRUE, QName('I'))
    loop.rank = parse_expr('2 - x')
    return ctx, prog, Generator(ctx).generate(prog, (TRUE, QName('I')), (parse_expr('x = 1'), QName('I')))


def notes(node, status):
    out = [node['note']] if node.get('entail') and node['status'] == status else []
    for k in node['kids']:
        out += notes(k, status)
    return out


def test_leaves_range():
    try:
        derive(0, 1)
    except RangeError as e:
        assert str(e) == 'x can be 2, outside its declared range 0..1', str(e)
    else:
        raise AssertionError('x leaves 0..1 at the loop exit, but generation did not stop')


def test_inside_range():
    ctx, prog, root = derive(0, 2)
    assert check_domains(ctx, prog) == []
    counts = summarize(root)
    assert counts.get('checked') == 3 and counts.get('fails') == 1, counts
    assert any('counterexample x=2' in n for n in notes(root, 'fails')), notes(root, 'fails')


if __name__ == '__main__':
    test_leaves_range()
    test_inside_range()
    print('ok')
