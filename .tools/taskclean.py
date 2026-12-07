# 学生端「任务」：标题里不显示词库名称（括号里的那些字），只留「课文一/课文二」；老师写的说明用红色。
import sys
for f in sys.argv[1:]:
    s=open(f,encoding='utf-8').read()
    if 'function stuTitle' in s: print('already',f);continue
    a='${esc(t.title)}</span>${t.daily?'
    assert s.count(a)==1,(f,s.count(a))
    s=s.replace(a,'${esc(tVerified()?t.title:stuTitle(t))}</span>${t.daily?')
    b='${t.note?`<div class="nt">${esc(t.note)}</div>`:\'\'}'
    assert s.count(b)==1,(f,s.count(b))
    s=s.replace(b,'${t.note?`<div class="nt tknote">${esc(t.note)}</div>`:\'\'}')
    c='function tShort(t){'
    s=s.replace(c,"function stuTitle(t){let x=tStripB(t.title||'').trim();const b=String(t.bank||'');if(b==='l1')x+=' · 课文一';else if(b==='l2')x+=' · 课文二';return x}\n"+c,1)
    i=s.find('</head>');s=s[:i]+'<style id="tkNoteCss">.taski .nt.tknote{color:#C9302A;font-weight:700;font-size:14px}</style>'+s[i:]
    open(f,'w',encoding='utf-8').write(s);print('ok',f)
