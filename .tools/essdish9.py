# 交给老师的年夜饭：显示成 3×3 九宫格（图 + 菜名）。用法：python3 essdish9.py 明文页.html ...
import sys,re,json
for f in sys.argv[1:]:
    s=open(f,encoding='utf-8').read()
    m=re.search(r'const DISH=(\{.*?\}),IMG=',s,re.S);D=json.loads(m.group(1))
    names={i:n for v in D.values() for i,n in v}
    old='.map(d=>`<img src="../data/cny/${esc(d)}.webp?v=5" alt="" loading="lazy">`).join(\'\')}</div>`'
    new='.map(d=>`<figure><img src="../data/cny/${esc(d)}.webp?v=5" alt="" loading="lazy"><figcaption>${esc((window.CNYDN||{})[d]||\'\')}</figcaption></figure>`).join(\'\')}</div>`'
    n=s.count(old)
    if n: s=s.replace(old,new)
    assert n==2 or 'window.CNYDN' in s,(f,n)
    s=re.sub(r'<script id="cnyDN">.*?</script>\n?','',s,flags=re.S);s=re.sub(r'<style id="essdish9">.*?</style>','',s,flags=re.S)
    css=('<style id="essdish9">.essdish{display:grid!important;grid-template-columns:repeat(3,1fr);gap:6px!important;max-width:360px;padding:10px!important;border-radius:16px!important;background:#B23A2E!important}'
         '.essdish figure{margin:0;background:rgba(255,255,255,.14);border-radius:10px;padding:4px;display:flex;flex-direction:column;align-items:center}'
         '.essdish img{width:100%!important;height:auto!important;aspect-ratio:1;object-fit:contain}'
         '.essdish figcaption{color:#fff;font-size:12px;line-height:1.2;text-align:center;margin-top:2px}</style>')
    i=s.find('</head>');s=s[:i]+css+s[i:]
    i=s.rfind('</body>');s=s[:i]+'<script id="cnyDN">window.CNYDN='+json.dumps(names,ensure_ascii=False,separators=(',',':'))+';</script>\n'+s[i:]
    open(f,'w',encoding='utf-8').write(s);print('ok',f,n,len(names))
