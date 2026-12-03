# 把评分脚本插到影子跟读页面（只插一次）
import sys,re
js=open('/home/claude/chinese/.tools/shscore.js',encoding='utf-8').read()
for f in sys.argv[1:]:
    s=open(f,encoding='utf-8').read()
    s=re.sub(r'<script id="shScore">.*?</script>\n?','',s,flags=re.S)
    i=s.rfind('</body>');s=s[:i]+js+s[i:]
    open(f,'w',encoding='utf-8').write(s);print('ok',f)
