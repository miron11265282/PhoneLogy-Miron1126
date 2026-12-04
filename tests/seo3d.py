# Adds canonical, og/twitter tags and schema.org VideoGame markup to docs/index.html (run after sites3d gen.py)
import re,json
f='docs/index.html'; s=open(f).read()
IO='https://miron11265282.github.io/'; url=IO+'PhoneLogy-Miron1126/'; img=url+'img/og3d.jpg'
s=re.sub(r'\n?<!--seo-->.*?<!--/seo-->\n?','',s,flags=re.S)
s=re.sub(r'(<meta property="og:image" content=")[^"]*','\\g<1>'+img,s)
desc=re.search(r'<meta name="description" content="([^"]*)"',s).group(1)
ld={"@context":"https://schema.org","@type":"VideoGame","name":"PhoneLogy","url":url,"image":img,"description":desc,"genre":["Симулятор","Ремонт техники"],"gamePlatform":["Windows","macOS","Linux","Android","Браузер"],
 "applicationCategory":"GameApplication","operatingSystem":"Windows, macOS, Linux, Android","inLanguage":["ru","en"],"downloadUrl":"https://github.com/miron11265282/PhoneLogy-Miron1126/releases/latest",
 "offers":{"@type":"Offer","price":"0","priceCurrency":"RUB"},"author":{"@type":"Person","name":"Miron1126","alternateName":"miron11265282","url":IO}}
extra=f'''<!--seo-->
<link rel="canonical" href="{url}">
<meta name="author" content="Miron1126 (miron11265282)">
<meta name="keywords" content="PhoneLogy, игра про ремонт телефонов, симулятор ремонта, miron1126, miron11265282, Miron1126">
<meta property="og:type" content="website">
<meta property="og:url" content="{url}">
<meta property="og:site_name" content="Miron1126">
<meta property="og:locale" content="ru_RU">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{img}">
<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False)}</script>
<!--/seo-->
'''
s=s.replace('<meta name="theme-color"',extra+'<meta name="theme-color"',1)
open(f,'w').write(s); print('seo ok')
