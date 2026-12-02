"""One-off helper: turn a design page's <main> into an Astro template plus English and Arabic string tables.

Usage: python3 scripts/extract-design.py <page> <out-dir>
Writes <out-dir>/<page>.astro.txt, <page>.en.ts.txt, <page>.ar.ts.txt for a human to review and place.
The design files stay the source of truth for copy; this only avoids retyping it.
"""
import re, sys, json, pathlib

page, out = sys.argv[1], pathlib.Path(sys.argv[2])
html = pathlib.Path(f'design/pages/{page}.html').read_text()
main = re.search(r'<main(?: id="main")?>(.*)</main>', html, re.S).group(1)

pair = re.compile(r'<span data-ar(?:="")?>(.*?)</span><span data-en(?:="")?>(.*?)</span>', re.S)
en, ar, used = {}, {}, set()

def key_for(text):
    words = re.sub(r'<[^>]+>', ' ', text)
    words = re.findall(r'[A-Za-z0-9]+', words)[:4] or ['s']
    k = words[0].lower() + ''.join(w.capitalize() for w in words[1:])
    if k[0].isdigit():
        k = 'n' + k
    base, i = k, 2
    while k in used:
        k, i = f'{base}{i}', i + 1
    used.add(k)
    return k

def repl(m):
    a, e = m.group(1).strip(), m.group(2).strip()
    k = next((k for k in en if en[k] == e and ar[k] == a), None) or key_for(e)
    en[k], ar[k] = e, a
    return f'<Fragment set:html={{s.{k}}} />' if '<' in e or '<' in a else f'{{s.{k}}}'

tpl = pair.sub(repl, main)

def link(m):
    target, hash_ = m.group(1), m.group(2)
    target = 'home' if target == 'index' else target
    return f"href={{pathOf('{target}', lang{', ' + repr(hash_) if hash_ else ''})}}"

tpl = re.sub(r'href="([a-z]+)\.html(?:#([a-z0-9-]+))?"', link, tpl)
tpl = re.sub(r'href="mailto:info@lct-eg\.com([^"]*)"', lambda m: 'href={`mailto:${company.email}' + m.group(1).replace('&amp;', '&') + '`}', tpl)
tpl = tpl.replace('>info@lct-eg.com<', '>{company.email}<')
tpl = re.sub(r'="" ', ' ', tpl).replace('="">', '>')

def ts(d):
    return 'export default {\n' + ''.join(f'  {k}: {json.dumps(v, ensure_ascii=False)},\n' for k, v in d.items()) + '};\n'

out.mkdir(parents=True, exist_ok=True)
(out / f'{page}.astro.txt').write_text(tpl)
(out / f'{page}.en.ts.txt').write_text(ts(en))
(out / f'{page}.ar.ts.txt').write_text(ts(ar))
print(f'{page}: {len(en)} strings; leftover data-ar/en: {tpl.count("data-ar") + tpl.count("data-en")}')
