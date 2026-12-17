"""Refresh social previews and versioned assets after editing index.html, quiz.js or style.css."""
from pathlib import Path
from html import escape
import json,re,hashlib
root=Path(__file__).resolve().parent.parent
script=(root/'quiz.js').read_text(encoding='utf8')
bank=json.JSONDecoder().raw_decode(script.split('const Q=',1)[1])[0]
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
    for asset in ('style.css','films.js','quiz.js'):
        version=hashlib.sha256((root/asset).read_bytes().replace(b'\r\n',b'\n')).hexdigest()[:10]
        page=re.sub(re.escape(asset)+r'(?:\?v=[0-9a-f]+)?',asset+'?v='+version,page)
    if path:
        page=page.replace('href="style.css','href="/style.css').replace('src="films.js','src="/films.js').replace('src="quiz.js','src="/quiz.js')
    out=root/path/'index.html'
    out.parent.mkdir(parents=True,exist_ok=True)
    out.write_text(page,encoding='utf8')
build('','Резачки · Бензиномоторни триони','Подготви се за изпита с 71 въпроса, 5 нива, анимирани схеми и пробен тест от 30 въпроса.')
for i,(q,*_) in bank.items():
    label='Въпрос №'+i if int(i)<=54 else 'Допълнителен въпрос №'+str(int(i)-54)
    build('q/'+i+'/',q.rstrip(':; .')+' · Резачки',label+' · Избери отговор и виж обяснението. Подготовка за изпит по работа с бензиномоторни триони.')
