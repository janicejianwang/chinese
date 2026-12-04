# 把影子跟读评分（shscore.js）加进解密后的课文页。用法：python3 addscore.py 明文页.html ...
import sys,re
js=open('/home/claude/chinese/.tools/shscore.js',encoding='utf-8').read()
for f in sys.argv[1:]:
    s=open(f,encoding='utf-8').read();s=re.sub(r'<script id="shScore">.*?</script>\n?','',s,flags=re.S)
    i=s.rfind('</body>');s=s[:i]+js+s[i:];open(f,'w',encoding='utf-8').write(s);print('ok',f)
