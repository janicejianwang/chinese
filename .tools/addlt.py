# 把「听力训练」加进解密后的课文页。用法：python3 addlt.py 明文页.html 课号
import sys,re,json,subprocess
f,n=sys.argv[1],sys.argv[2];s=open(f,encoding='utf-8').read()
data=subprocess.check_output(['node','-e',f"process.stdout.write(JSON.stringify(require('/home/claude/chinese/.tools/ltdata.js')[{n}]))"]).decode()
js=open('/home/claude/chinese/.tools/ltrain.js',encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
s=re.sub(r'<script id="ltJs">.*?</script>\n?','',s,flags=re.S)
if 'data-tab="ltrain"' not in s:
    rep('<button class="ddi" role="menuitem" data-tab="listen">听力问答</button>','<button class="ddi" role="menuitem" data-tab="listen">听力问答</button>\n          <button class="ddi" role="menuitem" data-tab="ltrain">听力训练</button>')
    rep("'listen','lesson',","'listen','ltrain','lesson',")
    rep('  <!-- 听力 -->\n','''  <!-- 听力训练 -->
  <section class="panel" id="p-ltrain" role="tabpanel" hidden>
    <h2 id="ltTitle">听力训练</h2>
    <p class="lede">课文拆成了一句一句。先点「🔊 听这句」，不看原文，听完回答下面的问题；一句的题都答完了，原文会自己出来。听不清可以多听几遍。</p>
    <div id="ltList" class="ltlist"></div>
    <div class="card row" style="margin-top:12px;justify-content:space-between;position:sticky;bottom:8px;z-index:2"><span class="result" id="ltScore" style="font-size:24px"></span><span class="row"><span id="ltSub"></span><button class="btn" id="ltRedo">重做</button></span></div>
    <style>.ltlist{display:flex;flex-direction:column;gap:14px}.ltcard{display:flex;flex-direction:column;gap:10px}.lthead{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.ltno{font-size:18px;margin-right:4px}.ltsent{font-size:22px;padding:8px 12px;border-radius:12px;background:var(--surface-2,rgba(0,0,0,.04))}.ltqs{display:flex;flex-direction:column;gap:12px}.ltqs .lopts{display:flex;flex-wrap:wrap;gap:8px}</style>
  </section>

  <!-- 听力 -->
''')
    rep('buildShadow();showLine(0);','buildShadow();try{LT.build()}catch(e){}showLine(0);')
i=s.rfind('</body>');s=s[:i]+'<script id="ltJs">\nconst LTD={'+n+':'+data+'};\n'+js+'</script>\n'+s[i:]
open(f,'w',encoding='utf-8').write(s);print('ok',n)
