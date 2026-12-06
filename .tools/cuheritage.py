# 八大菜系：加「中餐」申遗成功的消息（横幅 + 时间线最后一条）。用法：python3 cuheritage.py 明文页.html ...
import sys
SAY='2026年12月1日，中餐被列入联合国教科文组织人类非物质文化遗产代表作名录。八大菜系都是中餐的一部分。'
BAN=('<div class="card cuher" style="border-left:6px solid #C9302A;display:flex;gap:10px;align-items:flex-start">'
 '<span style="font-size:30px;line-height:1">🏅</span><div><b>好消息：「中餐」申遗成功！</b>'
 '<button class="btn sm" type="button" onclick="try{speak(this.dataset.q)}catch(e){}" data-q="'+SAY+'" aria-label="读" style="margin-left:6px">🔊</button>'
 '<p style="margin:6px 0 0;line-height:1.7">2026年12月1日，「<b>中餐——中国人关于食物烹饪及享用的知识和实践</b>」被列入联合国教科文组织<b>人类非物质文化遗产代表作名录</b>。八大菜系都是中餐的一部分。</p></div></div>\n    ')
A='最后听听它们的来历！</p>\n    '
T='<li><b>20 世纪 80 年代</b><span>「八大菜系」这个名字正式定下来，90 年代大家都这么说</span></li>'
for f in sys.argv[1:]:
    s=open(f,encoding='utf-8').read()
    if 'class="card cuher"' in s: print('already',f);continue
    assert s.count(A)==1 and s.count(T)==1,f
    s=s.replace(A,A+BAN).replace(T,T+'<li><b>2026 年</b><span>「中餐」申遗成功，列入联合国教科文组织人类非物质文化遗产代表作名录</span></li>')
    open(f,'w',encoding='utf-8').write(s);print('ok',f)
