// Run with node app/test_run.cjs. Exercise the actual viewer functions without a DOM.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const source = fs.readFileSync(__dirname + '/app.js', 'utf8');
function section(start, end) {
  const i = source.indexOf(start), j = source.indexOf(end, i);
  assert.ok(i >= 0 && j > i);
  return source.slice(i, j);
}
const run = { path: [], visits: new Map(), env: {}, pc: 0, row: 0 };
const states = { byEnv: { 3: [
  { env: {}, q: 'one' }, { env: {}, q: 'zero' }, { env: {}, path: '1:m=1', q: 'other' },
] } };
const { ceval, stateAt, runInstr } = new Function('run', 'G',
  section('const STATES =', 'const fmtState =') +
  section('class RunError', 'function cevalOr(') +
  section('const pathKey =', 'function eventAt(') +
  section('function runInstr(', 'function renderRunbar(') +
  'return {ceval, stateAt, runInstr};')(run, { states });
const num = (v) => ({ t: 'num', v });
const bin = (op, l, r) => ({ t: 'bin', op, l, r });
const pow = bin('^', num(2), num(53));
const cond = bin('>', bin('+', pow, num(1)), pow);
assert.throws(() => runInstr({ kind: 'test', cond, yes: 1, no: 2, row: 3 }), /exact range/);
assert.equal(run.pc, 0);
assert.equal(run.row, 0);
assert.equal(ceval(bin('^', num(3), num(33)), {}), 5559060566555523);
assert.throws(() => ceval(num(9007199254740992), {}), /exact range/);
assert.equal(stateAt(3).q, 'one');
assert.equal(stateAt(3).q, 'zero');
assert.equal(stateAt(3), null);
run.path.push('1:m=1');
assert.equal(stateAt(3).q, 'other');
run.path.push('1:m=1');
assert.equal(stateAt(3), null);

// Replay the published QFT loop. The final false guard must show the exit phase immediately.
const window = {};
new Function('window', fs.readFileSync(__dirname + '/proofs/qftloop.gen.js', 'utf8'))(window);
const qft = window.QHL_EXAMPLES.qftloop;
const replay = new Function('G', 'rowOfLine',
  'const TY = G.types, TROWS = TY.rows;' +
  section('function typesInfo(', 'const rulesOf =') +
  section('const STATES =', 'const fmtState =') +
  section('class RunError', 'function runStep(') +
  section('function runInstr(', 'function renderRunbar(') +
  'return {runReset, nextInstr, runInstr, current: () => run, typesInfo};'
)(qft, {1: 1, 2: 2, 3: 3, 4: 4, 5: 5});
replay.runReset();
for (let i = 0; i < 8; i++) replay.runInstr(replay.nextInstr());
const exit = replay.current();
assert.equal(exit.env.l, 3);
assert.equal(exit.row, 5);
assert.equal(replay.nextInstr(), null);
assert.deepEqual(replay.typesInfo({key: '5', line: 5}, exit.env).gamma, qft.types.rows['5'].gamma);
assert.notDeepEqual(qft.types.rows['2'].gamma, qft.types.rows['5'].gamma);

// The factor on a,c is entangled, with b in a separate state.
const stateOf = new Function('G', 'esc', section('const STATES =', 'function gammaOf(') +
  'return stateOf;')({}, (s) => s);
assert.equal(stateOf(['a', 'b', 'c'], {'a,c': 'Φ⁺', b: '|0⟩'}), '(Φ⁺)<sub>a,c</sub> ⊗ (|0⟩)<sub>b</sub>');
assert.equal(stateOf(['m'], {m: 1, '@m': '|0⟩'}), '|0⟩');

// The automaton, tooltips and saved SVG must preserve the two levels of QPE powers.
const { plain, svgMath, labelLines } = new Function('foldHTML', 'tw', 'LBL',
  section('const SUBS =', 'const xmlEsc =') + section('function svgMath(', 'const pairHTML =') +
  section('function labelLines(', 'const labW =') +
  'return { plain, svgMath, labelLines };')((s) => s, () => 200, 12);
const u = 'U<sup>2<sup>2 − c</sup></sup>';
const upper = '<tspan baseline-shift="super" font-size="72%">';
assert.equal(svgMath(u), 'U' + upper + '2' + upper + '2 − c</tspan></tspan>');
assert.equal(plain(u), 'U^(2^(2 − c))');
assert.deepEqual(labelLines(['true', 'P + U<sup>2<sup>k + 1</sup></sup>']),
  ['true', 'P', '+ U<sup>2<sup>k + 1</sup></sup>']);

const probabilityProduct = new Function(section('function probabilityProduct(', 'function renderRunbar(') +
  'return probabilityProduct;')();
assert.equal(probabilityProduct({}), '1');
assert.equal(probabilityProduct({'1/2': 2}), '(1/2)<sup>2</sup>');
assert.equal(probabilityProduct({'12·cos(x)/25 + 1/2': 1, '1/2': 1}), '(12·cos(x)/25 + 1/2)·(1/2)');

// m := M[q[m]] reads the old m when deciding which wire to mark.
const sample = { env: {m: 0}, path: [], tracked: new Set(), probs: {} };
const dynamic = new Function('run', 'G', 'QS', 'eventAt', 'stateAt',
  section('function resolveQs(', 'function wiresSVG(') +
  section('class RunError', 'const INSTR =') +
  section('function runInstr(', 'function probabilityProduct(') +
  'return {resolveQs, runInstr};')(sample, {cvars: {m: [0, 1]}}, ['q[0]', 'q[1]'], () => null, () => null);
const measurement = {kind: 'measure', line: 2, x: 'm', refs: [{arr: 'q', idx: {t: 'var', n: 'm'}}]};
dynamic.runInstr({kind: 'measure', stmt: measurement, row: 2}, 1);
assert.equal(sample.env.m, 1);
assert.deepEqual(dynamic.resolveQs(measurement, sample.beforeMeasurement), ['q[0]']);

// Identical states do not collapse distinct outcomes of a three-outcome measurement.
const outs = [0, 1, 2].map((m) => ({m, assertion: ['m = ' + m, 'I']}));
const branches = outs.map(({m}) => ({m, path: '1:m=' + m, label: 'm=' + m, q: '|0⟩'}));
const layout = new Function('STATES', 'svgMath', 'plain',
  'const coarseAt = () => [], gammaOf = () => "same", tw = () => 50, labW = () => 50, labH = () => 25;' +
  'const onCls = () => "", lvl = onCls, holeCls = onCls, ext = () => {}, labels = [], label = (x,y,p) => labels.push([y,p]);' +
  section('function gammaHTML(', '/* ---------- program rows') +
  section('function layoutMeasure(', '/* roomy') +
  'return { gammaHTML, layoutMeasure, labels };')({1: {branches}}, svgMath, plain);
const html = layout.gammaHTML([], '1');
for (const {m} of outs) assert.ok(html.includes('>m=' + m + '</span>'));
const drawing = [];
layout.layoutMeasure({meas: 'M', x: 'm', qs: ['q'], text: 'm := M[q]', outcomes: outs}).draw(0, 0, drawing);
const routes = drawing.filter((s) => s.includes('marker-end')).map((s) => s.match(/ d="([^"]+)"/)[1]);
assert.equal(new Set(routes).size, 3);
assert.equal(new Set(layout.labels.map(([y]) => y)).size, 3);
