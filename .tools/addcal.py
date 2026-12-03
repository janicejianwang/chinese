# 把春节日历加到「春节是什么」那一站。用法：python3 addcal.py 明文页.html
import sys,re
f=sys.argv[1];s=open(f,encoding='utf-8').read()
js=open('/home/claude/chinese/.tools/cnycal.js',encoding='utf-8').read().replace('__LUNAR__',open('/home/claude/chinese/.tools/lunar.json').read())
s=re.sub(r'<script id="cnyCalJs">.*?</script>\n?','',s,flags=re.S)
a="story(A){A.innerHTML=`<h4>🦁 年兽的故事</h4>"
if a in s:
    assert s.count(a)==1
    s=s.replace(a,"story(A){A.innerHTML=`<div id=\"cnyCal\"></div><h4 style=\"margin-top:16px\">🦁 年兽的故事</h4>")
    b="$('#cnySt').onclick=()=>say(LAST[1].replace(/<[^>]+>/g,''))},"
    assert s.count(b)==1
    s=s.replace(b,"$('#cnySt').onclick=()=>say(LAST[1].replace(/<[^>]+>/g,''));try{cnyCal($('#cnyCal'))}catch(e){console.warn(e)}},")
i=s.rfind('</body>');s=s[:i]+'<script id="cnyCalJs">\n'+js+'</script>\n'+s[i:]
open(f,'w',encoding='utf-8').write(s);print('ok')
