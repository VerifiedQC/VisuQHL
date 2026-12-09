(function () {
  'use strict';

  /* Paper-figure export, from the Export menu in the page header.
     "Steps as LaTeX": the current steps as LaTeX, to copy or to download as steps.tex.
     "Automaton as SVG": the automaton as a standalone automaton.svg with the page's styles written in.
     The viewer is read only through window.QHLViewer (app.js). */
  const viewer = () => {
    if (!window.QHLViewer) throw new Error('the viewer has not loaded');
    return window.QHLViewer;
  };

  /* ---------- HTML from the generator: a small parser ---------- */
  const ENTITIES = {
    lt: '<', gt: '>', amp: '&', quot: '"', apos: "'", nbsp: '\u00a0', ensp: '\u2002', emsp: '\u2003', thinsp: '\u2009',
    hairsp: '\u200a', zwsp: '\u200b', minus: '−', times: '×', middot: '·', sdot: '⋅', hellip: '…',
    ndash: '–', mdash: '—', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', prime: '′',
    rarr: '→', larr: '←', harr: '↔', rArr: '⇒', lArr: '⇐', hArr: '⇔', map: '↦',
    lang: '⟨', rang: '⟩', langle: '⟨', rangle: '⟩', otimes: '⊗', oplus: '⊕', and: '∧', or: '∨',
    not: '¬', le: '≤', ge: '≥', ne: '≠', equiv: '≡', asymp: '≈', sim: '∼', isin: '∈',
    notin: '∉', sub: '⊂', sup: '⊃', sube: '⊆', supe: '⊇', cap: '∩', cup: '∪', empty: '∅',
    forall: '∀', exist: '∃', infin: '∞', sum: '∑', prod: '∏', radic: '√', perp: '⊥',
    dagger: '†', Dagger: '‡', deg: '°', plusmn: '±', sup1: '¹', sup2: '²', sup3: '³',
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', zeta: 'ζ', eta: 'η', theta: 'θ', iota: 'ι', kappa: 'κ',
    lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', omicron: 'ο', pi: 'π', rho: 'ρ', sigmaf: 'ς', sigma: 'σ', tau: 'τ', upsilon: 'υ',
    phi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω', thetasym: 'ϑ', piv: 'ϖ',
    Alpha: 'Α', Beta: 'Β', Gamma: 'Γ', Delta: 'Δ', Epsilon: 'Ε', Zeta: 'Ζ', Eta: 'Η', Theta: 'Θ', Iota: 'Ι', Kappa: 'Κ',
    Lambda: 'Λ', Mu: 'Μ', Nu: 'Ν', Xi: 'Ξ', Omicron: 'Ο', Pi: 'Π', Rho: 'Ρ', Sigma: 'Σ', Tau: 'Τ', Upsilon: 'Υ', Phi: 'Φ',
    Chi: 'Χ', Psi: 'Ψ', Omega: 'Ω',
  };
  function decode(s) {
    return s.replace(/&(#[xX][0-9a-fA-F]+|#[0-9]+|[A-Za-z][A-Za-z0-9]*);/g, (m, e) => {
      if (e[0] === '#') {
        const cp = /^#[xX]/.test(e) ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
        try { return String.fromCodePoint(cp); } catch (err) { return m; }
      }
      return Object.prototype.hasOwnProperty.call(ENTITIES, e) ? ENTITIES[e] : m;
    });
  }
  const TAG = /<!--[\s\S]*?-->|<(\/?)([A-Za-z][A-Za-z0-9-]*)((?:\s+[^\s"'>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*(\/?)>/g;
  const VOID = new Set(['br', 'hr', 'img', 'wbr']);
  /* Returns a list of {text} and {tag, kids} nodes. Anything that is not a tag stays text. */
  function parseHtml(html) {
    const root = { tag: '', kids: [] };
    const stack = [root];
    const text = (s) => { if (s) stack[stack.length - 1].kids.push({ text: decode(s) }); };
    let last = 0;
    let m;
    TAG.lastIndex = 0;
    while ((m = TAG.exec(html))) {
      text(html.slice(last, m.index));
      last = TAG.lastIndex;
      if (!m[2]) continue;
      const tag = m[2].toLowerCase();
      if (m[1]) {
        for (let k = stack.length - 1; k > 0; k--) if (stack[k].tag === tag) { stack.length = k; break; }
        continue;
      }
      const el = { tag, kids: [] };
      stack[stack.length - 1].kids.push(el);
      if (!m[4] && !VOID.has(tag)) stack.push(el);
    }
    text(html.slice(last));
    return root.kids;
  }
  const textOf = (n) => (n.text != null ? n.text : n.kids.map(textOf).join(''));

  /* ---------- characters → LaTeX math ----------
     Each character becomes an atom with a kind, which decides the spacing around it:
     ord, word (multi-letter name), kw (bold keyword), op (\cos), pre (¬), bin, rel, open, close,
     punct, semi (;), sub, sup, fixed (an explicit space), space (a blank in the source). */
  const UNI = {};
  const put = (k, table) => Object.keys(table).forEach((c) => { UNI[c] = { k, tex: table[c] }; });
  put('ord', {
    'α': '\\alpha', 'β': '\\beta', 'γ': '\\gamma', 'δ': '\\delta', 'ε': '\\varepsilon', 'ϵ': '\\epsilon', 'ζ': '\\zeta',
    'η': '\\eta', 'θ': '\\theta', 'ϑ': '\\vartheta', 'ι': '\\iota', 'κ': '\\kappa', 'λ': '\\lambda', 'μ': '\\mu', 'ν': '\\nu',
    'ξ': '\\xi', 'ο': 'o', 'π': '\\pi', 'ϖ': '\\varpi', 'ρ': '\\rho', 'ϱ': '\\varrho', 'σ': '\\sigma', 'ς': '\\varsigma',
    'τ': '\\tau', 'υ': '\\upsilon', 'φ': '\\varphi', 'ϕ': '\\phi', 'χ': '\\chi', 'ψ': '\\psi', 'ω': '\\omega',
    'Α': 'A', 'Β': 'B', 'Γ': '\\Gamma', 'Δ': '\\Delta', 'Ε': 'E', 'Ζ': 'Z', 'Η': 'H', 'Θ': '\\Theta', 'Ι': 'I', 'Κ': 'K',
    'Λ': '\\Lambda', 'Μ': 'M', 'Ν': 'N', 'Ξ': '\\Xi', 'Ο': 'O', 'Π': '\\Pi', 'Ρ': 'P', 'Σ': '\\Sigma', 'Τ': 'T',
    'Υ': '\\Upsilon', 'Φ': '\\Phi', 'Χ': 'X', 'Ψ': '\\Psi', 'Ω': '\\Omega',
    '∞': '\\infty', '∅': '\\emptyset', '∂': '\\partial', '∇': '\\nabla', '⊤': '\\top', '⊥': '\\bot', '‖': '\\|',
    'ℕ': '\\mathbb{N}', 'ℤ': '\\mathbb{Z}', 'ℚ': '\\mathbb{Q}', 'ℝ': '\\mathbb{R}', 'ℂ': '\\mathbb{C}',
    'ℋ': '\\mathcal{H}', 'ℰ': '\\mathcal{E}', 'ℒ': '\\mathcal{L}', 'ℓ': '\\ell', 'ℏ': '\\hbar', '℘': '\\wp',
    '…': '\\ldots', '⋯': '\\cdots', '⋮': '\\vdots', '√': '\\surd', '‡': '\\ddagger', '∎': '\\blacksquare',
    '□': '\\square', '◇': '\\Diamond', '—': '\\text{---}',
  });
  put('pre', { '¬': '\\neg', '∀': '\\forall', '∃': '\\exists', '∄': '\\nexists' });
  put('op', { '∑': '\\sum', '∏': '\\prod', '⨂': '\\bigotimes', '⨁': '\\bigoplus', '∫': '\\int', '⋃': '\\bigcup', '⋂': '\\bigcap' });
  put('bin', {
    '⊗': '\\otimes', '⊕': '\\oplus', '⊖': '\\ominus', '⊙': '\\odot', '∧': '\\land', '∨': '\\lor', '·': '\\cdot',
    '⋅': '\\cdot', '×': '\\times', '÷': '\\div', '∘': '\\circ', '∪': '\\cup', '∩': '\\cap', '⊓': '\\sqcap', '⊔': '\\sqcup',
    '⊎': '\\uplus', '∖': '\\setminus', '±': '\\pm', '∓': '\\mp', '∗': '\\ast', '⋆': '\\star', '⋄': '\\diamond',
    '−': '-', '–': '-', '∸': '\\mathbin{\\dot{-}}',
  });
  put('rel', {
    '⊢': '\\vdash', '⊣': '\\dashv', '⊨': '\\models', '⊩': '\\Vdash', '⊬': '\\nvdash', '⊭': '\\nvDash',
    '≤': '\\leq', '≥': '\\geq', '≠': '\\neq', '≈': '\\approx', '≡': '\\equiv', '∼': '\\sim', '≃': '\\simeq', '≅': '\\cong',
    '≜': '\\triangleq', '≔': '\\mathrel{:=}', '∈': '\\in', '∉': '\\notin', '∋': '\\ni', '⊂': '\\subset', '⊃': '\\supset',
    '⊆': '\\subseteq', '⊇': '\\supseteq', '⊊': '\\subsetneq', '⊏': '\\sqsubset', '⊐': '\\sqsupset', '⊑': '\\sqsubseteq',
    '⊒': '\\sqsupseteq', '≺': '\\prec', '≻': '\\succ', '⪯': '\\preceq', '⪰': '\\succeq', '≼': '\\preccurlyeq',
    '≽': '\\succcurlyeq', '≪': '\\ll', '≫': '\\gg', '≰': '\\nleq', '≱': '\\ngeq', '∝': '\\propto', '∣': '\\mid',
    '∥': '\\parallel', '→': '\\to', '←': '\\leftarrow', '↔': '\\leftrightarrow', '⇒': '\\Rightarrow', '⇐': '\\Leftarrow',
    '⇔': '\\Leftrightarrow', '↦': '\\mapsto', '⟶': '\\longrightarrow', '⟹': '\\Longrightarrow', '⟼': '\\longmapsto',
    '↪': '\\hookrightarrow', '⊸': '\\multimap', '⇝': '\\leadsto',
  });
  put('open', { '⟨': '\\langle', '⌈': '\\lceil', '⌊': '\\lfloor', '⟦': '[\\![' });
  put('close', { '⟩': '\\rangle', '⌉': '\\rceil', '⌋': '\\rfloor', '⟧': ']\\!]' });
  const ASCII = {};
  [['open', '([{'], ['close', ')]}!?'], ['punct', ','], ['semi', ';'], ['rel', ':=<>'], ['bin', '+-'], ['star', '*'], ['ord', '/|.@']]
    .forEach(([k, cs]) => [...cs].forEach((c) => { ASCII[c] = { k, tex: c }; }));
  Object.assign(ASCII, {
    '{': { k: 'open', tex: '\\{' }, '}': { k: 'close', tex: '\\}' }, '~': { k: 'rel', tex: '\\sim' },
    '\\': { k: 'ord', tex: '\\backslash' }, '#': { k: 'ord', tex: '\\#' }, $: { k: 'ord', tex: '\\$' },
    '%': { k: 'ord', tex: '\\%' }, '&': { k: 'ord', tex: '\\&' }, _: { k: 'ord', tex: '\\_' },
    '^': { k: 'ord', tex: '\\text{\\textasciicircum}' }, '"': { k: 'ord', tex: "\\text{''}" }, '`': { k: 'ord', tex: '\\text{`}' },
  });
  /* subscript and superscript characters; † and primes are superscripts too */
  const SUBCH = {
    '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', '₊': '+', '₋': '-',
    '₌': '=', '₍': '(', '₎': ')', 'ₐ': 'a', 'ₑ': 'e', 'ₒ': 'o', 'ₓ': 'x', 'ₕ': 'h', 'ₖ': 'k', 'ₗ': 'l', 'ₘ': 'm', 'ₙ': 'n',
    'ₚ': 'p', 'ₛ': 's', 'ₜ': 't', 'ᵢ': 'i', 'ⱼ': 'j', 'ᵣ': 'r', 'ᵤ': 'u', 'ᵥ': 'v',
  };
  const SUPCH = {
    '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁺': '+', '⁻': '-',
    '⁼': '=', '⁽': '(', '⁾': ')', 'ⁿ': 'n', 'ⁱ': 'i', 'ᵀ': 'T', '†': '\\dagger', "'": '\\prime', '′': '\\prime',
    '″': '\\prime\\prime', '°': '\\circ',
  };
  const SPACES = {
    '\u00a0': '\\ ', '\u2002': '\\enspace', '\u2003': '\\quad', '\u2004': '\\ ', '\u2005': '\\ ', '\u2006': '\\,',
    '\u2007': '\\ ', '\u2008': '\\,', '\u2009': '\\,', '\u200a': '\\,', '\u202f': '\\,', '\u200b': '', '\u200c': '',
    '\u200d': '', '\u2060': '', '\ufeff': '',
  };
  const FUNCS = {
    sin: '\\sin', cos: '\\cos', tan: '\\tan', exp: '\\exp', log: '\\log', ln: '\\ln', det: '\\det', max: '\\max', min: '\\min',
    tr: '\\operatorname{tr}', Tr: '\\operatorname{Tr}',
  };
  /* keywords after or before which a long program may break */
  const BREAK_AFTER = new Set(['do', 'then', 'else']);
  const BREAK_BEFORE = new Set(['od', 'fi', 'else']);
  const unknown = new Set();

  /* joins TeX pieces, keeping a control word apart from a letter that follows it */
  function joinTex(pieces) {
    let s = '';
    pieces.forEach((t) => {
      if (!t) return;
      if (/\\[A-Za-z]+$/.test(s) && /^[A-Za-z]/.test(t)) s += ' ';
      s += t;
    });
    return s;
  }
  const isBlank = (c) => c === ' ' || c === '\t' || c === '\n' || c === '\r' || c === '\f';
  function textAtoms(str, ctx, out) {
    const cs = Array.from(str);
    let i = 0;
    const run = (test) => { let j = i; while (j < cs.length && test(cs[j])) j++; const r = cs.slice(i, j); i = j; return r; };
    while (i < cs.length) {
      const c = cs[i];
      if (isBlank(c)) { run(isBlank); out.push({ k: 'space' }); continue; }
      if (/[A-Za-z]/.test(c)) {
        const w = run((x) => /[A-Za-z]/.test(x)).join('');
        if (w.length === 1) out.push({ k: 'ord', tex: w });
        else if (ctx.font) out.push({ k: 'word', tex: w });
        else if (FUNCS[w]) out.push({ k: 'op', tex: FUNCS[w] });
        else out.push({ k: 'word', tex: `\\mathit{${w}}` });
        continue;
      }
      if (/[0-9]/.test(c)) { out.push({ k: 'ord', tex: run((x) => /[0-9]/.test(x)).join('') }); continue; }
      if (c === ':' && cs[i + 1] === '=') { out.push({ k: 'rel', tex: '\\mathrel{:=}' }); i += 2; continue; }
      if (SUBCH[c] != null || SUPCH[c] != null) {
        const table = SUBCH[c] != null ? SUBCH : SUPCH;
        const tex = joinTex(run((x) => table[x] != null).map((x) => table[x]));
        out.push(ctx.script ? { k: 'ord', tex } : { k: table === SUBCH ? 'sub' : 'sup', tex });
        continue;
      }
      i++;
      if (SPACES[c] != null) { if (SPACES[c]) out.push({ k: 'fixed', tex: SPACES[c] }); continue; }
      const a = ASCII[c] || UNI[c];
      if (a) out.push({ k: a.k, tex: a.tex, sum: c === 'Σ' });
      else if (/[\u0000-\u001f\u007f-\u009f]/.test(c)) continue;
      else if (c.charCodeAt(0) < 128) out.push({ k: 'ord', tex: c });
      else { unknown.add(c); out.push({ k: 'ord', tex: '\\mbox{?}' }); }
    }
    return out;
  }
  function atomsOf(nodes, ctx, out) {
    nodes.forEach((n) => {
      if (n.text != null) { textAtoms(n.text, ctx, out); return; }
      const inner = (c) => render(atomsOf(n.kids, Object.assign({}, ctx, c), []));
      if (n.tag === 'sub' || n.tag === 'sup') out.push({ k: n.tag, tex: inner({ script: true }) });
      else if (n.tag === 'b' || n.tag === 'strong') out.push({ k: 'kw', tex: `\\mathbf{${inner({ font: 'bf' })}}`, word: textOf(n).trim() });
      else if (n.tag === 'i' || n.tag === 'em' || n.tag === 'var') out.push({ k: 'word', tex: `\\mathit{${inner({ font: 'it' })}}` });
      else if (n.tag === 'br') out.push({ k: 'space' });
      else atomsOf(n.kids, ctx, out); /* <span class="nm">, <span class="sub"> and any other wrapper: keep the content */
    });
    return out;
  }
  /* What a blank in the source becomes. TeX spaces operators itself, so most blanks only keep the
     LaTeX source readable; a blank next to a keyword or after ";" is a real space, and a place to break. */
  function spaceTex(p, n) {
    if (!p || !n || n.k === 'sub' || n.k === 'sup' || p.k === 'fixed' || n.k === 'fixed') return '';
    if (p.k === 'semi') return '\\allowbreak\\ ';
    const tightAfter = ['bin', 'rel', 'open', 'pre', 'punct', 'op'];
    const tightBefore = ['bin', 'rel', 'close', 'punct', 'semi'];
    if (tightAfter.includes(p.k) || tightBefore.includes(n.k)) return ' ';
    if (p.k === 'kw' || n.k === 'kw') {
      const brk = (p.k === 'kw' && BREAK_AFTER.has(p.word)) || (n.k === 'kw' && BREAK_BEFORE.has(n.word));
      return `${brk ? '\\allowbreak' : ''}\\ `;
    }
    return p.k === 'word' || n.k === 'word' ? '\\ ' : ' ';
  }
  /* "*" is a product when it has blanks on both sides or stands between two operands ("a*b"),
     and a superscript star when it is attached to a name ("B*(j, 1 : 3)") */
  const OPERAND = ['ord', 'word', 'close', 'sub', 'sup', 'kw', 'op'];
  function resolveStars(atoms) {
    return atoms.map((a, i) => {
      if (a.k !== 'star') return a;
      const p = atoms[i - 1];
      const n = atoms[i + 1];
      const attached = p && p.k !== 'space' && OPERAND.includes(p.k);
      const operandNext = n && ['ord', 'word', 'kw', 'op', 'pre'].includes(n.k);
      return attached && !operandNext ? { k: 'sup', tex: '*' } : { k: 'bin', tex: '*' };
    });
  }
  function render(input) {
    const atoms = resolveStars(input);
    const out = [];
    let scripts = '';
    const near = (i, d) => {
      for (let j = i + d; j >= 0 && j < atoms.length; j += d) if (atoms[j].k !== 'space') return atoms[j];
      return null;
    };
    atoms.forEach((a, i) => {
      if (a.k === 'space') {
        if (i && atoms[i - 1].k === 'space') return;
        const t = spaceTex(near(i, -1), near(i, 1));
        if (t.trim()) scripts = '';
        out.push(t);
        return;
      }
      if (a.k === 'sub' || a.k === 'sup') {
        const p = near(i, -1);
        /* no base, or a second subscript (superscript) on the same base: start an empty one */
        if (!p || p.k === 'fixed' || scripts.includes(a.k)) { out.push('{}'); scripts = ''; }
        out.push(`${a.k === 'sub' ? '_' : '^'}{${a.tex}}`);
        scripts += a.k;
        return;
      }
      scripts = '';
      const nx = near(i, 1);
      out.push(a.sum && nx && nx.k === 'sub' ? '\\sum' : a.tex);
    });
    return joinTex(out).trim();
  }
  /* an HTML formula from the generator → LaTeX math (without the $ signs) */
  const mathTex = (html) => render(atomsOf(parseHtml(String(html == null ? '' : html)), {}, []));

  /* plain text (titles, rule names) → LaTeX text */
  const TEXT_ESC = {
    '\\': '\\textbackslash{}', '{': '\\{', '}': '\\}', $: '\\$', '&': '\\&', '#': '\\#', '%': '\\%', _: '\\_',
    '^': '\\textasciicircum{}', '~': '\\textasciitilde{}', '<': '\\textless{}', '>': '\\textgreater{}', '|': '\\textbar{}',
    '"': "''", '\u00a0': '~', '–': '--', '—': '---', '‘': '`', '’': "'", '“': '``', '”': "''", '…': '\\ldots{}',
  };
  function textTex(str) {
    return Array.from(decode(String(str == null ? '' : str))).map((c) => {
      if (TEXT_ESC[c]) return TEXT_ESC[c];
      if (/[\u0000-\u001f\u007f-\u009f]/.test(c)) return ' ';
      if (c.charCodeAt(0) < 128) return c;
      if (SUBCH[c] != null) return `\\ensuremath{{}_{${SUBCH[c]}}}`;
      if (SUPCH[c] != null) return `\\ensuremath{{}^{${SUPCH[c]}}}`;
      if (UNI[c]) return `\\ensuremath{${UNI[c].tex}}`;
      if (SPACES[c] != null) return SPACES[c] ? ' ' : '';
      unknown.add(c);
      return '?';
    }).join('');
  }

  /* ---------- the steps as LaTeX ---------- */
  const PREAMBLE = String.raw`%   \usepackage{xcolor}
%   \usepackage{amsmath,amssymb}
%   \usepackage{tcolorbox}
%   \tcbuselibrary{skins}`;
  const SETUP = String.raw`\definecolor{qhlFrame}{RGB}{142,142,142}
\definecolor{qhlRule}{RGB}{192,0,0}
\definecolor{qhlLevelTwo}{RGB}{255,242,230}
\definecolor{qhlLevelThree}{RGB}{242,230,242}
\definecolor{qhlLevelFour}{RGB}{230,242,242}
\definecolor{qhlLevelFive}{RGB}{254,216,210}
\definecolor{qhlLevelSix}{RGB}{198,236,222}
\definecolor{qhlLevelSeven}{RGB}{228,220,252}
\definecolor{qhlLevelEight}{RGB}{230,244,212}
\definecolor{qhlLevelNine}{RGB}{200,230,252}
\definecolor{qhlLevelTen}{RGB}{234,226,196}
\tcbset{
  qhl box/.style={enhanced, arc=0pt, outer arc=0pt, boxrule=0pt, frame hidden, boxsep=0pt},
  qhl no fill/.style={interior hidden},
  qhl step/.style={qhl box, qhl no fill, borderline={0.6pt}{0pt}{qhlFrame, dashed},
    left=6pt, right=6pt, top=5pt, bottom=6pt, before skip=0pt, after skip=6pt, fontupper=\small},
  qhl inference/.style={qhl box, left=4pt, right=4pt, top=3pt, bottom=3pt, before skip=4pt, after skip=0pt},
  qhl premise/.style={qhl box, left=4pt, right=4pt, top=1.5pt, bottom=1.5pt, before skip=0pt, after skip=3pt,
    before upper={\raggedright\parfillskip=0pt\hangindent=1.5em\hangafter=1\relax}},
}
% \qhlLabel{R}: the rule name R in red at the right end of a premise row
% (on a line of its own when it does not fit; a label wider than the row breaks after a +)
\providecommand\qhlLabel{}
\renewcommand\qhlLabel[1]{\sbox0{\textcolor{qhlRule}{(#1)}}%
  \ifdim\wd0>\dimexpr\linewidth-1.5em\relax \par{\raggedleft\textcolor{qhlRule}{(#1)}\par}%
  \else \nobreak\hfill\penalty50\hskip1em\null\nobreak\hfill\usebox0\fi}
% \qhlBar{R}: the inference line, with the rule name R in red at its right
\providecommand\qhlBar{}
\renewcommand\qhlBar[1]{\par\noindent{\leaders\hrule height\dimexpr0.5ex+0.2pt\relax depth\dimexpr-0.5ex+0.2pt\relax\hfill}%
  \enspace\mbox{\textcolor{qhlRule}{(#1)}}\par}
% \qhlConclusion{J}: the conclusion J under the line
\providecommand\qhlConclusion{}
\renewcommand\qhlConclusion[1]{{\raggedright\leftskip=4pt\hangindent=1.5em\hangafter=1\relax\noindent#1\par}}`;

  function roman(n) {
    let s = '';
    [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'],
      [5, 'V'], [4, 'IV'], [1, 'I']].forEach(([v, r]) => { while (n >= v) { s += r; n -= v; } });
    return s;
  }
  const nameOf = (V, id) => V.stepName(id) || roman(V.stepOrder().indexOf(id) + 1);
  /* the same list the viewer shows for an unsplit premise: steps split out below it, then the rules.
     Rule names are printed as the viewer prints them (V.ruleLabel: the paper's names, not the data's short ones). */
  function collapsedRules(V, id) {
    const steps = [];
    const rules = [];
    const add = (arr, r) => { if (r && !arr.includes(r)) arr.push(r); };
    (function go(x) {
      V.node(x).kids.forEach((k) => (V.isSplit(k.id) ? add(steps, `Step ${nameOf(V, k.id)}`) : go(k.id)));
      V.ruleLabel(V.node(x).rule).split(' + ').forEach((r) => add(rules, r));
    })(id);
    return steps.concat(rules).join(' + ');
  }
  /* a label list "A + B + C" as LaTeX text: each name kept whole, breaks only after a +.
     A label that is a formula (the premise \u03c6 \u2192 t \u2265 0 of Rule-Loop-tot) is set as math. */
  const labelTex = (V, s) => String(s == null ? '' : s).split(' + ').map((r) => r.trim())
    .map((r) => (V.isFormulaLabel(r) ? `\\mbox{$${mathTex(r)}$}` : textTex(r.replace(/\s+/g, '\u00a0')))).join('~+ ');
  function premiseLabel(V, k) {
    if (V.isSplit(k.id)) return `Step ${nameOf(V, k.id)}`;
    return k.kids.length ? collapsedRules(V, k.id) : V.ruleLabel(k.rule);
  }
  /* proof levels count from the root: 0 and 1 unfilled, then one colour per level up to 10, as in the viewer */
  const LEVEL_FILL = ['Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'].map((w) => 'qhlLevel' + w);
  const fill = (d) => (d < 2 ? 'qhl no fill' : `colback=${LEVEL_FILL[Math.min(d, 10) - 2]}`);
  const pairTex = (p) => ((p || [])[1] === '' ? mathTex(p[0]) : `(${mathTex((p || [])[0])}, ${mathTex((p || [])[1])})`);
  function judgmentTex(n) {
    if (n.entail) return `${pairTex(n.lhs)} \\models\\allowbreak ${pairTex(n.rhs)}`;
    return `\\vdash \\{${pairTex(n.pre)}\\}\\allowbreak\\ ${mathTex(n.prog)}\\allowbreak\\ \\{${pairTex(n.post)}\\}`;
  }
  const oneLine = (s) => String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
  function stepTex(V, id) {
    const n = V.node(id);
    const name = nameOf(V, id);
    const lines = [
      `% Step ${name}. ${oneLine(V.stepTitle(id))}`,
      '\\begin{tcolorbox}[qhl step]',
      `\\textbf{${name}.\\ ${textTex(V.stepTitle(id))}}`,
      `\\begin{tcolorbox}[qhl inference, ${fill(V.depth(id))}]`,
    ];
    n.kids.forEach((k) => {
      lines.push(`\\begin{tcolorbox}[qhl premise, ${fill(V.depth(k.id))}]`,
        `$${judgmentTex(k)}$\\qhlLabel{${labelTex(V, premiseLabel(V, k))}}`,
        '\\end{tcolorbox}');
    });
    lines.push(`\\qhlBar{${labelTex(V, V.ruleLabel(n.rule))}}`, `\\qhlConclusion{$${judgmentTex(n)}$}`, '\\end{tcolorbox}', '\\end{tcolorbox}');
    return lines.join('\n');
  }
  function stepsLatex() {
    const V = viewer();
    unknown.clear();
    const order = V.stepOrder();
    const body = order.map((id) => stepTex(V, id));
    const title = oneLine(V.data && V.data.title);
    const names = order.map((id) => nameOf(V, id));
    const head = [
      `% QHL+ derivation${title ? ` "${title}"` : ''}: ${order.length} step${order.length === 1 ? '' : 's'} (${names.join(', ')}),`,
      '% as split in the QHL+ derivation viewer when this was exported.',
      '%',
      '% Preamble:',
      PREAMBLE,
      '%',
      '% Paste the rest into the document body, for example inside a figure. The colours, box styles',
      '% and label commands come first, so they can be changed in one place.',
    ];
    if (unknown.size) {
      head.push(`% Warning: no LaTeX for ${[...unknown].map((c) => `U+${c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}`).join(', ')}; written as ?.`);
    }
    return `${head.join('\n')}\n${SETUP}\n\n${body.join('\n\n')}\n`;
  }

  /* ---------- the automaton as a standalone SVG ---------- */
  /* inherited properties are written where they differ from the parent, so the file renders the same
     without styles.css; non-inherited ones where they are not the initial value */
  const SVG_INHERITED = ['fill', 'fill-opacity', 'fill-rule', 'stroke', 'stroke-width', 'stroke-opacity', 'stroke-dasharray',
    'stroke-dashoffset', 'stroke-linecap', 'stroke-linejoin', 'stroke-miterlimit', 'paint-order', 'font-family', 'font-size',
    'font-style', 'font-weight', 'letter-spacing', 'word-spacing', 'text-anchor', 'dominant-baseline', 'visibility'];
  const SKIP = new Set(['title', 'desc', 'metadata', 'script', 'style']);
  function inlineStyles(src, dst, parentStyle) {
    const cs = getComputedStyle(src);
    const decl = [];
    SVG_INHERITED.forEach((p) => {
      const v = cs.getPropertyValue(p);
      if (v && (!parentStyle || parentStyle.getPropertyValue(p) !== v)) decl.push(`${p}: ${v}`);
    });
    if (cs.getPropertyValue('opacity') !== '1') decl.push(`opacity: ${cs.getPropertyValue('opacity')}`);
    if (cs.getPropertyValue('display') === 'none') decl.push('display: none');
    if (decl.length) dst.setAttribute('style', decl.join('; ')); else dst.removeAttribute('style');
    const a = src.children;
    const b = dst.children;
    for (let i = 0; i < a.length; i++) if (!SKIP.has(a[i].tagName.toLowerCase())) inlineStyles(a[i], b[i], cs);
  }
  function automatonSvg() {
    const src = document.getElementById('auto');
    if (!src) throw new Error('there is no automaton on this page');
    /* the selection highlight belongs to the page, not to the figure */
    const on = Array.from(src.querySelectorAll('.on'));
    on.forEach((el) => el.classList.remove('on'));
    try {
      const svg = src.cloneNode(true);
      inlineStyles(src, svg, null);
      const vb = src.viewBox && src.viewBox.baseVal;
      svg.removeAttribute('id');
      svg.setAttribute('version', '1.1');
      if (vb && vb.width && vb.height) {
        svg.setAttribute('width', String(Math.ceil(vb.width)));
        svg.setAttribute('height', String(Math.ceil(vb.height)));
      }
      const xml = new XMLSerializer().serializeToString(svg);
      return `<?xml version="1.0" encoding="UTF-8"?>\n${xml}\n`;
    } finally {
      on.forEach((el) => el.classList.add('on'));
    }
  }

  /* ---------- the Export menu ---------- */
  function download(name, text, type, host) {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.style.display = 'none';
    (host || document.body).appendChild(a);
    a.click();
    setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 1000);
  }
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || '');
  let dialog = null;
  function texDialog() {
    if (dialog) return dialog;
    dialog = document.createElement('dialog');
    dialog.className = 'xdialog';
    dialog.setAttribute('aria-label', 'LaTeX for the steps');
    dialog.innerHTML = '<div class="xhead"><strong>LaTeX for the steps</strong><span class="xnote"></span></div>' +
      '<textarea class="xtext" readonly spellcheck="false" wrap="off" aria-label="LaTeX source"></textarea>' +
      '<div class="xrow"><button type="button" class="xbtn" data-x="copy">Copy to clipboard</button>' +
      '<button type="button" class="xbtn" data-x="download">Download steps.tex</button>' +
      '<span class="xmsg" role="status"></span><button type="button" class="xbtn xclose" data-x="close">Close</button></div>';
    document.body.appendChild(dialog);
    const area = dialog.querySelector('textarea');
    const msg = dialog.querySelector('.xmsg');
    dialog.addEventListener('click', async (ev) => {
      if (ev.target === dialog) {
        const r = dialog.getBoundingClientRect();
        const inside = ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom;
        if (!inside) dialog.close();
        return;
      }
      const b = ev.target.closest('[data-x]');
      if (!b) return;
      if (b.dataset.x === 'close') dialog.close();
      else if (b.dataset.x === 'download') { download('steps.tex', area.value, 'application/x-tex;charset=utf-8', dialog); msg.textContent = 'Saved as steps.tex.'; }
      else if (b.dataset.x === 'copy') {
        let ok = false;
        try {
          if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(area.value); ok = true; }
        } catch (e) { ok = false; }
        if (!ok) {
          area.focus();
          area.select();
          try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        }
        msg.textContent = ok ? 'Copied.' : `Could not copy here: the text is selected, press ${isMac ? '⌘C' : 'Ctrl+C'}.`;
      }
    });
    return dialog;
  }
  function openTex() {
    let tex;
    try { tex = stepsLatex(); } catch (e) { window.alert(`Could not make the LaTeX: ${e.message}`); return; }
    const d = texDialog();
    const n = viewer().stepOrder().length;
    d.querySelector('textarea').value = tex;
    d.querySelector('.xnote').textContent = `${n} step${n === 1 ? '' : 's'}, as split now. The preamble lines are in the comment at the top.`;
    d.querySelector('.xmsg').textContent = '';
    if (typeof d.showModal === 'function') { if (!d.open) d.showModal(); } else d.setAttribute('open', '');
    d.querySelector('textarea').scrollTop = 0;
    d.querySelector('[data-x="copy"]').focus();
  }
  function saveSvg() {
    let svg;
    try { svg = automatonSvg(); } catch (e) { window.alert(`Could not make the SVG: ${e.message}`); return; }
    download('automaton.svg', svg, 'image/svg+xml;charset=utf-8');
  }
  const texBtn = document.getElementById('exportTex');
  const svgBtn = document.getElementById('exportSvg');
  const menuBtn = document.getElementById('exportBtn');
  const menu = document.getElementById('exportList');
  const items = () => (menu ? Array.from(menu.querySelectorAll('[role="menuitem"]')) : []);
  function setMenu(open, focusFirst) {
    if (!menu || !menuBtn) return;
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    if (open && focusFirst && items()[0]) items()[0].focus();
  }
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', () => setMenu(menu.hidden, false));
    menuBtn.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowDown') { ev.preventDefault(); setMenu(true, true); } else if (ev.key === 'Escape') setMenu(false);
    });
    document.addEventListener('click', (ev) => { if (!menu.hidden && !ev.target.closest('#exportMenu')) setMenu(false); });
    menu.addEventListener('keydown', (ev) => {
      const list = items();
      const k = list.indexOf(document.activeElement);
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
        ev.preventDefault();
        list[(k + (ev.key === 'ArrowDown' ? 1 : list.length - 1)) % list.length].focus();
      } else if (ev.key === 'Escape') { setMenu(false); menuBtn.focus(); }
    });
  }
  if (texBtn) texBtn.addEventListener('click', () => { setMenu(false); openTex(); });
  if (svgBtn) svgBtn.addEventListener('click', () => { setMenu(false); saveSvg(); });

  window.QHLExport = { stepsLatex, automatonSvg, mathTex, textTex };
})();
