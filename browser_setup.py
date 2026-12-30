from pathlib import Path
from shutil import which
from os import getenv

def browser(p):
    path = getenv("CHROMIUM_EXECUTABLE")
    if not path and not Path(p.chromium.executable_path).exists():
        path = which("chromium") or which("google-chrome")
    return p.chromium.launch(executable_path=path)
