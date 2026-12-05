# 拼句子：放好的字可以自由换位置（点选再点 / 拖动），不用全部拿下来重放。用法：python3 zifree.py 明文页.html ...
import sys
NEW_FUNCS = r'''function zSet(b,t){b.tile=t||null;b.textContent=t?t.textContent:'';b.classList.toggle('fill',!!t);b.classList.remove('bad','good')}
function zSel(b){if(Z.sel)Z.sel.classList.remove('sel');Z.sel=b||null;if(b)b.classList.add('sel')}
function zFull(){return Z.boxes.every(x=>x.tile)}
/* 都放满了：第一次放满自动检查；换过位置以后点「检查」 */
function zUpd(auto){if(Z.lock)return;if(zFull()){if(auto)return zCheck();$('#zDone').innerHTML='<div class="row" style="justify-content:center"><button class="btn primary" id="zChk" style="font-size:20px">✓ 检查</button></div>';$('#zChk').onclick=zCheck}else $('#zDone').innerHTML=''}
/* 点下面的字：放进选中的格子，没有选中就放进第一个空格子 */
function zPut(t){if(Z.lock||t.disabled)return;const wasFull=zFull();const b=Z.sel||Z.boxes.find(x=>!x.tile);if(!b)return;if(b.tile)b.tile.disabled=false;zSet(b,t);t.disabled=true;zSel(null);zUpd(!wasFull)}
/* 点上面的字：先选中（变黄），再点另一个格子就换位置，再点它自己就放回下面 */
function zBack(b){if(Z.lock)return;if(Z.sel===b){b.tile.disabled=false;zSet(b,null);zSel(null);return zUpd()}
  if(Z.sel){const a=Z.sel,ta=a.tile,tb=b.tile;zSet(b,ta);zSet(a,tb);zSel(null);return zUpd()}if(b.tile)zSel(b)}
/* 拖动：把字拖到哪个格子就放到哪儿；把上面的字拖回下面就放回去 */
(function(){let src=null,gh=null,x0=0,y0=0,moved=false;
  const pick=e=>e.target.closest&&e.target.closest('#zAns .zbox, #zPool .ztile');
  document.addEventListener('pointerdown',e=>{const t=pick(e);if(!t||Z.lock||!Z.on)return;if(t.classList.contains('zbox')&&!t.tile)return;if(t.disabled)return;src=t;x0=e.clientX;y0=e.clientY;moved=false},true);
  document.addEventListener('pointermove',e=>{if(!src)return;if(!moved&&Math.hypot(e.clientX-x0,e.clientY-y0)<8)return;
    if(!moved){moved=true;gh=src.cloneNode(true);gh.className=(src.className+' zghost').replace(/\b(sel|bad|good)\b/g,'');gh.removeAttribute('id');document.body.appendChild(gh);src.classList.add('zdrag')}
    gh.style.left=(e.clientX-gh.offsetWidth/2)+'px';gh.style.top=(e.clientY-gh.offsetHeight/2)+'px';e.preventDefault()},{passive:false});
  const end=e=>{if(!src)return;const s=src;src=null;if(!moved)return;s.classList.remove('zdrag');if(gh){gh.remove();gh=null}
    const under=document.elementFromPoint(e.clientX,e.clientY),box=under&&under.closest('#zAns .zbox'),pool=under&&under.closest('#zPool');
    if(s.classList.contains('ztile')){if(box){zSel(box);zPut(s)}}
    else if(box&&box!==s){zSel(s);zBack(box)}else if(pool){zSel(s);zBack(s)}
    const stop=ev=>{ev.stopPropagation();ev.preventDefault()};document.addEventListener('click',stop,{capture:true,once:true});setTimeout(()=>document.removeEventListener('click',stop,true),50)};
  document.addEventListener('pointerup',end,true);document.addEventListener('pointercancel',()=>{if(src){src.classList.remove('zdrag');src=null}if(gh){gh.remove();gh=null}},true)})();
'''
OLD_START='function zPut(t){'
OLD_END='function zCheck(){'
for f in sys.argv[1:]:
    s=open(f,encoding='utf-8').read()
    if 'function zSet(b,t)' in s: print('already',f); continue
    i=s.index(OLD_START); j=s.index(OLD_END)
    s=s[:i]+NEW_FUNCS+s[j:]
    def R(a,b):
        global s
        assert s.count(a)==1,(f,a,s.count(a)); s=s.replace(a,b)
    R("Z.lock=false;const full=q.c.join('')+q.end;","Z.lock=false;Z.sel=null;const full=q.c.join('')+q.end;")
    R("function zCheck(){Z.lock=true;","function zCheck(){zSel(null);Z.lock=true;")
    R("还不对哦！红色的字放错了。","还不对哦！红色的字放错了，换一换位置吧。")
    R("const again=el('button','btn','再拼一次');","const again=el('button','btn','改一改');const reset=el('button','btn','全部重来');")
    R("row.appendChild(again);row.appendChild(go);","row.appendChild(again);row.appendChild(reset);row.appendChild(go);")
    R("again.onclick=()=>{Z.boxes.forEach(b=>{b.classList.remove('bad','good','fill');if(b.tile)b.tile.disabled=false;b.tile=null;b.textContent=''});$('#zDone').innerHTML='';Z.lock=false};",
      "again.onclick=()=>{Z.boxes.forEach(b=>b.classList.remove('good'));Z.lock=false;zUpd()};reset.onclick=()=>{Z.boxes.forEach(b=>{if(b.tile)b.tile.disabled=false;zSet(b,null)});Z.lock=false;zUpd()};")
    R("先听一遍句子，再把打乱的字一个一个点上去，拼回这句话。点上面的字可以放回去。一轮 10 句。",
      "先听一遍句子，再把打乱的字一个一个点上去，拼回这句话。放错了不用全拿下来：点一下放错的字（变黄），再点另一个格子，两个字就换位置；再点它一下就放回下面。也可以直接拖。一轮 10 句。")
    css='<style id="zFreeCss">.zbox.sel{border-color:#f5a623!important;background:color-mix(in srgb,#f5a623 22%,var(--card));transform:translateY(-3px)}.zbox,.ztile{touch-action:none;user-select:none;-webkit-user-select:none}.zdrag{opacity:.35}.zghost{position:fixed;left:0;top:0;z-index:9999;pointer-events:none;opacity:.9;box-shadow:0 6px 16px rgba(0,0,0,.25);margin:0}</style>'
    k=s.find('</head>'); s=s[:k]+css+s[k:]
    open(f,'w',encoding='utf-8').write(s); print('ok',f)
