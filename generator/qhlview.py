"""Show QHL+ derivations in a Jupyter notebook, or in any browser, without a server.

page_html(...) builds a self-contained copy of app/index.html: the stylesheet, the viewer (app.js), the figure
export (export.js) and the derivation data are written into the page itself, so the page works from any folder
and inside an <iframe srcdoc>.

    import qhlview
    qhlview.show(payload)                    # payload: qhlgen.payload(...) of one derivation
    qhlview.show(payload, path='out/a.html') # also save the page, to open it full size in a browser
    qhlview.load('rus')                      # an example that is already in app/proofs/
    qhlview.failures(payload)                # what is missing or fails, as text

The viewer reads only what the generator wrote; nothing is checked in the browser.
"""
from __future__ import annotations

import html
import json
import os
import re

APP = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'app'))
PROOFS = os.path.join(APP, 'proofs')


def _read(name):
    with open(os.path.join(APP, name), encoding='utf-8') as f:
        return f.read()


def _inline_script(js):
    # "</script" inside the code would end the element early; "<\/" means the same in JavaScript
    return '<script>\n' + re.sub(r'</(script)', r'<\\/\1', js, flags=re.I) + '\n</script>'


def data_js(key, payload):
    """The same registration the generator writes into app/proofs/<key>.gen.js."""
    return f'(window.QHL_EXAMPLES = window.QHL_EXAMPLES || {{}})[{json.dumps(key)}] = ' + \
        json.dumps(payload, ensure_ascii=False) + ';'


def page_html(examples, title=None):
    """A complete viewer page. examples: one payload, or {key: payload} for several (the first is shown)."""
    if isinstance(examples, dict) and 'tree' in examples:
        examples = {'example': examples}
    page = _read('index.html')
    if title:  # the page's own <title>, before any script is inlined (app.js builds SVG <title> elements)
        page = re.sub(r'<title>[^<]*</title>', lambda m: f'<title>{html.escape(title)}</title>', page, count=1)
    page = page.replace('<link rel="stylesheet" href="styles.css">', '<style>\n' + _read('styles.css') + '\n</style>')
    page = re.sub(r'<script src="proofs/[^"]+"></script>\n?', '', page)
    data = '\n'.join(_inline_script(data_js(k, p)) for k, p in examples.items())
    page = page.replace('<script src="app.js"></script>', data + '\n' + _inline_script(_read('app.js')))
    page = page.replace('<script src="export.js"></script>', _inline_script(_read('export.js')))
    return page


class _Shown:
    """Notebook output: the viewer in an iframe (text/html), with a short text form for plain viewers."""

    def __init__(self, doc, height, path, text):
        self.doc, self.height, self.path, self.text = doc, height, path, text

    def _repr_html_(self):
        frame = (f'<iframe srcdoc="{html.escape(self.doc, quote=True)}" '
                 f'style="width:100%;height:{self.height}px;border:1px solid #d8d8d2;border-radius:6px"></iframe>')
        note = f'<div style="font:12px sans-serif;color:#777">Saved as {html.escape(self.path)}</div>' if self.path else ''
        return frame + note

    def __repr__(self):
        return self.text


def show(examples, height=950, path=None):
    """Show the viewer in the notebook. With path, the same page is also written there."""
    doc = page_html(examples)
    if path:
        os.makedirs(os.path.dirname(os.path.abspath(path)), exist_ok=True)
        with open(path, 'w', encoding='utf-8') as f:
            f.write(doc)
    first = examples if isinstance(examples, dict) and 'tree' in examples else next(iter(examples.values()))
    return _Shown(doc, height, path, f'<QHL+ viewer: {first.get("title", "")}; {summary(first)}>')


def keys():
    """The examples in app/proofs/."""
    return sorted(f[:-len('.gen.js')] for f in os.listdir(PROOFS) if f.endswith('.gen.js'))


def read(key):
    """The payload that app/proofs/<key>.gen.js registers."""
    with open(os.path.join(PROOFS, f'{key}.gen.js'), encoding='utf-8') as f:
        js = f.read()
    return json.loads(js[js.index('] = ') + 4:].rstrip().rstrip(';'))


def load(key, height=950, path=None):
    """Show an example that is already in app/proofs/."""
    return show({key: read(key)}, height, path)


def _nodes(n):
    yield n
    for k in n.get('kids', []):
        yield from _nodes(k)


def summary(p):
    """Counts of verification conditions by status and of missing derivation steps."""
    c = {}
    for n in _nodes(p['tree']):
        if n.get('entail') or n['status'] == 'hole':
            c[n['status']] = c.get(n['status'], 0) + 1
    return ', '.join(f'{v} {k}' for k, v in sorted(c.items())) or 'nothing to check'


def _plain(s):
    s = (s or '').replace('<sup>†</sup>', '†')
    s = s.replace('<sup>', '^(').replace('<sub>', '_(').replace('</sup>', ')').replace('</sub>', ')')
    return html.unescape(re.sub(r'<[^>]+>', '', s))


def failures(p):
    """What is missing or fails, one line each, with the generator's note (counterexample, reason). With nothing
    missing or failing: 'everything is checked' only when every verification condition is checked (proved exactly) and
    the payload has no notes; otherwise how many conditions are only tested and how many notes there are (the legality
    of a matrix or the Γ column only tested on samples, or not checked)."""
    out = []
    for n in _nodes(p['tree']):
        if n['status'] in ('fails', 'hole'):
            mark = '✗' if n['status'] == 'fails' else '?'
            what = (f'{_plain(", ".join(filter(None, n["lhs"])))} ⊨ {_plain(", ".join(filter(None, n["rhs"])))}'
                    if n.get('entail') else _plain(n.get('prog', '')))
            out.append(f'{mark} ({n["rule"]}) {what}\n    {n.get("note", "")}')
    if out:
        return '\n'.join(out)
    tested = sum(1 for n in _nodes(p['tree']) if n.get('entail') and n['status'] != 'checked')
    notes = len(p.get('matrixNotes') or [])
    if not tested and not notes:
        return 'everything is checked'
    lines = ['no failure and no hole']
    if tested:
        lines[0] += (f'; {tested} verification condition{"s are" if tested != 1 else " is"} tested, not proved')
    if notes:
        lines.append(f'{notes} note{"s" if notes != 1 else ""} (tested on samples or not checked, so not proved): '
                     f'see matrixNotes')
    return '\n'.join(lines)
