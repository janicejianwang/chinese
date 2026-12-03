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
h=open('/home/claude/chinese/.tools/cnyhist.html',encoding='utf-8').read().replace('`','\\`').replace('\n','')
s=re.sub(r"const CNYHIST=`.*?`;\n",'',s,flags=re.S)
a2="  const ST=[\n   {n:'① 春节是什么'"
assert s.count(a2)==1
s=s.replace(a2,"  const CNYHIST=`"+h+"`;\n"+a2)
if ",act:'story',ex:1}" not in s:
    b2=",act:'story'}";assert s.count(b2)==1;s=s.replace(b2,",act:'story',ex:1}")
    c2="(x.p.length?`<ol class=\"cnypts\">"
    assert s.count(c2)==1,s.count(c2)
    d2="</li>`).join('')}</ol>`:'')+"
    assert s.count(d2)==1
    s=s.replace(d2,d2+"(x.ex?CNYHIST:'')+")
    s=s.replace("<h4 style=\"margin-top:16px\">🦁 年兽的故事</h4>","<h4 style=\"margin-top:16px\">🦁 年兽的故事（民间传说）</h4>")
s=s.replace("p:['春节是中国的农历新年。','春节一般在公历的一月或二月。','春节的意思是告别旧的一年，迎接新的一年。','春节是家人团圆、迎接新年的重要节日。'],","p:[],")
a3='story(A){A.innerHTML=`<div id="cnyCal"></div><h4'
if a3 in s:
    i3=s.index(a3);j3=s.index("$('#cnySt').onclick",i3);k3=s.index(";try{cnyCal",j3)
    s=s[:i3]+'story(A){A.innerHTML=`<div id="cnyCal"></div>`'+s[k3:]
i=s.rfind('</body>');s=s[:i]+'<script id="cnyCalJs">\n'+js+'</script>\n'+s[i:]
open(f,'w',encoding='utf-8').write(s);print('ok')
