"""Joins the scripts into js/site.bundle.js, so index.html also works when opened from the folder.
Run from the project folder after changing anything in js/ or vendor/:  python tools/bundle.py"""
import re

ORDER = ['vendor/landing.js', 'vendor/well.js', 'vendor/params.js', 'vendor/black-hole.js',
         'js/calendar.js', 'js/mark.js', 'js/main.js', 'js/motion.js', 'vendor/market-book.js']
name = lambda path: path.rsplit('/', 1)[-1]
pairs = lambda text, flip: ', '.join(
    (f'{b}: {a}' if flip else f'{a}: {b}') for a, b in
    ((p.split(' as ') * 2)[:2] if ' as ' in p else (p, p) for p in (x.strip() for x in text.split(',')) if p))

out = ['/* Built by tools/bundle.py. Edit the files in js/ and vendor/ instead. */', '(() => {', 'const $parts = {};']
for path in ORDER:
    src = open(path, encoding='utf8').read()
    src = re.sub(r'import\s*\{([^}]*)\}\s*from\s*["\']([^"\']+)["\'];?',
                 lambda m: f'const {{ {pairs(m[1], False)} }} = $parts["{name(m[2])}"];', src)
    src = re.sub(r'await import\(\'([^\']+)\'\)', lambda m: f'$parts["{name(m[1])}"]', src)
    names = re.findall(r'^export (?:const|function) (\w+)', src, re.M)
    src = re.sub(r'^export (const|function) ', r'\1 ', src, flags=re.M)
    ret = [f'return {{ {", ".join(names)} }};'] if names else []
    src = re.sub(r'export\s*\{([^{}]*)\};?\s*$', lambda m: f'\nreturn {{ {pairs(m[1], True)} }};', src)
    out += [f'\n// ---- {path}', f'$parts["{name(path)}"] = (() => {{', src.rstrip(), *ret, '})();']
out.append('})();\n')
open('js/site.bundle.js', 'w', encoding='utf8', newline='\n').write('\n'.join(out))

# The addresses of the script and the stylesheet change with their contents, so browsers never show an old copy.
import hashlib
page = open('index.html', encoding='utf8').read()
for path in ('css/site.css', 'js/site.bundle.js'):
    mark = hashlib.sha256(open(path, 'rb').read().replace(b'\r\n', b'\n')).hexdigest()[:8]
    page = re.sub(re.escape(path) + r'(\?v=\w+)?"', f'{path}?v={mark}"', page)
open('index.html', 'w', encoding='utf8', newline='\n').write(page)
