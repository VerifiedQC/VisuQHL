(function () {
  'use strict';

  /* Everything shown here is computed from the generator's output (proofs/*.gen.js). */
  const EXAMPLES = window.QHL_EXAMPLES || {};
  const KEYS = Object.keys(EXAMPLES);
  const KEY = KEYS.includes(location.hash.slice(1)) ? location.hash.slice(1) : KEYS[0];
  const G = EXAMPLES[KEY] || window.QHL_GENERATED;
  window.QHL_GENERATED = G;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  /* ---------- rule names, as the paper prints them ----------
     The data keeps the generator's short names (N[id].rule, which the code below tests). Whatever is printed for
     the user, on screen and in the exports, goes through ruleLabel. A compound such as "Seq + Conseq" is mapped
     part by part. Dist (the source paper's name of the formula) and unknown names stay as they are; the typing
     rules (T-Meas, G-Merge, …) are other names and do not come through here.
     Two entries are not rule names. arith is the third premise of (Rule-Loop-tot) and is shown as that condition.
     Loop is a while loop without a loop invariant, for which no rule application could be built. */
  const RULE_LABEL = {
    Skip: 'Axiom-Ski', Ass: 'Axiom-Ass', Init: 'Axiom-Init', Uni: 'Axiom-Uni', 'MeasΣ': 'Axiom-Meas',
    Seq: 'Rule-Seq', Cond: 'Rule-Cond', 'Loop-tot': 'Rule-Loop-tot', 'Loop-par': 'Rule-Loop-par', Conseq: 'Rule-Conseq',
    arith: 'φ → t ≥ 0',
    Loop: 'no loop invariant',
  };
  const FORMULA_LABELS = [RULE_LABEL.arith];  // labels that are formulas, not names: export.js sets them as math
  const ruleLabel = (rule) => String(rule == null ? '' : rule).split(' + ').map((r) => r.trim())
    .map((r) => (Object.prototype.hasOwnProperty.call(RULE_LABEL, r) ? RULE_LABEL[r] : r)).join(' + ');
  /* a label as HTML: a list "A + B + C" may break after a +, never inside a name (styles.css, .rn and .rule.list) */
  const ruleHTML = (label) => String(label).split(' + ').map((r) => `<span class="rn">${esc(r)}</span>`).join('&nbsp;+ ');

  /* ---------- derivation index ---------- */
  const N = {};
  const parent = {};
  const depth = {};
  (function walk(n, d, p) {
    N[n.id] = n;
    parent[n.id] = p;
    depth[n.id] = d;
    n.kids.forEach((k) => walk(k, d + 1, n.id));
  })(G.tree, 0, null);
  const ROOT = G.tree.id;
  const kidsOf = (id) => N[id].kids;
  const isLoop = (id) => /^Loop/.test(N[id].rule);

  const split = new Set();
  Object.keys(N).forEach((id) => {
    if (isLoop(id) && kidsOf(id).length) { split.add(id); split.add(kidsOf(id)[0].id); }
  });
  if (!split.size) kidsOf(G.tree.id).forEach((k) => { if (k.kids.length > 1) split.add(k.id); });
  let selected = ROOT;

  /* I, II, … XCIX: a large example has more than 16 steps (hubbardqsp starts with 29) */
  const ROMAN = Array.from({ length: 99 }, (_, i) => {
    let n = i + 1;
    let s = '';
    [[90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].forEach(([v, r]) => { while (n >= v) { s += r; n -= v; } });
    return s;
  });
  const isStep = (id) => id === ROOT || split.has(id);
  function stepOrder() {
    const out = [];
    (function post(id) { kidsOf(id).forEach((k) => post(k.id)); if (isStep(id)) out.push(id); })(ROOT);
    return out;
  }
  const stepName = (id) => ROMAN[stepOrder().indexOf(id)];
  function lvl(id) {
    const d = depth[id];
    if (d == null) return '';
    return d < 2 ? '' : 'lvl' + Math.min(d, 10);  // one colour per level; levels past 10 keep the last one
  }
  function isDescendant(id, anc) {
    for (let x = id; x; x = parent[x]) if (x === anc) return true;
    return false;
  }
  /* With several loops, a loop step is named by its guard, so "One iteration" says which loop. */
  const LOOPS = Object.keys(N).filter(isLoop);
  const guardOf = (lid) => {
    if (LOOPS.length < 2) return '';
    const m = plain(N[lid].prog || '').match(/^while (.*?) do\b/);
    return m ? ` (while ${m[1]})` : '';
  };
  function stepTitle(id) {
    if (id === ROOT) return 'Whole program';
    if (isLoop(id)) return `The loop${guardOf(id)}`;
    const p = parent[id];
    if (p && isLoop(p)) {
      const k = kidsOf(p).findIndex((x) => x.id === id);
      const t = ['One iteration', 'The loop ends', 'The counter stays non-negative'][k];
      return t ? t + guardOf(p) : ruleLabel(N[id].rule);
    }
    const prog = N[id].prog ? plain(N[id].prog) : '';
    if (!prog) return ruleLabel(N[id].rule);
    if (prog.length <= 48) return prog;
    /* a long fragment is named by its first and last command */
    const end = (last) => {
      let x = id;
      for (;;) {
        const ks = kidsOf(x).filter((k) => k.prog);
        if (isLoop(x) || !ks.length) return x;
        x = (last ? ks[ks.length - 1] : ks[0]).id;
      }
    };
    const a = plain(N[end(false)].prog);
    const b = plain(N[end(true)].prog);
    const t = a !== b && a.length + b.length < 60 ? `${a}; \u2026; ${b}` : prog;
    return t.length > 70 ? t.slice(0, 68) + '\u2026' : t;
  }

  /* ---------- judgments and status ---------- */
  const pair = (p) => (p[1] === '' ? p[0] : `(${p[0]},&nbsp;${p[1]})`);  // a Dist verification condition is classical only
  /* When an assignment or a measurement is selected, its pre- and postcondition are shown with the
     substitution marked: what it inserted (.sb) and the variable it replaced (.sbx). */
  const shown = (id) => (id === selected && N[id].marks ? N[id].marks : N[id]);
  function judgment(id, turnstile) {
    const n = N[id];
    if (n.entail) return `${pair(n.lhs)}&ensp;⊨&ensp;${pair(n.rhs)}`;
    const m = shown(id);
    return `${turnstile ? '⊢&ensp;' : ''}{${pair(m.pre)}}&ensp;${n.prog}&ensp;{${pair(m.post)}}`;
  }
  function stacked(id) {
    const n = N[id];
    if (n.entail) return `<span class="jl">${pair(n.lhs)}</span><span class="jl">⊨&ensp;${pair(n.rhs)}</span>`;
    const m = shown(id);
    return `<span class="jl">{${pair(m.pre)}}</span><span class="jl">${n.prog}</span><span class="jl">{${pair(m.post)}}</span>`;
  }
  const STATUS = { checked: '✓', tested: '≈', fails: '✗', hole: '?' };
  const STATUS_WORD = { checked: 'checked', tested: 'tested numerically', fails: 'fails', hole: 'hole' };
  function badge(id) {
    const n = N[id];
    const m = STATUS[n.status];
    return m ? `<span class="st st-${n.status}" title="${STATUS_WORD[n.status]}: ${esc(n.note)}">${m}</span>` : '';
  }
  /* the labels (not the data names) of the steps and rules below a node, each once */
  function collapsedRules(id) {
    const steps = [];
    const rules = [];
    const add = (arr, r) => { if (r && !arr.includes(r)) arr.push(r); };
    (function go(x) {
      kidsOf(x).forEach((k) => (split.has(k.id) ? add(steps, 'Step ' + stepName(k.id)) : go(k.id)));
      ruleLabel(N[x].rule).split(' + ').forEach((r) => add(rules, r));
    })(id);
    return steps.concat(rules).join(' + ');
  }
  function worstStatus(id) {
    const order = ['fails', 'hole', 'tested', 'checked'];
    let worst = null;
    (function go(x) {
      const s = N[x].status;
      if (order.includes(s) && (worst == null || order.indexOf(s) < order.indexOf(worst))) worst = s;
      kidsOf(x).forEach((k) => go(k.id));
    })(id);
    return worst;
  }
  function premiseLabel(id) {
    if (split.has(id)) return `<span class="rule ref" data-goto="${id}">(Step ${stepName(id)})</span>`;
    const w = kidsOf(id).length ? worstStatus(id) : null;
    const extra = w && w !== 'checked' ? ` <span class="st st-${w}">${STATUS[w]}</span>` : '';
    const many = kidsOf(id).length > 0;  // a list of names, which may wrap
    return `<span class="rule${many ? ' list' : ''}">(${ruleHTML(many ? collapsedRules(id) : ruleLabel(N[id].rule))})</span>${badge(id)}${extra}`;
  }

  /* ---------- program structure ---------- */
  const QS = G.qubits;
  const lineStmt = {};
  (function index(s) {
    if (s.kind === 'seq') { s.items.forEach(index); return; }
    lineStmt[s.line] = s;
    if (s.kind === 'while') { lineStmt[s.end] = { kind: 'end', line: s.end, of: s }; index(s.body); }
    if (s.kind === 'if') { lineStmt[s.end] = { kind: 'end', line: s.end, of: s }; index(s.s1); index(s.s0); }
  })(G.program);
  const isQuantum = (s) => s && ['init', 'unitary', 'measure'].includes(s.kind);

  /* ---------- loci ----------
     From the locus type rules (generator/sessions.py, after Qafny): after each line the qubits are split into
     loci, groups of qubits that may be entangled, each with a type, Nor, Had or EN. The rules read only the
     program and the gate matrices. The computed states, where the example has them, are shown next to the types and
     are only used to check the rules. */
  const norm = (gs) => gs.map((g) => g.slice().sort((x, y) => QS.indexOf(x) - QS.indexOf(y)))
    .sort((g, h) => QS.indexOf(g[0]) - QS.indexOf(h[0]));
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const TY = G.types || null;
  const TROWS = (TY && TY.rows) || {};
  const PREV = (TY && TY.prev) || (G.states && G.states.prev) || {};  // line -> the line whose Γ comes just before it
  const DEFS = Object.assign({}, G.defs || {}, (TY && TY.defs) || {});
  const normGamma = (gm) => gm.map(([qs, t, ix]) => [norm([qs])[0], t, ix]).sort((a, b) => QS.indexOf(a[0][0]) - QS.indexOf(b[0][0]));
  const gammaAt = (key) => (key != null && TROWS[key] ? normGamma(TROWS[key].gamma) : null);
  const groupsOf = (gm) => gm.map((s) => s[0]);
  const INIT_GAMMA = gammaAt('pre') || QS.map((q) => [[q], null]);
  const together = (gs, q1, q2) => gs.some((g) => g.includes(q1) && g.includes(q2));
  const CHECK = (TY && TY.check) || null;
  const coarseAt = (key) => (CHECK && CHECK.rows && CHECK.rows[key] ? CHECK.rows[key].coarse || [] : []);
  /* "Γ" in the column header opens this: what a locus is (the data's own definition), what an entry shows and
     where its states come from. How the rules compare with the states is a check made at generation, not shown. */
  DEFS.gamma = !TY ? 'no loci or types for this example.'
    : `the type environment after each line. ${DEFS.session || ''} Each entry is a locus: its qubits, its type (` +
      ['Nor', 'Had', 'EN'].map((t) => `<span class="nm" data-def="type-${t}">${t}</span>`).join(', ').replace(/, (?=[^,]*$)/, ' or ') +
      (G.states ? `) and, after ↦, the state it holds, ${esc(G.statesNote || 'computed by symbolic simulation')}. Factorization, names and probabilities use numerical samples and tolerances. Unknown means the simulator lost track of the state.`
        : `). The states are not shown${G.statesNote ? ` (${esc(G.statesNote)})` : ''}.`);

  /* ---------- Γ: loci, types and the example states ---------- */
  const STATES = G.states || {};
  /* the keys of a state entry that are not groups of qubits: a branch's outcome, label and history, a pass's values */
  const NOT_QUBITS = ['m', 'label', 'path', 'env'];
  const qubitPart = (st) => {
    const out = {};
    if (st) Object.keys(st).filter((k) => !NOT_QUBITS.includes(k)).forEach((k) => { out[k] = st[k]; });
    return out;
  };
  const fmtState = (s) => (s === 'any' ? '<span class="any">any</span>' : s);
  const missing = '<span class="warn" title="no example state given">–</span>';
  function stateOf(g, st) {
    if (!st) return null;
    const keys = Object.keys(st).filter((k) => !NOT_QUBITS.includes(k));
    const name = (k) => k.replace(/^@/, '');  // escaped metadata names in simulate.group_key
    const exact = keys.find((k) => name(k) === g.join(','));
    if (exact != null) return fmtState(st[exact]);
    const qubits = (k) => name(k).split(',');
    const parts = keys.filter((k) => qubits(k).every((q) => g.includes(q)));
    const covered = parts.flatMap(qubits);
    if (parts.length && covered.length === g.length && g.every((q) => covered.includes(q))) {
      // A product on (a,c) and (b) cannot be read positionally in the order a,b,c.
      parts.sort((a, b) => g.indexOf(qubits(a)[0]) - g.indexOf(qubits(b)[0]));
      return parts.map((k) => `(${fmtState(st[k])})<sub>${esc(name(k))}</sub>`).join(' ⊗ ');
    }
    return missing;
  }
  /* one entry per locus: its qubits, its type with the bit or phase the rules derived, e.g. Had(0.x₀x₁), and,
     where the example has states, the state it holds (↦) */
  function gammaOf(gm, st, coarse) {
    const cs = (coarse || []).map((c) => c.join(','));
    return gm.map(([g, t, ix]) => {
      const lab = G.states ? stateOf(g, st) : null;
      const val = lab != null ? ` ↦ ${lab}` : '';
      const ty = t ? ` : <span class="nm" data-def="type-${t}">${t}</span>${ix != null ? `(${ix})` : ''}` : '';
      const cons = cs.includes(g.join(',')) ? ' cons' : '';
      return g.length > 1 ? `<span class="grp ent${sessionCls(g)}${cons}">{${g.join(', ')}}${ty}${val}</span>`
        : `<span class="grp${cons}">${g[0]}${ty}${val}</span>`;
    }).join('<span class="sep">,</span>');
  }
  function gammaHTML(gm, key) {
    const st = STATES[key];
    const coarse = coarseAt(key);
    if (!st || !st.branches) return gammaOf(gm, st, coarse);
    /* The data has one branch per outcome history that reaches the line (label: the outcomes in order, e.g. m=1, m=0).
       Histories can share a row only for the same final outcome and the same displayed state. A row is labelled by the last outcome of
       its histories when they all end with the same one and no other row of the line ends with it (RUS's od: m=0 for
       every successful round, m=1 for the run that used up its rounds), else by its history's label or its histories'
       labels joined with " / ", so that no two rows of a line carry the same label.
       Run mode keeps every history apart (stateAt, eventAt). */
    const rows = [];
    const lastOf = (b) => (b.path ? b.path.split(' ').pop().split(':')[1] : b.label || '–');
    st.branches.forEach((b) => {
      const html = gammaOf(gm, b, coarse);
      const row = rows.find((r) => r.html === html && lastOf(r.bs[0]) === lastOf(b));
      if (row) row.bs.push(b); else rows.push({ html, bs: [b] });
    });
    const short = rows.map(({ bs }) => { const lasts = [...new Set(bs.map(lastOf))]; return lasts.length === 1 ? lasts[0] : null; });
    return rows.map(({ html, bs }, i) => {
      const own = short[i] != null && short.filter((s) => s === short[i]).length === 1;
      const label = own ? short[i] : bs.length === 1 ? bs[0].label || '–' : bs.map((b) => b.label || '–').join(' / ');
      return `<div class="br"><span class="bt b${bs[0].m}">${label}</span>${html}</div>`;
    }).join('');
  }

  /* ---------- program rows ---------- */
  const ROWS = [];
  ROWS.push({ key: 'pre', spec: 'pre', html: `{ ${pair(G.tree.pre)} }`, gamma: INIT_GAMMA, beforeGamma: INIT_GAMMA,
    groups: groupsOf(INIT_GAMMA), before: groupsOf(INIT_GAMMA), node: ROOT });
  let lastGamma = INIT_GAMMA;
  G.source.forEach((raw, idx) => {
    const line = idx + 1;
    if (!raw.trim()) return;
    const s = lineStmt[line];
    const indent = raw.length - raw.trimStart().length;
    let html;
    if (!s) html = esc(raw.trim());
    else if (s.kind === 'while') html = `<b>while</b> ${s.condText} <b>do</b>`;
    else if (s.kind === 'if') html = `<b>if</b> ${s.condText} <b>then</b>`;
    else if (s.kind === 'end') html = `<b>${s.of.kind === 'while' ? 'od' : 'fi'}</b>`;
    else if (s.kind === 'assert') html = s.assertion ? `{ ${pair(s.assertion)} }` : esc(raw.trim());
    else html = s.text + (raw.trim().endsWith(';') ? ';' : '');
    const beforeGamma = gammaAt(PREV[line]) || lastGamma;
    const gamma = gammaAt(String(line)) || lastGamma;
    lastGamma = gamma;
    let node = s ? (s.kind === 'end' ? s.of.node : s.node) : null;
    if (node && N[node] && N[node].rule === 'Conseq' && kidsOf(node).length && isLoop(kidsOf(node)[0].id)) node = kidsOf(node)[0].id;
    ROWS.push({ key: String(line), line, html, indent, stmt: s, gamma, beforeGamma, groups: groupsOf(gamma), before: groupsOf(beforeGamma),
      prevKey: PREV[line], node, env: TROWS[String(line)] && TROWS[String(line)].env, spec: s && s.kind === 'assert' ? 'ann' : undefined });
  });
  const FINAL_GAMMA = gammaAt('post') || lastGamma;
  ROWS.push({ key: 'post', spec: 'post', html: `{ ${pair(G.tree.post)} }`, gamma: FINAL_GAMMA, beforeGamma: FINAL_GAMMA,
    groups: groupsOf(FINAL_GAMMA), before: groupsOf(FINAL_GAMMA), node: ROOT });
  const rowOfLine = {};
  ROWS.forEach((r, i) => { if (r.line) rowOfLine[r.line] = i; });

  /* ---------- one colour per entangled group ----------
     Qubits that are not entangled stay black. A group that forms from unentangled qubits takes the next colour.
     A group that grows, or loses a qubit to a measurement or reset, keeps the colour of the group it came from
     (the oldest colour when several groups meet). A group has the same colour on every line it appears on. */
  const SESSION = {};
  (function colourGroups() {
    const key = (g) => g.join(',');
    let next = 0;
    ROWS.forEach((r, i) => {
      const s = r.stmt;
      let prev;
      if (r.spec === 'pre') prev = [];
      else if (s && s.kind === 'end') prev = ROWS.slice(rowOfLine[s.of.line], i).flatMap((x) => x.groups);  // whatever met inside the loop or if
      else if (s && s.kind !== 'while' && s.kind !== 'if') prev = r.before;
      else prev = ROWS[i - 1].groups;  // a loop head: the groups on entry
      r.groups.filter((g) => g.length > 1 && !(key(g) in SESSION)).forEach((g) => {
        const from = prev.filter((h) => h.length > 1 && key(h) in SESSION && h.some((q) => g.includes(q))).map((h) => SESSION[key(h)]);
        SESSION[key(g)] = from.length ? Math.min(...from) : next++;
      });
    });
    /* a group that only a later pass through a loop shows (in the run bar): the colour of a group it overlaps */
    const later = (TY && TY.byEnv) || {};
    Object.keys(later).sort((a, b) => a - b).forEach((line) => later[line].forEach((e) => {
      groupsOf(normGamma(e.gamma)).filter((g) => g.length > 1 && !(key(g) in SESSION)).forEach((g) => {
        const from = Object.keys(SESSION).filter((h) => h.split(',').some((q) => g.includes(q))).map((h) => SESSION[h]);
        SESSION[key(g)] = from.length ? Math.min(...from) : next++;
      });
    }));
  })();
  const SESSION_COLOURS = 4;  // .s0 … .s3 in styles.css
  /* ' s0', ' s1', … for an entangled group; '' for a single qubit */
  function sessionCls(g) {
    const n = g && g.length > 1 ? SESSION[g.join(',')] : undefined;
    return n == null ? '' : ` s${n % SESSION_COLOURS}`;
  }
  /* what a line does to the loci, as its rule says. merge: the locus a gate rule formed, in its colour.
     split: the qubits a measurement or reset took out of a locus, in grey. On the selected line, a line without
     either tag names the rules it used. Clicking a tag opens why the rules apply here and each rule's text. A row on
     which the rules keep together qubits whose computed state factors is tagged conservative. */
  function typesInfo(r, env) {
    if (!r || r.key == null) return null;
    const passes = env && r.line != null && TY && TY.byEnv ? TY.byEnv[String(r.line)] : null;
    if (!passes) return TROWS[r.key] || null;
    // The analysis tracks exactly the bounded variables already assigned on this path.
    // A key missing a written variable may describe a different branch.
    return passes.find((e) => Object.keys(e.env).length === run.tracked.size &&
      Object.keys(e.env).every((x) => run.tracked.has(x) && env[x] === e.env[x])) || null;
  }
  const rulesOf = (inf) => (inf && inf.rule ? inf.rule.filter((x, k, a) => a.indexOf(x) === k) : []);
  /* the definition behind a tag, registered under a name of its own: the reasons, then the rules with their text */
  function typingDef(name, inf) {
    if (!DEFS[name]) {
      const why = (inf.why || []).map((w) => esc(String(w).replace(/\.\s*$/, ''))).join('; ');
      DEFS[name] = (why ? `${why}.` : '') + rulesOf(inf).map((x) => `<div class="drule">${DEFS['rule-' + x] || `(${esc(x)})`}</div>`).join('');
    }
    return name;
  }
  /* opts.at: a name for this line (or pass) that the tag's definition is kept under; opts.rules: also name the rules
     of a line with neither merge nor split; opts.cons: the conservative tag */
  function tagsHTML(inf, opts) {
    if (!inf) return '';
    const o = opts || {};
    const def = () => typingDef(`typing:${o.at}`, inf);
    const tags = [];
    if (inf.merge) {
      const qs = norm([inf.merge])[0];
      tags.push(`<span class="tag nm${sessionCls(qs)}" data-def="${def()}">merge ${qs.join(', ')}</span>`);
    }
    if (inf.split) tags.push(`<span class="tag nm" data-def="${def()}">split ${inf.split.join(', ')}</span>`);
    if (!tags.length && o.rules && rulesOf(inf).length) tags.push(`<span class="tag nm" data-def="${def()}">${rulesOf(inf).join(', ')}</span>`);
    if (o.cons) tags.push('<span class="tag cons"><span class="nm" data-def="conservative">conservative</span></span>');
    return tags.join('');
  }
  /* a later pass through a loop that the rules type differently from the pass the Γ column shows */
  const sameTyping = (a, b) => !!a && !!b && ['merge', 'split', 'rule', 'why'].every((k) => JSON.stringify(a[k] || null) === JSON.stringify(b[k] || null));

  /* the qubits a gate on q[l] acts on in the run's current classical state, or null */
  function resolveQs(gate, env) {
    const out = gate.refs.map((rf) => {
      if (rf.q) return rf.q;
      const v = cevalOr(rf.idx, env);
      return v == null || Number.isNaN(v) ? null : `${rf.arr}[${v}]`;
    });
    return out.every((q) => q && QS.includes(q)) ? out : null;
  }
  function wiresSVG(r, i, h) {
    const H = h || 32;  // h: the height of a row that its Γ cell makes taller (fitWires)
    const G0 = Math.floor((H - 18) / 2);
    const G1 = G0 + 18;
    const y0 = r.spec === 'pre' ? H / 2 : 0;
    const y1 = r.spec === 'post' ? H / 2 : H;
    const wx = (q) => 22 + 44 * QS.indexOf(q);
    const s = r.stmt;
    const gate = isQuantum(s) ? s : null;
    let out = '';
    const tint = (gs, q) => sessionCls(gs.find((g) => g.includes(q)));
    for (let i = 0; i + 1 < QS.length; i++) {
      const q1 = QS[i];
      const q2 = QS[i + 1];
      const xa = wx(q1);
      const xb = wx(q2);
      const inB = together(r.before, q1, q2);
      const inA = together(r.groups, q1, q2);
      if (gate) {
        if (inB && G0 > y0) out += `<rect class="band${tint(r.before, q1)}" x="${xa}" y="${y0}" width="${xb - xa}" height="${G0 - y0}"/>`;
        if (inA && y1 > G1) out += `<rect class="band${tint(r.groups, q1)}" x="${xa}" y="${G1}" width="${xb - xa}" height="${y1 - G1}"/>`;
      } else if (inA) {
        out += `<rect class="band${tint(r.groups, q1)}" x="${xa}" y="${y0}" width="${xb - xa}" height="${y1 - y0}"/>`;
      }
    }
    /* a wire takes its group's colour. On a gate line whose groups change, the old colour ends where the old band
       ends and the new one starts where the new band starts; in between the wire is black. */
    QS.forEach((q) => {
      const x = wx(q);
      const above = gate ? tint(r.before, q) : tint(r.groups, q);
      const below = tint(r.groups, q);
      out += above === below ? `<line class="wire${below}" x1="${x}" y1="${y0}" x2="${x}" y2="${y1}"/>`
        : `<line class="wire${above}" x1="${x}" y1="${y0}" x2="${x}" y2="${G0}"/><line class="wire" x1="${x}" y1="${G0}" x2="${x}" y2="${G1}"/>` +
          `<line class="wire${below}" x1="${x}" y1="${G1}" x2="${x}" y2="${y1}"/>`;
    });
    if (r.spec === 'pre') QS.forEach((q) => { out += `<text class="wlab" x="${wx(q) + 5}" y="${H / 2 - 4}">${q}</text>`; });
    if (gate) {
      /* a gate on q[l]: dashed over every qubit it may act on; during a run, solid on the ones it does */
      const here = gate.dyn && running && run.row === i
        ? resolveQs(gate, gate.kind === 'measure' ? run.beforeMeasurement : run.env) : null;
      const xs = (here || gate.may || gate.qs).map(wx);
      const lo = Math.min(...xs) - 15;
      const hi = Math.max(...xs) + 15;
      out += `<rect class="gate${gate.dyn && !here ? ' dyn' : ''}" x="${lo}" y="${G0}" width="${hi - lo}" height="${G1 - G0}" rx="2"/>`;
      if (gate.kind === 'measure') {
        const cx = (lo + hi) / 2;
        out += `<path class="meter" d="M${cx - 8} ${G1 - 3} A8 8 0 0 1 ${cx + 8} ${G1 - 3}"/>` +
          `<line class="meter" x1="${cx}" y1="${G1 - 3}" x2="${cx + 6}" y2="${G0 + 4}"/>` +
          `<text class="wlab" x="${hi + 3}" y="${(G0 + G1) / 2 + 3}">→${gate.x}</text>`;
      } else {
        const lab = gate.kind === 'init' ? '|0⟩' : (gate.glabel || gate.gate);
        out += `<text class="glab" x="${(lo + hi) / 2}" y="${(G0 + G1) / 2}" text-anchor="middle" dominant-baseline="central">${lab}</text>`;
      }
    }
    const width = 22 + 44 * (QS.length - 1) + 38;
    return `<svg class="wires" width="${width}" height="${H}" viewBox="0 0 ${width} ${H}">${out}</svg>`;
  }

  /* A row in a loop shows the first pass that reaches it. Where that pass has other classical values than the row
     above (apart from the variable the row assigns), the row names the values that changed, e.g. "s = 1". */
  function passLabel(i) {
    const r = ROWS[i];
    if (!r.env) return '';
    let j = i - 1;
    while (j >= 0 && !ROWS[j].env) j--;
    if (j < 0) return '';
    const prev = ROWS[j].env;
    const own = r.stmt && r.stmt.kind === 'assign' ? r.stmt.x : null;
    const differs = Object.keys(r.env).filter((x) => x !== own && x in prev && prev[x] !== r.env[x]);
    return differs.length ? `<span class="pass">${differs.map((x) => `${x} = ${r.env[x]}`).join(', ')}</span>` : '';
  }

  /* A row that its Γ cell makes taller than 32px gets its wires drawn over its whole height, so that wires and
     bands stay connected from row to row. Runs after every render and when the window or a pane changes size. */
  function fitWires() {
    const cells = [...$('program').querySelectorAll('tr[data-row] > td.wc')];
    const draw = (td, h) => { const i = +td.parentElement.dataset.row; td.innerHTML = wiresSVG(ROWS[i], i, h); };
    cells.forEach((td) => { if (td.firstChild.getAttribute('height') !== '32') draw(td); });
    const hs = cells.map((td) => td.clientHeight);
    cells.forEach((td, k) => { if (hs[k] > 32) draw(td, hs[k]); });
  }
  function renderProgram() {
    const hi = new Set(N[selected].lines || []);
    if (selected === ROOT) { hi.clear(); }
    /* the pane is titled Program, so the program column needs no header of its own */
    let h = '<table class="prog"><thead><tr><th class="pc"></th>' +
      `<th class="wc"><span class="m">${QS.join('&emsp;&ensp;')}</span></th>` +
      '<th class="gh"><span class="nm" data-def="gamma">Γ</span></th></tr></thead><tbody>';
    /* the line whose typing rules get a tag: the selected command's own line, or the one line that the selected node
       covers (a step of a loop's second proof, a verification condition of one command) */
    const own = (N[selected].lines || []).filter((l) => lineStmt[l]);
    const ruleLine = (r) => selected !== ROOT && (r.node === selected || (own.length === 1 && own[0] === r.line));
    ROWS.forEach((r, i) => {
      const cls = [r.spec ? 'spec' : '', r.line && hi.has(r.line) ? 'hi' : '', running && run.row === i ? 'cur' : ''].join(' ');
      const tags = tagsHTML(TROWS[r.key], { at: r.key, rules: ruleLine(r), cons: coarseAt(r.key).length > 0 });
      h += `<tr class="${cls}" data-row="${i}"><td class="pc m" style="padding-left:${10 + (r.indent || 0) * 9}px">${r.html}</td>` +
        `<td class="wc">${wiresSVG(r, i)}</td>` +
        `<td class="gam m">${tags}${(r.stmt || r.spec) && TY ? passLabel(i) + gammaHTML(r.gamma, r.key) : ''}</td></tr>`;
    });
    $('program').innerHTML = h + '</tbody></table>';
  }

  /* ---------- run (classical semantics from the program; quantum states from the example) ---------- */
  /* Reading a variable that has no value throws Unset: the run stops there (runStep) and names the variable, where JS
     would coerce null and take a branch (0 < null is false, null < 3 is true). */
  class RunError extends Error {}
  class Unset extends RunError {
    constructor(x) { super(`${x} has no value`); this.x = x; }
  }
  function exactInt(x) {
    if (!Number.isSafeInteger(x)) throw new RunError('integer outside the exact range of Run');
    return x;
  }
  function ceval(e, env) {
    switch (e.t) {
      case 'num': return exactInt(e.v);
      case 'bool': return e.v;
      case 'var': if (env[e.n] == null) throw new Unset(e.n); return exactInt(env[e.n]);
      case 'not': return !ceval(e.e, env);
      case 'monus': return exactInt(Math.max(ceval(e.l, env) - ceval(e.r, env), 0));
      default: {
        const a = ceval(e.l, env);
        const b = ceval(e.r, env);
        switch (e.op) {
          case '+': return exactInt(a + b);
          case '-': return exactInt(a - b);
          case '*': return exactInt(a * b);
          case '^': {
            if (b < 0 || (Math.abs(a) > 1 && b > 52)) throw new RunError('power outside the exact range of Run');
            if (Math.abs(a) <= 1) return b === 0 ? 1 : a === -1 && b % 2 === 0 ? 1 : a;
            return exactInt(Number(BigInt(a) ** BigInt(b)));
          }
          case '=': return a === b;
          case '!=': return a !== b;
          case '<': return a < b;
          case '<=': return a <= b;
          case '>': return a > b;
          case '>=': return a >= b;
          case 'and': return a && b;
          case 'or': return a || b;
          default: throw new RunError('unsupported expression');
        }
      }
    }
  }
  /* for drawing: null where a variable has no value */
  function cevalOr(e, env) {
    try { return ceval(e, env); } catch (err) { if (err instanceof RunError) return null; throw err; }
  }
  /* compile the program to instructions: {stmt, next} or branch nodes */
  const INSTR = [];
  function compile(s, next) {
    if (s.kind === 'seq') return s.items.reduceRight((nx, t) => compile(t, nx), next);
    if (s.kind === 'while') {
      const head = INSTR.length;
      INSTR.push(null);
      const body = compile(s.body, head);
      // The header is typed under the true guard. Its false branch has the exit row's Γ.
      INSTR[head] = { row: rowOfLine[s.line], exit: rowOfLine[s.end], kind: 'test', cond: s.cond, yes: body, no: next };
      return head;
    }
    if (s.kind === 'if') {
      const end = INSTR.length;
      INSTR.push({ row: rowOfLine[s.end], kind: 'end', next });
      const k = INSTR.length;
      INSTR.push(null);
      INSTR[k] = { row: rowOfLine[s.line], kind: 'test', cond: s.cond, yes: compile(s.s1, end), no: compile(s.s0, end) };
      return k;
    }
    INSTR.push({ row: rowOfLine[s.line], kind: s.kind, stmt: s, next });
    return INSTR.length - 1;
  }
  const POST = -2;
  const ENTRY = compile(G.program, POST);
  /* The values the run starts from. An input, a variable that the program reads before assigning it (RUS's bound N)
     or that only the specification mentions, takes the value the generator fixed for the simulation, so that the
     precomputed states (stateAt) belong to this run: the run defaults G.run, else, for a variable the program
     never assigns, the value that every pass in states.byEnv has (QPE's x, fixed in the simulation).
     Every other variable starts without a value; a loop counter is assigned before it is read, so it needs none. */
  const ASSIGNED = new Set();
  (function walk(s) {
    if (s.kind === 'assign' || s.kind === 'measure') ASSIGNED.add(s.x);
    [...(s.items || []), s.body, s.s1, s.s0].forEach((t) => { if (t) walk(t); });
  })(G.program);
  const RUN_IN = {};
  (function () {
    const passes = Object.values(STATES.byEnv || {}).flat();
    Object.keys(G.cvars).filter((x) => !ASSIGNED.has(x) && passes.length).forEach((x) => {
      const vs = [...new Set(passes.map((p) => p.env[x]))];
      if (vs.length === 1 && Number.isInteger(vs[0])) RUN_IN[x] = vs[0];
    });
    Object.keys(G.run || {}).filter((x) => x in G.cvars).forEach((x) => { RUN_IN[x] = G.run[x]; });
  })();
  let run = null;
  let running = false;  // run mode: the run row and the ▸ at the current line are shown only while it is on
  function runReset() {
    const env = {};
    Object.keys(G.cvars).forEach((v) => { env[v] = v in RUN_IN ? RUN_IN[v] : null; });
    /* stopped: reason the run stopped. path: the outcomes taken so far, one "line:x=outcome"
       per measurement, in order (the simulation's path keys, generator/simulate.py). probs: factor -> how often. */
    run = { pc: ENTRY, row: 0, env, q: Object.assign({}, STATES.pre || {}), probs: {}, path: [], visits: new Map(), tracked: new Set(), done: false, stopped: null };
  }
  const nextInstr = () => (run.pc === POST ? null : INSTR[run.pc]);
  const pathKey = () => run.path.join(' ');
  /* A line can be visited repeatedly even with identical classical values. Only the exact
     history and visit number identify its state. Do not reuse a state beyond the simulation. */
  function stateAt(line) {
    const path = pathKey();
    const key = line + ':' + path;
    const visit = run.visits.get(key) || 0;
    run.visits.set(key, visit + 1);
    const rows = STATES.byEnv && STATES.byEnv[String(line)];
    if (rows) {
      const r = rows.filter((row) => (row.path || '') === path)[visit];
      if (!r || Object.keys(r.env).some((x) => run.env[x] != null && run.env[x] !== r.env[x])) return null;
      return qubitPart(r);
    }
    const st = STATES[String(line)];
    if (!st || visit) return null;
    if (!st.branches) return path ? null : st;
    const branch = st.branches.find((b) => (b.path || '') === path);
    return branch ? qubitPart(branch) : null;
  }
  /* the measurement event the run is at: the simulation's record of this line reached along the run's outcomes so far
     (G.probs[line][history], generator/simulate.py), with the conditional probability of each outcome; null where the
     simulation did not get there */
  function eventAt(s) {
    const evs = G.probs && G.probs[String(s.line)];
    return (evs && evs[pathKey()]) || null;
  }
  function runStep(outcome) {
    if (run.done || run.stopped) return;
    if (run.pc === POST) { run.row = ROWS.length - 1; run.done = true; selected = ROOT; render(); return; }
    const ins = INSTR[run.pc];
    if (ins.kind === 'measure' && outcome == null) return;
    try {
      runInstr(ins, outcome);
    } catch (err) {
      if (!(err instanceof RunError)) throw err;
      run.stopped = err.message;  // the run stays at this instruction, and the run bar names the variable
    }
    selected = ROWS[run.row].node || selected;
    render();
  }
  /* one instruction; ceval throws before the run advances */
  function runInstr(ins, outcome) {
    if (ins.kind === 'test') {
      const take = ceval(ins.cond, run.env);
      run.pc = take ? ins.yes : ins.no;
      run.row = !take && ins.exit != null ? ins.exit : ins.row;
    } else {
      const s = ins.stmt;
      if (ins.kind === 'assign') run.env[s.x] = ceval(s.e, run.env);
      if ((ins.kind === 'assign' || ins.kind === 'measure') && Array.isArray(G.cvars[s.x])) run.tracked.add(s.x);
      run.row = ins.row;
      if (ins.kind === 'measure') {
        /* the factor is this event's probability of the outcome, given the outcomes before it ('?' if not simulated) */
        const ev = eventAt(s);
        const p = ev && ev.p[outcome] != null ? ev.p[outcome] : '?';
        // A target such as q[m] is resolved before m receives the outcome.
        run.beforeMeasurement = { ...run.env };
        run.env[s.x] = outcome;
        run.path.push(`${s.line}:${s.x}=${outcome}`);
        if (p !== '1') run.probs[p] = (run.probs[p] || 0) + 1;
        run.q = stateAt(s.line);
      } else if (ins.kind === 'init' || ins.kind === 'unitary') {
        run.q = stateAt(s.line);  // null: not simulated for this pass; it stays so until a line has a state again
      }
      run.pc = ins.next;
    }
  }
  function probabilityProduct(probs) {
    const factors = Object.entries(probs);
    return factors.map(([p, count]) => {
      if (count > 1) return `(${p})<sup>${count}</sup>`;
      return factors.length > 1 ? `(${p})` : p;
    }).join('·') || '1';
  }
  /* The run row, shown in run mode only: the controls, then three labelled groups. Variables: the classical values.
     State: the loci of the current pass with their states. Probability: of the outcomes picked so far. */
  function renderRunbar() {
    const bar = $('runbar');
    const tog = $('runToggle');
    if (tog) {
      tog.textContent = running ? 'Exit run' : 'Run';
      tog.setAttribute('aria-pressed', String(running));
      tog.title = running ? 'Leave run mode' : 'Step through an execution';
    }
    bar.hidden = !running;
    if (!running) { bar.innerHTML = ''; return; }
    const val = (v) => (v == null ? '–' : v);
    const ins = nextInstr();
    let ctl = '';
    if (run.done) ctl += '<span class="rdone">finished</span>';
    else if (run.stopped) ctl += `<span class="rdone">stopped: ${esc(run.stopped)}</span>`;
    else if (ins && ins.kind === 'measure') {
      /* each outcome with its probability given the run's outcomes so far and this pass; one that cannot occur is off */
      const n = G.outcomes[ins.stmt.meas] || 2;
      const ev = eventAt(ins.stmt);
      for (let i = 0; i < n; i++) {
        const p = ev && ev.p[i] != null ? ev.p[i] : '';
        ctl += `<button type="button" class="btn b${i}" data-outcome="${i}"${p === '0' ? ' disabled' : ''}>${ins.stmt.x} = ${i}${p ? ` (p = ${p})` : ''}</button>`;
      }
    } else ctl += '<button type="button" class="btn" data-run="step">next step ▸</button>';
    ctl += '<button type="button" class="btn" data-run="reset">restart</button>';
    const vars = Object.keys(run.env).map((v) => `${v} = ${val(run.env[v])}`).join(', ');
    const probs = probabilityProduct(run.probs);
    const row = ROWS[run.row];
    const inf = typesInfo(row, run.env);  // a later pass through a loop has its own loci
    const gm = inf && inf.gamma ? normGamma(inf.gamma) : [];
    /* a pass that the rules type differently from the one the Γ column shows gets its own tag here */
    const first = row ? TROWS[row.key] : null;
    const passTag = inf && first && inf !== first && !sameTyping(inf, first)
      ? tagsHTML(inf, { at: `${row.key}@${Object.keys(inf.env || {}).map((x) => `${x}=${inf.env[x]}`).join(',')}`, rules: true }) : '';
    const group = (label, html, cls) => `<span class="rg${cls ? ' ' + cls : ''}"><span class="rl">${label}</span><span class="rv m">${html}</span></span>`;
    /* a pass the simulation did not reach (run.q null, stateAt): the loci and types, which the rules give for every
       pass, without states, as for an example that is not simulated, and a note where the states would be */
    const nosim = !gm.length ? '<span class="nosim">type unavailable for this pass</span>' : run.q ? '' : '<span class="nosim">not simulated for this pass</span>';
    bar.innerHTML = `<span class="rctl">${ctl}</span>${group('Variables', vars || '–')}` +
      (TY ? group('State', gammaOf(gm, run.q) + nosim + passTag, 'rst') : '') + group('Probability', probs);
  }

  /* ---------- automaton: laid out from the program structure ---------- */
  const SERIF = '"STIX Two Text", "Libertinus Serif", "Latin Modern Roman", Cambria, "Times New Roman", serif';
  const measureCtx = document.createElement('canvas').getContext('2d');
  function tw(text, size) { measureCtx.font = `${size || 13}px ${SERIF}`; return measureCtx.measureText(text).width; }
  const SUBS = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉', a: 'ₐ' };
  function plain(html) {
    return String(html)
      .replace(/<sub>([0-9a]+)<\/sub>/g, (_, t) => [...t].map((c) => SUBS[c]).join(''))
      .replace(/<sup>†<\/sup>/g, '†')
      .replace(/<sup>/g, '^(').replace(/<sub>/g, '_(').replace(/<\/su[bp]>/g, ')')
      .replace(/<[^>]+>/g, '')
      .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;|&ensp;|&emsp;/g, ' ').replace(/&amp;/g, '&');
  }
  const xmlEsc = (s) => esc(s).replace(/"/g, '&quot;');
  const FOLD = 16;
  const scratch = document.createElement('div');
  function foldHTML(html) {
    scratch.innerHTML = html;
    scratch.querySelectorAll('.sub').forEach((el) => {
      if (el.closest('.folded-done')) return;
      if (el.textContent.length > FOLD) { el.textContent = '\u2026'; el.classList.add('folded-done'); }
    });
    return scratch.innerHTML;
  }
  const LBL = 11.5;

  /* A loop's second premise ("the loop ends") proves the loop body a second time, and the automaton draws each
     command once, for the first proof. TWIN[id] is the node of the drawn proof that covers the same commands as
     node id of a second proof: the same program text on the same source lines. A verification condition goes with
     the step it belongs to. */
  const inEnds = {};  // node -> the "loop ends" premises it lies under, outermost first
  (function mark(id, under) {
    inEnds[id] = under;
    kidsOf(id).forEach((k, i) => mark(k.id, N[id].rule === 'Loop-tot' && i === 1 ? under.concat(k.id) : under));
  })(ROOT, []);
  const progKey = (id) => plain(N[id].prog || '') + '\u0001' + (N[id].lines || []).join(',');
  const DRAWN = {};
  Object.keys(N).forEach((id) => {
    if (!inEnds[id].length && N[id].prog) (DRAWN[progKey(id)] = DRAWN[progKey(id)] || []).push(id);
  });
  const TWIN = {};
  Object.keys(N).forEach((id) => {
    if (!inEnds[id].length || !N[id].prog) return;
    const c = DRAWN[progKey(id)] || [];
    const t = c.find((x) => N[x].rule === N[id].rule) || c[0];
    if (t) TWIN[id] = t;
  });
  const ownerOf = (id) => (N[id].entail && parent[id] ? parent[id] : id);
  /* what the automaton lights up for the selected node; twin: the selected node is in a second proof */
  function autoTarget() {
    const id = ownerOf(selected);
    return inEnds[id].length ? { id: TWIN[id] || null, twin: true } : { id, twin: false };
  }

  function loopNodeOf(s) {
    let n = s.node;
    if (n && N[n] && N[n].rule === 'Conseq' && kidsOf(n).length && isLoop(kidsOf(n)[0].id)) n = kidsOf(n)[0].id;
    return n;
  }
  function postOf(s) {
    const n = s.kind === 'while' ? loopNodeOf(s) : s.node;
    return n && N[n] && N[n].post ? N[n].post : null;
  }
  /* What fails or is missing is outlined in dashed orange: a node that is a hole or fails, a node one of whose own
     verification conditions fails, and a command whose consequence step fails. A command that no derivation step covers
     (inside a loop that has no invariant) gets a dashed grey outline. */
  const badStatus = (id) => !!(id && N[id] && (N[id].status === 'hole' || N[id].status === 'fails'));
  const badSide = (id) => !!(id && N[id] && kidsOf(id).some((k) => N[k.id].entail && badStatus(k.id)));
  function holeCls(id) {
    if (!id || !N[id]) return ' unproved';
    const p = parent[id];
    return badStatus(id) || badSide(id) || (p && N[p].rule === 'Conseq' && badSide(p)) ? ' holey' : '';
  }
  const regionCls = (id) => (badStatus(id) || badSide(id) ? ' holey' : '');

  /* Assertion labels sit in a lane above the boxes, so they never push boxes apart. Sub- and superscripts
     become tspans. Labels on the same lane that would overlap are lifted one lane up. */
  function svgMath(html) {
    return String(html)
      // Translate tags separately so each level of U^(2^(n-c)) keeps its own shift.
      .replace(/<[^>]+>/g, (tag) => {
        if (tag === '<sub>') return '<tspan baseline-shift="sub" font-size="72%">';
        if (tag === '<sup>') return '<tspan baseline-shift="super" font-size="72%">';
        return tag === '</sub>' || tag === '</sup>' ? '</tspan>' : '';
      })
      .replace(/&nbsp;|&ensp;|&emsp;/g, ' ');
  }
  const pairHTML = (p) => `(${foldHTML(p[0])}, ${foldHTML(p[1])})`;
  let LABELS = [];
  let EXT = { x: 0, y: 0 };
  const ext = (x, y) => { EXT.x = Math.max(EXT.x, x); EXT.y = Math.max(EXT.y, y); };
  const LINE = 12.5;
  /* An assertion label is a small stack: the classical part on top, the quantum part below it,
     the quantum part broken at top-level "+" so that no line gets too wide. */
  function labelLines(p) {
    const c = foldHTML(p[0]);
    const q = foldHTML(p[1]);
    // Break only outside scripts. Splitting inside an exponent would move terms to the baseline.
    let start = 0, depth = 0;
    const parts = [];
    for (const m of q.matchAll(/<\/?su[bp]>| (?=\+ |<b>else<\/b> )/g)) {
      if (m[0] !== ' ') depth += m[0][1] === '/' ? -1 : 1;
      else if (!depth) {
        parts.push(q.slice(start, m.index));
        start = m.index + 1;
      }
    }
    parts.push(q.slice(start));
    const lines = [];
    let cur = '';
    parts.forEach((piece) => {
      if (cur && tw(plain(cur + ' ' + piece), LBL) > 96) { lines.push(cur); cur = piece; } else cur = cur ? `${cur} ${piece}` : piece;
    });
    if (cur) lines.push(cur);
    return [c].concat(lines);
  }
  const labW = (p) => (p ? Math.max(...labelLines(p).map((l) => tw(plain(l), LBL))) : 0);
  const labH = (p) => (p ? labelLines(p).length * LINE : 0);
  function label(cx, yBottom, p, cls, anchor) {
    if (!p) return;
    const lines = labelLines(p);
    const w = Math.max(...lines.map((l) => tw(plain(l), LBL)));
    const a = anchor || 'middle';
    const x0 = a === 'middle' ? cx - w / 2 : a === 'start' ? cx : cx - w;
    LABELS.push({ x0, x1: x0 + w, yb: yBottom, h: lines.length * LINE, cx, a, cls: cls || '', lines, full: plain(pair(p)) });
    ext(x0 + w, yBottom);
  }
  function placeLabels() {
    const placed = [];
    LABELS.sort((u, v) => u.x0 - v.x0).forEach((l) => {
      let yb = l.yb;
      for (let k = 0; k < 4; k++) {
        const clash = placed.find((q) => q.x1 + 6 > l.x0 && l.x1 + 6 > q.x0 && yb > q.yb - q.h - 2 && yb - l.h - 2 < q.yb);
        if (!clash) break;
        yb = clash.yb - clash.h - 3;
      }
      l.yy = yb;
      placed.push({ x0: l.x0, x1: l.x1, yb, h: l.h });
    });
    /* all white halos first, then all text: a halo never covers a sub- or superscript of the line above */
    const text = (l, halo) => {
      const first = l.yy - (l.lines.length - 1) * LINE;
      const spans = l.lines.map((ln, k) => `<tspan x="${l.cx}" y="${first + k * LINE}"${k === 0 ? ' class="cpart"' : ''}>${svgMath(ln)}</tspan>`).join('');
      return halo ? `<text class="alab halo ${l.cls}" text-anchor="${l.a}" aria-hidden="true">${spans}</text>`
        : `<text class="alab ${l.cls}" text-anchor="${l.a}"><title>${xmlEsc(l.full)}</title>${spans}</text>`;
    };
    return LABELS.map((l) => text(l, true)).join('') + LABELS.map((l) => text(l, false)).join('');
  }

  /* A block: width w (to its exit on the main line), height h, main-line y, and draw(x, y0, out). */
  const GAP = 42;
  function layout(s, roomy) {
    if (s.kind === 'seq') return layoutSeq(s.items, roomy);
    if (s.kind === 'assert') return layoutPass();
    if (s.kind === 'while') return layoutWhile(s);
    if (s.kind === 'if') return layoutIf(s);
    if (s.kind === 'measure') return layoutMeasure(s);
    return layoutBox(s);
  }
  function layoutBox(s) {
    const text = svgMath(s.text);
    const w = Math.max(60, tw(plain(s.text)) + 26);
    return {
      w, h: 30, y: 15, box: true, top: 15,
      draw(x, y0, out) {
        out.push(`<g class="el${onCls(s.node)}" data-node="${s.node}"><rect class="shape ${lvl(s.node)}${holeCls(s.node)}" x="${x}" y="${y0}" width="${w}" height="30" rx="3"/>` +
          `<text x="${x + w / 2}" y="${y0 + 15}" text-anchor="middle" dominant-baseline="central">${text}</text></g>`);
        ext(x + w, y0 + 30);
      },
    };
  }
  /* a branch or loop body that is only assert lines: no command runs there, so the edge just goes on */
  function layoutPass() {
    const w = 24;
    return {
      w, h: 30, y: 15, top: 15,
      draw(x, y0, out) {
        out.push(`<path class="edge" d="M${x} ${y0 + 15} H${x + w}"/>`);
        ext(x + w, y0 + 30);
      },
    };
  }
  function layoutMeasure(s) {
    const text = svgMath(`${s.meas}[${s.qs.join(', ')}]`);
    const hw = Math.max(34, tw(plain(s.text)) / 2 + 6);
    const hh = 23;
    /* without a derivation (a loop with no invariant) the routes are still drawn, just without assertions */
    const outs = s.outcomes && s.outcomes.length ? s.outcomes
      : Array.from({ length: (G.outcomes && G.outcomes[s.meas]) || 2 }, (_, i) => ({ m: i, assertion: null }));
    const captions = outs.map((o) => o.assertion || [`${s.x} = ${o.m}`, '']);
    const lane = Math.max(48, ...captions.map((p) => labW(p) + 22));
    const L = hh + 14;
    /* the labels over the upper route and under the lower one belong to the block, so a region around it
       leaves room for them (ltop: how far the upper label reaches above the block's top) */
    const offsets = [-L];
    let below = L + 13;
    for (let i = 1; i < outs.length; i++) {
      const offset = i === 1 ? L : below + 12;
      offsets.push(offset);
      below = Math.max(offset + 13, offset + 5 + labH(captions[i]));
    }
    return {
      w: 2 * hw + lane + 14, h: L + 13 + below, y: L + 13, top: L + 13, ltop: Math.min(0, 8 - labH(captions[0])), diamond: hh, routes: true,
      draw(x, y0, out) {
        const cx = x + hw;
        const cy = y0 + L + 13;
        const xj = x + 2 * hw + lane;
        out.push(`<g class="el${onCls(s.node)}" data-node="${s.node}"><polygon class="shape ${lvl(s.node)}${holeCls(s.node)}" ` +
          `points="${cx - hw},${cy} ${cx},${cy - hh} ${cx + hw},${cy} ${cx},${cy + hh}"/>` +
          `<text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="central">${text}</text></g>`);
        outs.forEach((o, i) => {
          const up = i === 0;
          const ly = cy + offsets[i];
          const k = i < 2 ? `m${i}` : 'flow';
          // Give each outcome a distinct lane and arrow, even when all post-states coincide.
          const route = `M${cx} ${up ? cy - hh : cy + hh} V${ly} H${xj}`;
          const path = i < 2 ? route + ` V${up ? cy - 6 : cy + 6}` : route;
          if (i >= 2) out.push(`<path class="edge" d="M${xj} ${ly} V${cy + offsets[i - 1]}"/>`);
          out.push(`<g class="el" data-node="${s.node}" data-outcome-index="${o.m}"><path class="edge ${k}" d="${path}" marker-end="url(#ar-${k})"/></g>`);
          label(cx + 10, up ? ly - 5 : ly + 1.5 + labH(captions[i]), captions[i], k, 'start');
        });
        out.push(`<g class="el" data-node="${s.node}"><circle class="dot" cx="${xj}" cy="${cy}" r="4.5"/></g>`);
        out.push(`<path class="edge" d="M${xj + 4} ${cy} H${x + 2 * hw + lane + 14}"/>`);
        ext(xj + 14, cy + below);
      },
    };
  }
  /* roomy (a loop body): a label much wider than the gap gets a gap of its own width, so that it does
     not spread over the guard and the edge that leaves the loop */
  function layoutSeq(allItems, roomy) {
    const items = allItems.filter((t) => t.kind !== 'assert');
    if (!items.length) return layoutPass();
    if (items.length === 1) return layout(items[0]);
    const blocks = items.map((t) => layout(t));
    const top = Math.max(...blocks.map((b) => b.y), 15);
    const bottom = Math.max(...blocks.map((b) => b.h - b.y));
    const gaps = blocks.slice(0, -1).map((b, i) => {
      const lw = labW(postOf(items[i]));
      return b.routes ? Math.max(GAP, lw + 14) : roomy && lw > 2 * GAP ? lw + 14 : GAP;
    });
    const half = (b2) => (b2.box ? 15 : b2.diamond || 15);
    /* the highest point of the labels over the gaps and inside the blocks, relative to the top of this block */
    const ltop = Math.min(0, ...blocks.slice(0, -1).map((b, i) => {
      const p = postOf(items[i]);
      return p ? top - Math.max(half(b), half(blocks[i + 1])) - 6 - labH(p) : 0;
    }), ...blocks.map((b) => top - b.y + (b.ltop || 0)));
    /* A loop's body hangs below the main line and can reach further right than its guard: the next block
       starts after the body (full), while the main line leaves the loop at its guard (w). */
    const reach = (b) => Math.max(b.w, b.full || 0);
    const last = blocks[blocks.length - 1];
    const w = blocks.reduce((a, b, i) => a + (i < blocks.length - 1 ? reach(b) : b.w), 0) + gaps.reduce((a, g) => a + g, 0);
    return {
      w, full: w - last.w + reach(last), h: top + bottom, y: top, ltop, first: blocks[0], firstItem: items[0], last,
      draw(x, y0, out) {
        let cx = x;
        const ly = y0 + top;

        blocks.forEach((b, i) => {
          b.draw(cx, ly - b.y, out);
          b.drawnX = cx;
          const exit = cx + b.w;
          cx += i < blocks.length - 1 ? reach(b) : b.w;
          if (i < blocks.length - 1) {
            const gap = gaps[i];
            out.push(`<path class="edge" d="M${exit} ${ly} H${cx + gap - 2}" marker-end="url(#ar-flow)"/>`);
            label((exit + cx + gap) / 2, ly - Math.max(half(b), half(blocks[i + 1])) - 6, postOf(items[i]));
            cx += gap;
          }
        });
      },
    };
  }
  /* The loop: guard on the main line, body hanging underneath it (the yes edge drops straight into the
     first command when that is a box), the back edge running under the body to the loop head. */
  function layoutWhile(s) {
    const loopId = loopNodeOf(s);
    const loop = N[loopId];
    const bodyPrem = loop && kidsOf(loopId).length ? kidsOf(loopId)[0].id : null;
    const body = layout(s.body, true);
    const cond = svgMath(s.condText);
    const hw = tw(plain(s.condText)) / 2 + 22;
    const hh = 26;
    const headX = 8;
    const first = body.first || body;
    const dropIn = first.box;
    /* The body's precondition sits left of the yes edge: inside the region, over the first command, when the
       edge drops into it, else left of the region. The guard moves right when the label needs the room. */
    const pre = bodyPrem ? N[bodyPrem].pre : null;
    const gx = headX + Math.max(22 + hw, pre ? labW(pre) + (dropIn ? 26 : 16) : 0);
    const bodyX = dropIn ? Math.max(headX + 26, gx - first.w + 20) : gx + 18;
    /* The region keeps 12-14px around the body and reaches further up and left where a label inside it
       does, so that no label crosses its frame. It starts 6px below the guard. */
    const rTop = Math.min(-12, (body.ltop || 0) - 3, dropIn && pre ? body.y - 24 - labH(pre) : 0);
    const rLeft = Math.min(bodyX - 14, dropIn && pre ? gx - 14 - labW(pre) : Infinity);
    const bodyTop = 2 * hh + 10 - rTop;
    const backY = bodyTop + body.h + 22;
    const bodyW = Math.max(body.w, body.full || 0);  // a nested loop's body can reach past its guard
    const below = loop ? 5 + labH(loop.pre) : 10;  // room for the label under the back edge
    return {
      w: gx + hw, full: Math.max(gx + hw, bodyX + bodyW + 34), h: backY + below, y: hh + 4, top: hh + 4,
      draw(x, y0, out) {
        const cy = y0 + hh + 4;
        const bx = x + bodyX;
        const by = y0 + bodyTop;
        const ly = by + body.y;
        if (bodyPrem) {
          const r = { x: x + rLeft, y: by + rTop, w: bodyX + bodyW + 14 - rLeft, h: body.h + 10 - rTop };
          out.push(`<g class="el${onCls(bodyPrem)}" data-node="${bodyPrem}"><rect class="region ${lvl(bodyPrem)}${regionCls(bodyPrem)}" ` +
            `x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="10"/></g>`);
          BOUNDS[bodyPrem] = { x: r.x - 4, y: r.y - 4, w: r.w + 8, h: r.h + 8 };
        }
        out.push(`<g class="el${onCls(loopId)}" data-node="${loopId}"><circle class="dot" cx="${x + headX}" cy="${cy}" r="4.5"/></g>`);
        out.push(`<path class="edge" d="M${x + headX + 4} ${cy} H${x + gx - hw - 2}" marker-end="url(#ar-flow)"/>`);
        out.push(`<g class="el${onCls(loopId)}" data-node="${loopId}"><polygon class="shape${holeCls(loopId)}" ` +
          `points="${x + gx - hw},${cy} ${x + gx},${cy - hh} ${x + gx + hw},${cy} ${x + gx},${cy + hh}"/>` +
          `<text x="${x + gx}" y="${cy}" text-anchor="middle" dominant-baseline="central">${cond}</text></g>`);
        const entryY = dropIn ? ly - 15 : ly;
        out.push(dropIn
          ? `<path class="edge" d="M${x + gx} ${cy + hh} V${entryY - 2}" marker-end="url(#ar-flow)"/>`
          : `<path class="edge" d="M${x + gx} ${cy + hh} V${ly} H${bx - 2}" marker-end="url(#ar-flow)"/>`);
        out.push(`<text class="side" x="${x + gx + 6}" y="${cy + hh + 13}">yes</text>`);
        if (bodyPrem) label(x + gx - 8, (dropIn ? entryY : ly) - 6, pre, '', 'end');
        body.draw(bx, by, out);
        const last = body.last || body;
        const lastX = (last.drawnX != null ? last.drawnX : bx) + last.w;
        if (last.box) {
          const mx = lastX - last.w / 2;
          out.push(`<path class="edge" d="M${mx} ${ly + 15} V${y0 + backY} H${x + headX} V${cy + 6}" marker-end="url(#ar-flow)"/>`);
        } else {
          out.push(`<path class="edge" d="M${lastX} ${ly} H${lastX + 12} V${y0 + backY} H${x + headX} V${cy + 6}" marker-end="url(#ar-flow)"/>`);
        }
        if (loop) label(x + headX + 16, y0 + backY + 1.5 + labH(loop.pre), loop.pre, '', 'start');
        out.push(`<text class="side" x="${x + gx + hw + 5}" y="${cy + 14}">no</text>`);
        if (loopId) BOUNDS[loopId] = { x: x - 6, y: y0 - 6, w: Math.max(gx + hw + 60, bodyX + bodyW + 34), h: backY + below + 10 };
        ext(x + bodyX + bodyW + 30, y0 + backY + 8);
      },
    };
  }
  /* A branch: the condition diamond on the main line, the then-branch above it and the else-branch below,
     meeting again at a join dot. Each premise of the Cond rule is a region in its level colour. The yes
     and no edges carry the branch condition and what the branch needs, as the measurement routes do. */
  function branchLabel(id) {
    if (!id || !N[id]) return null;
    const ent = kidsOf(id).find((k) => N[k.id].entail);
    return [N[id].pre[0], ent ? N[ent.id].rhs[1] : N[id].pre[1]];
  }
  function layoutIf(s) {
    const prem = s.node && N[s.node] ? kidsOf(s.node).map((k) => k.id) : [];
    const lab1 = branchLabel(prem[0]);
    const lab0 = branchLabel(prem[1]);
    const b1 = layout(s.s1);
    const b0 = layout(s.s0);
    const cond = svgMath(s.condText);
    const hw = tw(plain(s.condText)) / 2 + 20;
    const hh = 24;
    const RP = 10;
    const f1 = b1.first || b1;
    const f0 = b0.first || b0;
    const drop1 = !!f1.box;
    const drop0 = !!f0.box;
    const lead = Math.max(34, drop1 ? 0 : labW(lab1) - hw + 26, drop0 ? 0 : labW(lab0) - hw + 26);
    const inner = Math.max(b1.w, b0.w);
    /* heights, from the top of the block: then-label, then-route, then-region, main line, else-region,
       else-route, else-label */
    const ra = labH(lab1) + 8;
    const t1 = drop1 ? ra + 6 + RP : Math.max(RP, ra - b1.y);
    const y1 = t1 + b1.y;
    const ya = drop1 ? ra : y1;
    const ym = Math.max(t1 + b1.h + RP + 12, ya + hh + 18);
    const t0 = drop0 ? ym + 12 + RP : Math.max(ym + 12 + RP, ym + hh + 18 - b0.y);
    const y0m = t0 + b0.y;
    const yb = drop0 ? t0 + b0.h + RP + 6 : y0m;
    const h = Math.max(t0 + b0.h + RP, yb + 6 + labH(lab0)) + 4;
    const xsOff = 2 * hw + lead;
    const xjOff = xsOff + inner + RP + 14;
    const w = xjOff + 14;
    return {
      w, h, y: ym, top: ym, routes: true,
      draw(x, y0, out) {
        const cx = x + hw;
        const cy = y0 + ym;
        const xs = x + xsOff;
        const xj = x + xjOff;
        [[prem[0], t1, b1], [prem[1], t0, b0]].forEach(([id, t, blk]) => {
          if (!id) return;
          out.push(`<g class="el${onCls(id)}" data-node="${id}"><rect class="region ${lvl(id)}${regionCls(id)}" fill="none" ` +
            `x="${xs - RP}" y="${y0 + t - RP}" width="${inner + 2 * RP}" height="${blk.h + 2 * RP}" rx="8"/></g>`);
          BOUNDS[id] = { x: xs - RP - 3, y: y0 + t - RP - 3, w: inner + 2 * RP + 6, h: blk.h + 2 * RP + 6, rx: 10 };
        });
        out.push(`<g class="el${onCls(s.node)}" data-node="${s.node}"><polygon class="shape ${lvl(s.node)}${holeCls(s.node)}" ` +
          `points="${cx - hw},${cy} ${cx},${cy - hh} ${cx + hw},${cy} ${cx},${cy + hh}"/>` +
          `<text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="central">${cond}</text></g>`);
        b1.draw(xs, y0 + t1, out);
        b0.draw(xs, y0 + t0, out);
        const mid = (blk, f) => (f.drawnX != null ? f.drawnX : xs) + f.w / 2;
        out.push(drop1
          ? `<path class="edge" d="M${cx} ${cy - hh} V${y0 + ya} H${mid(b1, f1)} V${y0 + t1 + f1.y - 17}" marker-end="url(#ar-flow)"/>`
          : `<path class="edge" d="M${cx} ${cy - hh} V${y0 + ya} H${xs - 2}" marker-end="url(#ar-flow)"/>`);
        out.push(drop0
          ? `<path class="edge" d="M${cx} ${cy + hh} V${y0 + yb} H${mid(b0, f0)} V${y0 + t0 + f0.y + 17}" marker-end="url(#ar-flow)"/>`
          : `<path class="edge" d="M${cx} ${cy + hh} V${y0 + yb} H${xs - 2}" marker-end="url(#ar-flow)"/>`);
        out.push(`<text class="side" x="${cx + 5}" y="${cy - hh - 5}">yes</text>`);
        out.push(`<text class="side" x="${cx + 5}" y="${cy + hh + 13}">no</text>`);
        if (lab1) label(cx + 10, y0 + ya - 5, lab1, '', 'start');
        if (lab0) label(cx + 10, y0 + yb + 4 + labH(lab0), lab0, '', 'start');
        const end = (blk) => (blk.last && blk.last.drawnX != null ? blk.last.drawnX + blk.last.w : xs + blk.w);
        out.push(`<path class="edge" d="M${end(b1)} ${y0 + y1} H${xj} V${cy - 6}" marker-end="url(#ar-flow)"/>`);
        out.push(`<path class="edge" d="M${end(b0)} ${y0 + y0m} H${xj} V${cy + 6}" marker-end="url(#ar-flow)"/>`);
        out.push(`<g class="el${onCls(s.node)}" data-node="${s.node}"><circle class="dot" cx="${xj}" cy="${cy}" r="4.5"/></g>`);
        out.push(`<path class="edge" d="M${xj + 4} ${cy} H${x + w}"/>`);
        if (s.node) BOUNDS[s.node] = { x: x - 6, y: y0 - 2, w: w + 8, h: h + 2 };
        ext(x + w, y0 + h);
      },
    };
  }
  let BOUNDS = {};
  let AUTO_NAT = null;  // the automaton's size before scaling
  let onCls = () => '';
  function terminal(x, y, w, text) {
    ext(x + w, y + 14);
    return `<g class="el" data-node="${ROOT}"><rect class="shape" x="${x}" y="${y - 14}" width="${w}" height="28" rx="14"/>` +
      `<text x="${x + w / 2}" y="${y}" text-anchor="middle" dominant-baseline="central">${text}</text></g>`;
  }
  /* Straight-line programs (no loop, branch or measurement) are drawn top to bottom. Every derivation node
     that proves a group of commands gets a rounded region in its level colour, so the regions nest exactly
     as the derivation does, and each box has the colour of the rule that proves its command. The
     assertions sit in a column on the right, level with the arrow they annotate. */
  const straightLine = (s) => (s.kind === 'seq' ? s.items.every(straightLine) : !['while', 'if', 'measure'].includes(s.kind));
  function renderVertical(out) {
    const atoms = [];
    (function collect(s) { if (s.kind === 'seq') s.items.forEach(collect); else if (s.kind !== 'assert') atoms.push(s); })(G.program);
    const groups = {};
    atoms.forEach((a, i) => {
      let child = a.node;
      for (let g = parent[a.node]; g && g !== ROOT; child = g, g = parent[g]) {
        const gr = groups[g] || (groups[g] = { first: i, last: i, kids: new Set() });
        gr.first = Math.min(gr.first, i);
        gr.last = Math.max(gr.last, i);
        gr.kids.add(child);
      }
    });
    const ids = Object.keys(groups);
    const hl = (g) => 1 + Math.max(0, ...[...groups[g].kids].filter((k) => groups[k]).map(hl));
    /* how many regions, from the command's own up to g, start (or end) at that command */
    const chain = (i, g) => { let n = 0; for (let x = parent[atoms[i].node]; x && x !== ROOT; x = parent[x]) { n++; if (x === g) break; } return n; };
    const opening = (i) => ids.filter((g) => groups[g].first === i).length;
    const closing = (i) => ids.filter((g) => groups[g].last === i).length;
    const pad = 8;
    const BH = 26;
    const BASE = 22;
    const bw = Math.max(70, ...atoms.map((a) => tw(plain(a.text)) + 26));
    const maxH = Math.max(0, ...ids.map(hl));
    const tagW = ids.some(isStep) ? 48 : 0;
    const cx = 10 + tagW + maxH * pad + bw / 2;
    const xLab = cx + bw / 2 + maxH * pad + 14;
    let y = 10;
    out.push(terminal(cx - 26, y + 14, 52, 'start'));
    y += 28;
    const edge = (gap, p) => {
      out.push(`<path class="edge" d="M${cx} ${y} V${y + gap - 2}" marker-end="url(#ar-flow)"/>`);
      if (p) label(xLab, y + gap / 2 + (labelLines(p).length - 1) * LINE / 2 + 4, p, '', 'start');
      y += gap;
    };
    const tops = [];
    atoms.forEach((a, i) => {
      edge(BASE + pad * ((i ? closing(i - 1) : 0) + opening(i)), i ? postOf(atoms[i - 1]) : G.tree.pre);
      tops[i] = y;
      out.push(`<g class="el${onCls(a.node)}" data-node="${a.node}"><rect class="shape ${lvl(a.node)}${holeCls(a.node)}" x="${cx - bw / 2}" y="${y}" width="${bw}" height="${BH}" rx="3"/>` +
        `<text x="${cx}" y="${y + BH / 2}" text-anchor="middle" dominant-baseline="central">${svgMath(a.text)}</text></g>`);
      y += BH;
    });
    edge(BASE + pad * closing(atoms.length - 1), G.tree.post);
    out.push(terminal(cx - 22, y + 14, 44, 'end'));
    ids.sort((u, v) => depth[u] - depth[v]).forEach((g) => {
      const { first, last } = groups[g];
      const w = bw + 2 * hl(g) * pad;
      const x0 = cx - w / 2;
      const y0 = tops[first] - chain(first, g) * pad;
      const y1 = tops[last] + BH + chain(last, g) * pad;
      out.push(`<g class="el${onCls(g)}" data-node="${g}"><rect class="region ${lvl(g)}${regionCls(g)}" fill="none" x="${x0}" y="${y0}" width="${w}" height="${y1 - y0}" rx="8"/></g>`);
      BOUNDS[g] = { x: x0 - 3, y: y0 - 3, w: w + 6, h: y1 - y0 + 6, rx: 10, tag: 'left' };
      ext(x0 + w + 3, y1 + 3);
    });
  }
  function renderAuto() {
    BOUNDS = {};
    LABELS = [];
    EXT = { x: 0, y: 0 };
    const tg = autoTarget();
    onCls = (node) => (node && tg.id && tg.id !== ROOT && (node === tg.id || isDescendant(node, tg.id)) ? (tg.twin ? ' on twin' : ' on') : '');
    if (straightLine(G.program)) {
      const out = [];
      renderVertical(out);
      finishAuto(out);
      return;
    }
    const prog = layout(G.program);
    const out = [];
    const top = prog.y + 34;
    const px = 6 + 52 + GAP;
    out.push(terminal(6, top, 52, 'start'));
    out.push(`<path class="edge" d="M58 ${top} H${px - 2}" marker-end="url(#ar-flow)"/>`);
    label(62, top - 21, G.tree.pre, '', 'start');
    prog.draw(px, top - prog.y, out);
    const postW = Math.max(...labelLines(G.tree.post).map((l) => tw(plain(l), LBL)));
    const ex = px + prog.w + Math.max(GAP, postW + 14);
    out.push(`<path class="edge" d="M${px + prog.w} ${top} H${ex - 2}" marker-end="url(#ar-flow)"/>`);
    label(px + prog.w + 6, top - 6, G.tree.post, '', 'start');
    out.push(terminal(ex, top, 44, 'end'));
    finishAuto(out);
  }
  function finishAuto(out) {
    const labelsSvg = placeLabels();
    const W = EXT.x + 10;
    const H = EXT.y + 10;
    /* Step names go in the bottom right corner of the outline, or, for the top-to-bottom layout, in a
       column on the left, level with the top of the outline. */
    const lefts = Object.values(BOUNDS).filter((b) => b.tag === 'left').map((b) => b.x);
    const tagX = lefts.length ? Math.min(...lefts) - 5 : 0;
    const tagYs = [];
    const outlines = stepOrder().filter((id) => id !== ROOT && BOUNDS[id]).map((id) => {
      const b = BOUNDS[id];
      let tx = b.x + b.w - 6;
      let ty = b.y + b.h - 6;
      if (b.tag === 'left') {
        tx = tagX;
        ty = b.y + 11;
        while (tagYs.some((t) => Math.abs(t - ty) < 12)) ty += 12;
        tagYs.push(ty);
      }
      return `<g class="outline"><rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="${b.rx || 12}"/>` +
        `<text x="${tx}" y="${ty}" text-anchor="end">Step ${stepName(id)}</text></g>`;
    });
    const minY = Math.min(0, ...LABELS.map((l) => l.yy - (l.lines.length - 1) * LINE - 12));  // top of the first line
    const defs = '<defs>' + ['flow', 'm0', 'm1'].map((k) =>
      `<marker id="ar-${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" class="mk-${k}"/></marker>`).join('') + '</defs>';
    const svg = $('auto');
    svg.setAttribute('viewBox', `0 ${Math.floor(minY)} ${Math.ceil(W)} ${Math.ceil(H - minY)}`);
    const box = svg.parentElement;
    AUTO_NAT = { w: W, h: H - minY };
    const sc = Math.min(1.5, Math.max(0.6, Math.min((box.clientWidth - 16) / W, (box.clientHeight - 8) / (H - minY))));
    svg.style.width = `${Math.ceil(W * sc)}px`;
    svg.style.height = `${Math.ceil((H - minY) * sc)}px`;
    const regions = out.filter((x) => x.includes('class="region'));
    const rest = out.filter((x) => !x.includes('class="region'));
    svg.innerHTML = defs + regions.join('') + outlines.join('') + rest.join('') + labelsSvg;
  }

  /* ---------- full tree ---------- */
  const treeFold = new Set();
  Object.keys(N).forEach((id) => { if (N[id].rule === 'Loop-tot' && kidsOf(id)[1]) treeFold.add(kidsOf(id)[1].id); });
  function T(id) {
    const n = N[id];
    if (treeFold.has(id)) {
      const w = worstStatus(id);
      return `<div class="tn ${lvl(id)}${id === selected ? ' sel' : ''}" data-node="${id}"><div class="tb"><span class="line"></span>` +
        `<span class="rule list">(${ruleHTML(collapsedRules(id))})</span>${w ? `<span class="st st-${w}">${STATUS[w]}</span>` : ''}` +
        `<button class="link" data-unfold="${id}" title="show this part of the derivation">show</button></div>` +
        `<div class="tc">${stacked(id)}</div></div>`;
    }
    const sel = id === selected ? ' sel' : '';
    const hole = n.status === 'hole' || n.status === 'fails' ? ' holey' : '';
    const ks = kidsOf(id);
    const tag = isStep(id) ? ` <span class="badge">${stepName(id)}</span>` : '';
    if (!ks.length) {
      return `<div class="tn ${lvl(id)}${sel}${hole}" data-node="${id}"><div class="tb"><span class="line"></span>` +
        `<span class="rule">(${ruleHTML(ruleLabel(n.rule))})</span>${badge(id)}</div><div class="tc">${stacked(id)}</div></div>`;
    }
    const tip = split.has(id) ? 'Merge this step back into its parent' : 'Split this subtree into its own step';
    const tog = id !== ROOT ? ` tog" data-toggle="${id}" title="${tip}` : '';
    const refold = TREE_FOLDABLE.has(id) ? `<button class="link" data-refold="${id}">hide</button>` : '';
    return `<div class="tn ${lvl(id)}${sel}${hole}" data-node="${id}"><div class="tp">${ks.map((k) => T(k.id)).join('')}</div>` +
      `<div class="tb"><span class="line"></span><span class="rule${tog}">(${ruleHTML(ruleLabel(n.rule))})</span>${tag}${refold}</div>` +
      `<div class="tc">${stacked(id)}</div></div>`;
  }
  const TREE_FOLDABLE = new Set(treeFold);
  let zoom = null;
  function fitTree() {
    const box = $('treeBox');
    const wrap = $('treeWrap');
    const tree = $('tree');
    tree.style.transform = 'none';
    tree.style.marginLeft = '0px';
    const avail = box.clientWidth - 30;
    const s = zoom != null ? zoom : Math.max(0.6, Math.min(1, avail / tree.offsetWidth));
    tree.style.transform = `scale(${s})`;
    const ml = Math.max(0, (avail - tree.offsetWidth * s) / 2);
    tree.style.marginLeft = ml + 'px';
    wrap.style.height = (tree.offsetHeight * s + 6) + 'px';
    wrap.style.width = Math.ceil(tree.offsetWidth * s + ml + 4) + 'px';
    wrap.style.overflow = 'hidden';
    fitTree.scale = s;
  }
  function renderTree() {
    $('tree').innerHTML = T(ROOT);
    fitTree();
  }

  /* ---------- steps ---------- */
  function renderSteps() {
    $('steps').innerHTML = stepOrder().map((id) => {
      const n = N[id];
      const rows = kidsOf(id).map((k) => {
        const canSplit = !split.has(k.id) && kidsOf(k.id).length > 0;
        const hole = k.status === 'hole' || k.status === 'fails' ? ' holey' : '';
        return `<div class="prem ${lvl(k.id)}${k.id === selected ? ' sel' : ''}${hole}" data-node="${k.id}">` +
          `<span class="j">${judgment(k.id, !k.entail)}</span>${premiseLabel(k.id)}` +
          (canSplit ? `<button class="link" data-split="${k.id}">split</button>` : '') + '</div>';
      }).join('');
      const hole = n.status === 'hole' ? ' holey' : '';
      return `<section class="frame" data-frame="${id}"><div class="ftitle"><span>${stepName(id)}. ${stepTitle(id)}</span>` +
        (id !== ROOT ? `<button class="link" data-merge="${id}">merge into parent</button>` : '') + '</div>' +
        `<div class="inf ${lvl(id)}${id === selected ? ' sel' : ''}${hole}" data-node="${id}">${rows}` +
        `<div class="bar"><span class="line"></span><span class="rule">(${ruleHTML(ruleLabel(n.rule))})</span>${badge(id)}</div>` +
        `<div class="concl"><span class="j">${judgment(id, true)}</span></div></div></section>`;
    }).join('');
  }

  /* ---------- detail bar ----------
     Only what no pane shows for the selected node: how a verification condition was checked (or its counterexample,
     or why it is a hole) and the substitution. The triple is in the tree and the steps, the states and loci are
     in the Γ column. With nothing to show, the bar is hidden. */
  /* G.matrixNotes: what the marks of the derivation assume and the generator did not prove exactly, one line each:
     a named predicate, gate or measurement whose legality rests on numeric evidence (qhlgen matrix_notes), and a Γ
     column whose rules were chosen on random samples (qhlgen payload). Shown at every selection, as one line that
     opens the list. README, "What the marks guarantee", says what a derivation without this line still assumes. */
  const MATRIX_NOTES = G.matrixNotes || [];
  let notesOpen = false;
  function notesHTML() {
    if (!MATRIX_NOTES.length) return '';
    const k = MATRIX_NOTES.length;
    return `<div><span class="sl">Notes</span><button type="button" class="link" data-mnotes aria-expanded="${notesOpen}" ` +
      `title="${notesOpen ? 'Hide' : 'List'} what is tested on samples and not proved">tested, not proved: ${k} note${k > 1 ? 's' : ''} ${notesOpen ? '▾' : '▸'}</button>` +
      (notesOpen ? `<ul class="note" style="margin:0 0 0 46px;padding-left:14px">${MATRIX_NOTES.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : '') + '</div>';
  }
  function renderStatus() {
    const n = N[selected];
    let h = notesHTML();
    if (n.note && n.status !== 'rule') {
      h += `<div><span class="sl">Check</span>${STATUS[n.status] ? `<span class="st st-${n.status}">${STATUS[n.status]}</span>&ensp;` : ''}` +
        `<span class="note">${esc(STATUS_WORD[n.status] || n.status)}: ${esc(n.note)}</span></div>`;
    }
    if (n.marks) {
      h += `<div><span class="sl">Subst</span><span class="m">${n.marks.subst}</span>` +
        '&ensp;<span class="note">— <span class="sb">inserted</span> in the precondition, <span class="sbx">replaced</span> in the postcondition</span></div>';
    }
    $('status').innerHTML = h;
    $('status').hidden = !h;
  }

  /* long subformulas fold to "…"; clicking opens them (same text opens everywhere). A subformula is keyed by its text
     before any "−" goes in: an open subformula inside an open one adds its own "−" to the outer one's text, so the
     key is kept on the element (data-fk) for the clicks to read. */
  const openFolds = new Set();
  function applyFolds(root) {
    root.querySelectorAll('.sub').forEach((el) => {
      if (el.parentElement.closest('.sub.fold')) return;
      if (el.querySelector('.sb, .sbx')) return;  // keep a marked substitution visible
      const t = plain(el.innerHTML);
      if (t.length <= FOLD) return;
      el.dataset.fk = t;
      if (openFolds.has(t)) {
        el.classList.add('open');
        el.insertAdjacentHTML('afterbegin', '<span class="fx" title="fold">\u2212</span>');
      } else {
        el.classList.add('fold');
        el.title = t;
      }
    });
  }
  /* definitions open below the line where the name was clicked; clicking again closes them */
  let openDefs = [];
  function anchorOf(el) {
    const host = el.closest('[data-row], .prem, .concl, .tc, .status > div, #runbar, #program thead tr');
    if (!host) return null;
    if (host.id === 'runbar') return '#runbar';
    if (host.parentElement && host.parentElement.tagName === 'THEAD') return '#program thead tr';
    if (host.dataset.row != null) return `[data-row="${host.dataset.row}"]`;
    if (host.classList.contains('prem')) return `.prem[data-node="${host.dataset.node}"]`;
    if (host.classList.contains('concl')) return `[data-frame="${host.closest('[data-frame]').dataset.frame}"] .concl`;
    if (host.classList.contains('tc')) return `.tn[data-node="${host.parentElement.dataset.node}"] > .tc`;
    return `.status > div:nth-child(${[...host.parentElement.children].indexOf(host) + 1})`;
  }
  function showDefs() {
    document.querySelectorAll('#runbar ~ .defrow').forEach((d) => d.remove());  // the run bar is redrawn only inside
    openDefs.forEach(({ name, at, label }) => {
      const host = document.querySelector(at);
      if (!host || !DEFS[name]) return;
      const html = `<span class="dn">${label || name}</span>${DEFS[name]}`;  // the name as clicked, e.g. ψ₁ or ph
      if (host.tagName === 'TR') host.insertAdjacentHTML('afterend', `<tr class="defrow"><td colspan="3" class="m"><div class="defbox">${html}</div></td></tr>`);
      else host.insertAdjacentHTML('afterend', `<div class="defrow m">${html}</div>`);
    });
    fitDefs();
  }
  /* a definition under a program line wraps at the width of the pane, not of the table, which can be wider (the
     long states of the QFT), and stays in view when the table is scrolled sideways (styles.css, .defbox) */
  function fitDefs() {
    const w = $('program').clientWidth - 46;
    document.querySelectorAll('#program .defbox').forEach((d) => { d.style.maxWidth = `${Math.max(200, w)}px`; });
  }
  /* After the selection changes, each pane scrolls inside itself to what it marks: the highlighted program lines, the
     node's own line and judgment in the tree, the marked commands and edges of the automaton, the rows in Steps (a step
     is a row of its parent's frame and the conclusion of its own: one of them in view is enough; else the one partly
     in view, else the first, its own frame). As with scrollIntoView and block 'nearest', a mark in view keeps its pane
     still and a mark out of view comes in at the nearer edge; unlike scrollIntoView, the page never scrolls. A mark
     larger than its pane shows its start, except in the pane just clicked, where the part clicked stays in view. The
     rectangles are read from the screen, so the scale of the tree and of the automaton needs no care.
     marks: one list of elements per mark; sideways: scroll horizontally too. */
  let clickedIn = null;  // the pane of the last click (set by the click handler below)
  function reveal(box, marks, sideways) {
    const b = box.getBoundingClientRect();
    const v = { top: b.top + box.clientTop, left: b.left + box.clientLeft };
    v.bottom = v.top + box.clientHeight;
    v.right = v.left + box.clientWidth;
    const rs = marks.filter((m) => m.length).map((m) => {
      const r = m.map((e) => e.getBoundingClientRect());
      const lo = (k) => Math.min(...r.map((x) => x[k])) - 4;  // 4px for the outline of .sel
      const hi = (k) => Math.max(...r.map((x) => x[k])) + 4;
      return { top: lo('top'), bottom: hi('bottom'), left: lo('left'), right: hi('right') };
    });
    const seen = (r) => r.top >= v.top && r.bottom <= v.bottom && (!sideways || (r.left >= v.left && r.right <= v.right));
    if (!rs.length || rs.some(seen)) return;
    const meets = (r) => r.top < v.bottom && r.bottom > v.top && (!sideways || (r.left < v.right && r.right > v.left));
    const r = rs.find(meets) || rs[0];
    const by = (lo, hi, v0, v1) => {
      if (lo >= v0 && hi <= v1) return 0;
      if (hi - lo > v1 - v0) return box === clickedIn && lo < v1 && hi > v0 ? 0 : lo - v0;
      return lo < v0 ? lo - v0 : hi - v1;
    };
    box.scrollTop += by(r.top, r.bottom, v.top, v.bottom);
    if (sideways) box.scrollLeft += by(r.left, r.right, v.left, v.right);
  }
  function revealSelected() {
    const all = (s) => [...document.querySelectorAll(s)];
    const tn = document.querySelector('#tree .tn.sel');
    reveal($('program'), [all('#program tr.hi')]);
    reveal($('treeBox'), [tn ? [...tn.children].filter((c) => c.matches('.tb, .tc')) : []], true);
    reveal($('auto').parentElement, [all('#auto .on')], true);
    reveal($('steps'), all('#steps .sel').map((e) => [e]));
  }
  function render() {
    for (let x = parent[selected]; x; x = parent[x]) treeFold.delete(x);  // the selected node is never inside a folded part
    renderRunbar();
    renderProgram();
    renderAuto();
    renderTree();
    renderSteps();
    renderStatus();
    ['program', 'tree', 'steps', 'status'].forEach((id) => applyFolds($(id)));
    showDefs();
    fitWires();
    fitTree();
    /* the bar at the bottom and the run row come and go with the selection and with run mode: when either changes
       height, the panes get their default heights again (autoSplit) and the automaton its scale */
    const hs = `${$('status').offsetHeight},${$('runbar').offsetHeight}`;
    if (hs !== render.heights) { render.heights = hs; relayout(); }
    /* the panes follow a new selection, made by a click, the run or a step reference; on loading they start at the top */
    if (selected !== render.shown) { if (render.shown) revealSelected(); render.shown = selected; }
  }
  function select(id) { if (id && N[id]) { selected = id; render(); } }

  /* ---------- clicks ---------- */
  document.addEventListener('click', (ev) => {
    clickedIn = ev.target.closest('.pb');
    if (ev.target.closest('[data-mnotes]')) { notesOpen = !notesOpen; render(); return; }
    const z = ev.target.closest('[data-zoom]');
    if (z) {
      const k = +z.dataset.zoom;
      zoom = k === 0 ? null : Math.min(1.6, Math.max(0.3, (fitTree.scale || 1) * (k > 0 ? 1.2 : 1 / 1.2)));
      fitTree();
      return;
    }
    const fx = ev.target.closest('.fx');
    if (fx) { openFolds.delete(fx.parentElement.dataset.fk); render(); return; }
    const fold = ev.target.closest('.sub.fold');
    if (fold) { openFolds.add(fold.dataset.fk); render(); return; }
    const nm = ev.target.closest('.nm[data-def]');
    if (nm) {
      const at = anchorOf(nm);
      const k = openDefs.findIndex((d) => d.name === nm.dataset.def && d.at === at);
      if (k >= 0) openDefs.splice(k, 1); else if (at) openDefs.push({ name: nm.dataset.def, at, label: nm.innerHTML });
      render();
      return;
    }
    if (ev.target.closest('.defrow')) return;
    const uf = ev.target.closest('[data-unfold],[data-refold]');
    if (uf) {
      if (uf.dataset.unfold) treeFold.delete(uf.dataset.unfold);
      else { treeFold.add(uf.dataset.refold); if (isDescendant(selected, uf.dataset.refold)) selected = uf.dataset.refold; }
      render();
      return;
    }
    if (ev.target.closest('#checks')) {
      const ents = Object.keys(N).filter((id) => N[id].entail);
      if (ents.length) { const k = (ents.indexOf(selected) + 1) % ents.length; select(ents[k]); }
      return;
    }
    if (ev.target.closest('#runToggle')) {
      running = !running;
      runReset();
      if (running) selected = ROOT;
      else openDefs = openDefs.filter((d) => d.at !== '#runbar');
      render();
      return;
    }
    const r = ev.target.closest('[data-run],[data-outcome]');
    if (r) {
      if (!running) return;
      if (r.dataset.run === 'reset') { runReset(); selected = ROOT; render(); } else if (r.dataset.run === 'step') runStep(); else runStep(+r.dataset.outcome);
      return;
    }
    const t = ev.target.closest('[data-toggle],[data-split],[data-merge],[data-goto],[data-node],[data-row]');
    if (!t) return;
    const d = t.dataset;
    if (d.toggle) { if (split.has(d.toggle)) split.delete(d.toggle); else split.add(d.toggle); selected = d.toggle; render(); return; }
    if (d.split) { split.add(d.split); selected = d.split; render(); return; }
    if (d.merge) { split.delete(d.merge); selected = parent[d.merge]; render(); return; }
    if (d.goto) {
      select(d.goto);
      const f = document.querySelector(`[data-frame="${d.goto}"]`);
      if (f) f.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }
    if (d.node) { select(d.node); return; }
    if (d.row) select(ROWS[+d.row].node || ROOT);
  });

  /* ---------- resizable panes ---------- */
  const grid = $('grid');
  /* the thickness of a scrollbar here (0 where scrollbars overlay the content) */
  function scrollbarSize() {
    if (scrollbarSize.v == null) {
      const d = document.createElement('div');
      d.style.cssText = 'position:absolute;top:-200px;width:100px;height:100px;overflow:scroll';
      document.body.appendChild(d);
      scrollbarSize.v = d.offsetHeight - d.clientHeight;
      d.remove();
    }
    return scrollbarSize.v;
  }
  /* Default heights follow the content, within limits: the program pane is as tall as the program, and the
     automaton pane as tall as the automaton at the scale its width allows. A gap the user has dragged keeps its
     place (--rowL, --rowR); these values are only the fallback. */
  function autoSplit() {
    const set = (name, pane, need, lo, hi) => {
      const colH = pane.parentElement.clientHeight;
      /* rounded up (and 1px to spare), so that a pane that fits its content never gets a scrollbar from rounding:
         a scrollbar would narrow the program and wrap its Γ tags */
      if (colH) grid.style.setProperty(name, (Math.ceil(Math.min(hi, Math.max(lo, (need + 1) / colH)) * 1000) / 10).toFixed(1) + '%');
    };
    const prog = document.querySelector('.p-prog');
    const pb = $('program');
    /* measured, and the new height set, without a scrollbar: one left over from the old height would narrow the
       table, wrap its Γ tags and keep itself, since the wrapped program is taller. The wires are drawn again for
       each layout (fitWires). */
    pb.style.overflow = 'hidden';
    fitWires();
    /* a table wider than the pane (the QFT examples) keeps its horizontal scrollbar, which takes height too */
    const hbar = pb.scrollWidth > pb.clientWidth + 1 ? scrollbarSize() : 0;
    const rows = [...pb.children].reduce((h, c) => h + c.offsetHeight, 0) + 16 + hbar;  // .pb has 4px + 12px of padding
    set('--rowL-auto', prog, prog.offsetHeight - pb.clientHeight + rows, 0.3, 0.6);
    pb.style.overflow = '';
    fitWires();
    if (!AUTO_NAT) return;
    const pane = document.querySelector('.p-auto');
    const box = $('auto').parentElement;
    const byWidth = Math.min(1, Math.max(0.6, (box.clientWidth - 16) / AUTO_NAT.w));
    set('--rowR-auto', pane, pane.offsetHeight - box.clientHeight + AUTO_NAT.h * byWidth + 14, 0.22, 0.55);
  }
  const relayout = () => { autoSplit(); fitDefs(); fitTree(); renderAuto(); };  // autoSplit also draws the wires
  window.addEventListener('resize', relayout);
  const SPLIT_KEY = 'qhl-viewer-split-3';  // --col: width of the left column; --rowL, --rowR: height of the top pane in each column
  const SPLITS = ['col', 'rowL', 'rowR'];
  try {
    const saved = JSON.parse(localStorage.getItem(SPLIT_KEY) || '{}');
    SPLITS.forEach((k) => { if (saved[k]) grid.style.setProperty('--' + k, saved[k]); });
  } catch (e) { /* storage unavailable */ }
  function saveSplit() {
    const now = {};
    SPLITS.forEach((k) => { now[k] = grid.style.getPropertyValue('--' + k); });
    try { localStorage.setItem(SPLIT_KEY, JSON.stringify(now)); } catch (e) { /* ignore */ }
  }
  let dragging = null;
  grid.addEventListener('mousedown', (ev) => {
    const g = ev.target.closest('[data-gutter]');
    if (!g) return;
    dragging = g;
    g.classList.add('on');
    document.body.classList.add('dragging', g.dataset.gutter);
    ev.preventDefault();
  });
  window.addEventListener('mousemove', (ev) => {
    if (!dragging) return;
    const r = grid.getBoundingClientRect();
    const which = dragging.dataset.gutter;
    const pct = (x) => (x * 100).toFixed(1) + '%';
    if (which === 'col') grid.style.setProperty('--col', pct(Math.min(0.85, Math.max(0.15, (ev.clientX - r.left - 8) / (r.width - 24)))));
    else {
      const c = dragging.parentElement.getBoundingClientRect();  // each column has its own gap
      grid.style.setProperty('--' + which, pct(Math.min(0.85, Math.max(0.15, (ev.clientY - c.top) / c.height))));
    }
    relayout();
  });
  window.addEventListener('mouseup', () => {
    if (!dragging) return;
    dragging.classList.remove('on');
    document.body.classList.remove('dragging', ...SPLITS);
    dragging = null;
    saveSplit();
  });
  grid.addEventListener('dblclick', (ev) => {
    const g = ev.target.closest('[data-gutter]');
    if (!g) return;
    grid.style.removeProperty('--' + g.dataset.gutter);
    relayout();
    saveSplit();
  });

  /* one entry per loaded proofs/*.gen.js, grouped by where the example comes from; a variant with broken
     annotations (variantOf) is listed right after the example it breaks. The choice is kept in the URL hash. */
  const GROUPS = [['Ying', 'Ying (QHL+ paper)'], ['QEDIA', 'QEDIA (Ren et al., Lean)'], ['Ours', 'Ours']];
  const DEFAULT_GROUP = { qft: 'Ying', rus: 'QEDIA', tgate: 'Ours', qftloop: 'Ours' };
  const groupOf = (k) => EXAMPLES[k].group || DEFAULT_GROUP[k] || 'Ours';
  if (KEYS.length > 1) {
    const sel = document.createElement('select');
    sel.id = 'exSel';
    sel.setAttribute('aria-label', 'Example');
    const option = (k, text) => {
      const o = document.createElement('option');
      o.value = k;
      o.textContent = text;
      o.selected = k === KEY;
      return o;
    };
    const known = new Set(GROUPS.map((g) => g[0]));
    const groups = GROUPS.concat([...new Set(KEYS.map(groupOf))].filter((g) => !known.has(g)).map((g) => [g, g]));
    groups.forEach(([g, label]) => {
      const bases = KEYS.filter((k) => groupOf(k) === g && !(EXAMPLES[k].variantOf && EXAMPLES[EXAMPLES[k].variantOf]));
      if (!bases.length) return;
      const og = document.createElement('optgroup');
      og.label = label;
      bases.forEach((k) => {
        og.appendChild(option(k, EXAMPLES[k].title));
        KEYS.filter((v) => EXAMPLES[v].variantOf === k).forEach((v) => og.appendChild(option(v, `\u21b3 ${EXAMPLES[v].variantLabel || EXAMPLES[v].title}`)));
      });
      sel.appendChild(og);
    });
    sel.addEventListener('change', () => { location.hash = sel.value; });
    $('exTitle').replaceChildren(sel);
  } else $('exTitle').textContent = G.title;
  window.addEventListener('hashchange', () => location.reload());
  const ENTS = Object.keys(N).filter((id) => N[id].entail);
  const byStatus = (st) => ENTS.filter((id) => N[id].status === st).length;
  /* rule applications the generator could not build (a loop without an invariant) are holes too */
  const RULE_HOLES = Object.keys(N).filter((id) => !N[id].entail && N[id].status === 'hole');
  $('checks').innerHTML = `${ENTS.length} verification condition${ENTS.length === 1 ? '' : 's'}: ` + ['checked', 'tested', 'fails', 'hole'].filter((k) => byStatus(k))
    .map((k) => `<span class="st st-${k}">${STATUS[k]}</span> ${byStatus(k)} ${STATUS_WORD[k]}`).join('&ensp;') +
    (RULE_HOLES.length ? `&ensp;·&ensp;<span class="st st-hole">?</span> ${RULE_HOLES.length} missing rule ${RULE_HOLES.length > 1 ? 'applications' : 'application'}` : '');
  if (ENTS.some((id) => N[id].status === 'fails' || N[id].status === 'hole') || RULE_HOLES.length) $('checks').classList.add('open');
  $('checks').title = ENTS.map((id) => `${STATUS[N[id].status] || ''} ${plain(N[id].lhs.filter(Boolean).join(', '))} \u22a8 ${plain(N[id].rhs.filter(Boolean).join(', '))}`).join('\n') +
    '\nClick to step through them.';
  /* read-only view of the viewer state, used by export.js */
  window.QHLViewer = {
    data: G,
    stepOrder: () => stepOrder(),
    stepName: (id) => stepName(id),
    stepTitle: (id) => stepTitle(id),
    isSplit: (id) => split.has(id),
    depth: (id) => depth[id],
    node: (id) => N[id],
    selected: () => selected,
    ruleLabel: (rule) => ruleLabel(rule),  // the name to print for a data rule string
    isFormulaLabel: (label) => FORMULA_LABELS.includes(label),
  };
  runReset();
  render();
  relayout();  // the default pane heights need the rendered content
})();
