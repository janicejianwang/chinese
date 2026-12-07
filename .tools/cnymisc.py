# ⑥ 春节文化删掉「查一查你的生肖」；年夜饭加「饺子」。用法：python3 cnymisc.py 明文页.html ...
import sys,re
for f in sys.argv[1:]:
    s=open(f,encoding='utf-8').read()
    i=s.find('\n       <h4 style="margin-top:12px">🐲 查一查你的生肖</h4>')
    if i>=0:
        j=s.index('</div>`;',i)+len('</div>`;')
        s=s[:i]+'`;'+s[j:]
        a=s.index("$('#cnyFu').onclick=()=>say('福倒了，福到了！');");b=s.index("},\n   book(A){",a)
        s=s[:a]+"$('#cnyFu').onclick=()=>say('福倒了，福到了！')"+s[b:]
    if '["c600", "饺子"]' not in s:
        a='const DISH={"中国菜": ['
        assert s.count(a)==1;s=s.replace(a,a+'["c600", "饺子"], ')
        a="MEAN={'清蒸鲈鱼':'年年有余',"
        assert s.count(a)==1;s=s.replace(a,"MEAN={'饺子':'招财进宝',"+a[6:])
    open(f,'w',encoding='utf-8').write(s);print('ok',f)
