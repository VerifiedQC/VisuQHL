"""How long the three RUS cells of notebook/qhl_viewer.ipynb take, in a fresh kernel.

usage: python measurements/nbtime.py --out DIR [--runs 3] [--kernel python3] [--no-wait] [--keep-copy]

Run it with the interpreter that has nbclient and the kernel (the generator's .venv). Copies the project into a new
temporary directory, then executes the copy of the notebook --runs times, each in a fresh kernel (default bytecode
cache, working directory notebook/ of the copy), and reports for the cells 7, 9 and 11 (ids 465ecd2e, 7a3ceac7,
5442282d: RUS with no loop invariant, the wrong one and J(m)) the time from iopub.execute_input to
shell.execute_reply, as Jupyter records it. Cell 11 runs after the cells 7 and 9 in the same kernel. The cells write
their HTML into the copy's notebook/out. Waits for a quiet machine first and logs the load into DIR/load.log.
Writes DIR/nbtime.json and DIR/nbtime.log; the executed notebooks are not kept.
"""
import argparse
import copy
import json
import os
import statistics
import sys
import time
from datetime import datetime

sys.dont_write_bytecode = True  # this driver writes nothing into measurements/
import common  # noqa: E402

CELLS = {7: '465ecd2e', 9: '7a3ceac7', 11: '5442282d'}


def ts(x):
    return datetime.fromisoformat(x.replace('Z', '+00:00'))


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('--out', required=True, help='folder for the results')
    ap.add_argument('--runs', type=int, default=3)
    ap.add_argument('--kernel', default='python3')
    ap.add_argument('--no-wait', action='store_true', help='do not wait for a quiet machine')
    ap.add_argument('--keep-copy', action='store_true', help='keep the temporary copy of the project')
    a = ap.parse_args()
    import nbformat
    from nbclient import NotebookClient
    out = common.outdir(a.out)
    log = common.Log(os.path.join(out, 'nbtime.log'))
    common.start(out, sys.executable, not a.no_wait, log, 'nbtime')
    proj = common.copy_project()
    nbdir = os.path.join(proj, 'notebook')
    os.environ.pop('PYTHONDONTWRITEBYTECODE', None)
    os.environ.pop('PYTHONPYCACHEPREFIX', None)
    src = nbformat.read(os.path.join(nbdir, 'qhl_viewer.ipynb'), as_version=4)
    for i, cid in CELLS.items():
        assert src.cells[i].get('id') == cid, (i, cid)
    rows = []
    try:
        with common.LoadLog(os.path.join(out, 'load.log')):
            for k in range(a.runs):
                nb = copy.deepcopy(src)
                NotebookClient(nb, timeout=600, kernel_name=a.kernel, record_timing=True,
                               resources={'metadata': {'path': nbdir}}).execute()
                row = {}
                for i in CELLS:
                    e = nb.cells[i].metadata['execution']
                    row[i] = (ts(e['shell.execute_reply']) - ts(e['iopub.execute_input'])).total_seconds()
                row['cell11_output'] = [o.get('text', '') for o in nb.cells[11].outputs if o.get('output_type') == 'stream']
                row['errors'] = [c.get('id') for c in nb.cells if c.cell_type == 'code'
                                 for o in c.outputs if o.get('output_type') == 'error']
                rows.append(row)
                log(k, {i: round(row[i], 3) for i in CELLS}, row['cell11_output'], 'errors', row['errors'], time.strftime('%H:%M:%S'))
                json.dump(rows, open(os.path.join(out, 'nbtime.json'), 'w'), indent=1)
    finally:
        common.remove_copy(proj, a.keep_copy)
    log('median per cell:', {i: round(statistics.median(r[i] for r in rows), 3) for i in CELLS},
        'largest:', {i: round(max(r[i] for r in rows), 3) for i in CELLS})


if __name__ == '__main__':
    main()
