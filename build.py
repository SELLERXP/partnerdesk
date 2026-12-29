from pathlib import Path
s=Path('docs/index.html').read_text()
Path('pages/index.html').write_text(s.replace('const server=false','const server=true').replace('content=no-referrer','content=same-origin'))
