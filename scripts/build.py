"""Validate animation coverage and refresh social previews and versioned assets."""
from pathlib import Path
from html import escape
import json,re,hashlib
root=Path(__file__).resolve().parent.parent
script=(root/'quiz.js').read_text(encoding='utf8')
bank=json.JSONDecoder().raw_decode(script.split('const Q=',1)[1])[0]
comparisons=(root/'comparisons.js').read_text(encoding='utf8')
choices=json.JSONDecoder().raw_decode(comparisons.split('const choices=',1)[1])[0]
if set(choices) != set(bank):
    raise ValueError(f'Question/comparison mismatch: {set(choices) ^ set(bank)}')
for number,rows in choices.items():
    if len(rows)!=len(bank[number][1]) or any(len(row)!=2 or not all(row) for row in rows):
        raise ValueError(f'Incomplete comparison for question {number}')
films=(root/'films.js').read_text(encoding='utf8')
# Each entry in the scene registry is [question IDs, drawing function, seconds].
registry=films.split('const scenes=new Map()',1)[1].split('scenes.set(',1)[0]
covered=set()
for ids,seconds in re.findall(r'\[\s*(\[[\d,\s]+\])\s*,\s*\w+\s*,\s*(\d+)\s*\]',registry):
    for number in json.loads(ids):
        if str(number) in covered or not 0 < int(seconds) <= 15:
            raise ValueError(f'Check duplicate or invalid animation duration for question {number}')
        covered.add(str(number))
if covered != set(bank):
    raise ValueError(f'Question/animation mismatch: {sorted(covered ^ set(bank),key=int)}')
template=(root/'index.html').read_text(encoding='utf8')
base='https://rezachki.xyz/'
image=base+'share-bg.jpg'
def build(path,title,description):
    url=base+path
    name=escape(title)
    summary=escape(description)
    tags=f"""<!-- preview -->
<title>{name}</title>
<link rel="canonical" href="{url}">
<meta name="description" content="{summary}">
<meta property="og:locale" content="bg_BG">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Резачки">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{name}">
<meta property="og:description" content="{summary}">
<meta property="og:image" content="{image}">
<meta property="og:image:secure_url" content="{image}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Резачки · Подготовка за изпит по работа с бензиномоторни триони">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{name}">
<meta name="twitter:description" content="{summary}">
<meta name="twitter:image" content="{image}">
<!-- /preview -->"""
    page=re.sub('<!-- preview -->.*?<!-- /preview -->',lambda _:tags,template,flags=re.S)
    for asset in ('style.css','films.js','quiz.js','comparisons.js'):
        version=hashlib.sha256((root/asset).read_bytes().replace(b'\r\n',b'\n')).hexdigest()[:10]
        page=re.sub(re.escape(asset)+r'(?:\?v=[0-9a-f]+)?',asset+'?v='+version,page)
    if path:
        page=re.sub('<!-- home preload -->.*?<!-- /home preload -->\n?', '', page, flags=re.S)
        page=page.replace('href="style.css','href="/style.css').replace('src="films.js','src="/films.js').replace('src="quiz.js','src="/quiz.js')
    out=root/path/'index.html'
    out.parent.mkdir(parents=True,exist_ok=True)
    out.write_text(page,encoding='utf8')
build('','Резачки · Бензиномоторни триони','Подготви се за изпита с 71 въпроса, 5 нива, анимирани схеми и пробен тест от 30 въпроса.')
for i,(q,*_) in bank.items():
    label='Въпрос №'+i if int(i)<=54 else 'Допълнителен въпрос №'+str(int(i)-54)
    build('q/'+i+'/',q.rstrip(':; .')+' · Резачки',label+' · Избери отговор и виж обяснението. Подготовка за изпит по работа с бензиномоторни триони.')
