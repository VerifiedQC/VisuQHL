"""Shared parts of the measurement drivers (table1.py, identical.py, nbtime.py, profile_generate.py, table2.py,
premises.py).

The repository root is the parent of this folder. Every driver copies the project into a new temporary directory and
runs the example scripts there, so the runs write their data files into the copy and never into app/proofs of the
checkout. The children run with Python's bytecode cache at its default: PYTHONDONTWRITEBYTECODE and
PYTHONPYCACHEPREFIX are removed from their environment and python is called without -B. The scripts that run inside
the copy (table1_runner.py, table2_runner.py, table2_full.py, premises_runner.py and the child part of
profile_generate.py) do not import this module, so nothing is written into this folder."""
import json
import os
import platform
import shutil
import subprocess
import sys
import tempfile
import threading
import time

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)
# the 14 example scripts in the order of the runs
EXAMPLES = ['bell', 'parh', 'cluster', 'rus', 'qft', 'tgate', 'qftloop', 'hubbardlcu', 'hubbardqsp', 'qpe', 'qftq', 'bk',
            'trotter', 'iqft']
# the data files each script writes: the main derivation first, then the versions with a broken annotation
KEYS = {'rus': ['rus', 'rus-noinv', 'rus-wronginv'], 'qft': ['qft', 'qft-wrongassert'], 'qftloop': ['qftloop', 'qftloop-loose']}
LIMIT = 900  # a run is killed after 15 minutes


def keys(name):
    return KEYS.get(name, [name])


def run_env():
    env = dict(os.environ)
    env.pop('PYTHONDONTWRITEBYTECODE', None)
    env.pop('PYTHONPYCACHEPREFIX', None)
    return env


def copy_project():
    """Copy generator/ (without .venv and __pycache__), app/ and notebook/ of the checkout into a new temporary
    directory and return its path."""
    dest = tempfile.mkdtemp(prefix='qhl-measure-')
    ignore = shutil.ignore_patterns('.venv', '__pycache__', '*.pyc', '.ipynb_checkpoints', '.DS_Store')
    for d in ('generator', 'app', 'notebook'):
        shutil.copytree(os.path.join(REPO, d), os.path.join(dest, d), ignore=ignore)
    return dest


def remove_copy(path, keep):
    if keep:
        print('the copy of the project stays in', path, flush=True)
    else:
        shutil.rmtree(path, ignore_errors=True)


def git(*args):
    r = subprocess.run(['git', '-C', REPO, *args], capture_output=True, text=True)
    return r.stdout.strip() if r.returncode == 0 else None


def run_info(python, out, **extra):
    """Record the commit, the interpreter, the library versions and the machine in <out>/run-info.json."""
    code = ('import json, sys, sympy, numpy, z3\n'
            'print(json.dumps({"python": sys.version.split()[0], "sympy": sympy.__version__, "numpy": numpy.__version__,'
            ' "z3": z3.get_version_string()}))')
    r = subprocess.run([python, '-c', code], capture_output=True, text=True, env=run_env())
    try:
        versions = json.loads(r.stdout)
    except ValueError:
        versions = {'error': r.stderr[-500:]}
    cpu = subprocess.run(['sysctl', '-n', 'machdep.cpu.brand_string'], capture_output=True, text=True).stdout.strip()
    info = {'commit': git('rev-parse', 'HEAD'), 'uncommitted_changes': git('status', '--porcelain', '--untracked-files=no'),
            'interpreter': python, 'versions': versions, 'machine': cpu or platform.processor() or platform.machine(),
            'started': time.strftime('%Y-%m-%d %H:%M:%S'), **extra}
    with open(os.path.join(out, 'run-info.json'), 'w') as f:
        json.dump(info, f, indent=1)
    return info


def _hot_processes():
    """Processes above 30 % CPU other than this driver and ps itself: list of (pcpu, command)."""
    r = subprocess.run(['ps', '-Ao', 'pid,pcpu,command'], capture_output=True, text=True)
    out = []
    for line in r.stdout.splitlines()[1:]:
        parts = line.split(None, 2)
        if len(parts) == 3 and parts[0] != str(os.getpid()) and float(parts[1]) > 30 and not parts[2].startswith('ps '):
            out.append((float(parts[1]), parts[2]))
    return out


def wait_quiet(max_load=3.5, quiet=30, limit=3600):
    """Wait until, for `quiet` seconds in a row, no other process uses more than 30 % CPU and the 1-minute load average
    is at most `max_load`; give up waiting after `limit` seconds. Returns the seconds waited."""
    calm, waited = 0, 0
    while calm < quiet and waited < limit:
        calm = calm + 5 if not _hot_processes() and os.getloadavg()[0] <= max_load else 0
        time.sleep(5)
        waited += 5
    return waited


class LoadLog:
    """Append one line every 10 s to a file: time, load averages, and the processes above 30 % CPU."""

    def __init__(self, path):
        self.path, self.stop = path, threading.Event()
        self.thread = threading.Thread(target=self._loop, daemon=True)

    def _loop(self):
        while not self.stop.is_set():
            hot = '; '.join(f'{p:5.1f} {c[:100]}' for p, c in _hot_processes())
            with open(self.path, 'a') as f:
                f.write(f"{time.strftime('%H:%M:%S')} {' '.join(f'{x:.2f}' for x in os.getloadavg())} | {hot}\n")
            self.stop.wait(10)

    def __enter__(self):
        self.thread.start()
        return self

    def __exit__(self, *exc):
        self.stop.set()
        self.thread.join()


class Log:
    """Print a line and append it to a file."""

    def __init__(self, path):
        self.f = open(path, 'a')

    def __call__(self, *a):
        line = ' '.join(str(x) for x in a)
        print(line, flush=True)
        self.f.write(line + '\n')
        self.f.flush()


def start(out, python, wait, log, what):
    """Create the output folder, wait for a quiet machine unless wait is False, and record the run info."""
    waited = wait_quiet() if wait else 0
    log('start', time.strftime('%Y-%m-%d %H:%M:%S'), what, f'waited {waited} s for a quiet machine' if wait else 'no wait',
        'load', ' '.join(f'{x:.2f}' for x in os.getloadavg()))
    return run_info(python, out, what=what, waited_for_quiet_s=waited)


def outdir(path):
    path = os.path.abspath(path)
    if os.path.commonpath([path, os.path.join(REPO, 'app')]) == os.path.join(REPO, 'app'):
        sys.exit('refusing to write results inside app/')
    os.makedirs(path, exist_ok=True)
    return path
