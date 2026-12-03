/* ================= 春节日历：公历 + 农历，找一找今年的春节是哪一天 ================= */
(function(){
const LUN=__LUNAR__;
const JQ={"n":["小寒","大寒","立春","雨水","惊蛰","春分","清明","谷雨","立夏","小满","芒种","夏至","小暑","大暑","立秋","处暑","白露","秋分","寒露","霜降","立冬","小雪","大雪","冬至"],"d":{"2026":[4,19,34,48,63,78,94,109,124,140,155,171,187,203,218,234,249,265,280,295,310,325,340,355],"2027":[4,19,34,49,64,79,94,109,125,140,156,171,187,203,219,234,250,265,280,295,310,325,340,355],"2028":[5,19,34,49,64,79,94,109,125,140,156,172,187,203,219,234,250,265,281,296,311,326,340,355],"2029":[4,19,33,48,63,78,93,109,124,140,155,171,187,202,218,234,249,265,280,295,310,325,340,354],"2030":[4,19,34,48,63,78,94,109,124,140,155,171,187,203,218,234,249,265,280,295,310,325,340,355],"2031":[4,19,34,49,64,79,94,109,125,140,156,171,187,203,219,234,250,265,280,295,310,325,340,355],"2032":[5,19,34,49,64,79,94,109,125,140,156,172,187,203,219,234,250,265,281,296,311,326,340,355],"2033":[4,19,33,48,63,78,93,109,124,140,155,171,187,202,218,234,249,265,280,295,310,325,340,354],"2034":[4,19,34,48,63,78,94,109,124,140,155,171,187,203,218,234,249,265,280,295,310,325,340,355],"2035":[4,19,34,49,64,79,94,109,124,140,156,171,187,203,218,234,250,265,280,295,310,325,340,355],"2036":[5,19,34,49,64,79,94,109,125,140,156,172,187,203,219,234,250,265,281,296,311,326,340,355],"2037":[4,19,33,48,63,78,93,109,124,140,155,171,187,202,218,234,249,265,280,295,310,325,340,354],"2038":[4,19,34,48,63,78,94,109,124,140,155,171,187,203,218,234,249,265,280,295,310,325,340,355],"2039":[4,19,34,49,64,79,94,109,124,140,156,171,187,203,218,234,250,265,280,295,310,325,340,355],"2040":[5,19,34,49,64,79,94,109,125,140,156,172,187,203,219,234,250,265,281,296,311,326,340,355],"2041":[4,19,33,48,63,78,93,109,124,139,155,171,187,202,218,234,249,264,280,295,310,325,340,354],"2042":[4,19,34,48,63,78,93,109,124,140,155,171,187,203,218,234,249,265,280,295,310,325,340,355],"2043":[4,19,34,49,64,79,94,109,124,140,156,171,187,203,218,234,250,265,280,295,310,325,340,355],"2044":[5,19,34,49,64,79,94,109,125,140,156,172,187,203,219,234,250,265,280,296,311,326,340,355],"2045":[4,19,33,48,63,78,93,108,124,139,155,171,187,202,218,234,249,264,280,295,310,325,340,354]}};
const FEST={'1-15':'元宵节','2-2':'龙抬头','5-5':'端午节','7-7':'七夕节','7-15':'中元节','8-15':'中秋节','9-9':'重阳节','12-8':'腊八节','12-23':'小年'};
/* 每一天的传统节日（春节、除夕先藏起来，答对了才显示） */
function festOf(L){const f={};L.forEach(([m,d],i)=>{if(m>0&&FEST[m+'-'+d])f[i]=FEST[m+'-'+d];if(m===1&&d===1){f[i]='春节';if(i>0)f[i-1]='除夕'}});return f}
const jqOf=Y=>{const d=JQ.d[Y],m={};if(d)d.forEach((x,i)=>m[x]=JQ.n[i]);return m};
const MN=['','正月','二月','三月','四月','五月','六月','七月','八月','九月','十月','冬月','腊月'];
const DN=d=>d===10?'初十':d===20?'二十':d===30?'三十':(['初','十','廿'][Math.floor((d-1)/10)]+'一二三四五六七八九'[(d-1)%10]);
const ZOD=[['鼠','🐭'],['牛','🐮'],['虎','🐯'],['兔','🐰'],['龙','🐲'],['蛇','🐍'],['马','🐴'],['羊','🐑'],['猴','🐵'],['鸡','🐔'],['狗','🐶'],['猪','🐷']];
const WK='日一二三四五六';
/* 一年里每一天的农历：[月(负数=闰月), 日] */
function lunarYear(Y){const t=LUN[Y];if(!t)return null;const n=(new Date(Y,11,31,12)-new Date(Y,0,1,12))/864e5+1,out=[];
  let m=t[0][1],d=t[0][2],k=1;for(let i=0;i<n;i++){if(k<t.length&&t[k][0]===i){m=t[k][1];d=1;k++}out.push([m,d]);d++}return out}
function cnyOf(Y){const t=LUN[Y];if(!t)return null;const e=t.find((x,i)=>i>0&&x[1]===1);return e?new Date(Y,0,1+e[0],12):null}
/* 显示哪一年：今年的春节还没过就显示今年，过了就显示明年 */
function pickYear(){const now=new Date(),Y=now.getFullYear(),c=cnyOf(Y);const today=new Date(Y,now.getMonth(),now.getDate(),12);
  if(c&&today<=c)return Y;return LUN[Y+1]?Y+1:Y}
function fireworks(){const cv=document.createElement('canvas');cv.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9999';document.body.appendChild(cv);
  const W=cv.width=innerWidth,H=cv.height=innerHeight,x=cv.getContext('2d'),P=[],C=['#ff3b30','#ffcc00','#ff9500','#ff2d55','#ffd60a','#ff6b6b','#ffffff'];let t0=performance.now(),last=0;
  const burst=()=>{const cx=W*(.15+Math.random()*.7),cy=H*(.12+Math.random()*.4),c=C[Math.random()*C.length|0];for(let i=0;i<70;i++){const a=Math.random()*Math.PI*2,s=2+Math.random()*5;P.push({x:cx,y:cy,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,c:Math.random()<.3?'#ffd60a':c})}};
  (function f(now){const el_=now-t0;if(el_<2600&&now-last>320){burst();last=now}x.clearRect(0,0,W,H);
    for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=.06;p.vx*=.985;p.vy*=.985;p.l-=.012;if(p.l>0){x.globalAlpha=p.l;x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,2.6,0,7);x.fill()}}
    if(el_<4600)requestAnimationFrame(f);else cv.remove()})(t0);
  try{tone([523,659,784,1047,1319],.12)}catch(e){}}
window.cnyCal=function(A){if(!A)return;const Y=pickYear(),L=lunarYear(Y),c=cnyOf(Y);if(!L||!c){A.innerHTML='';return}
  const z=ZOD[((Y-2020)%12+12)%12],say=t=>{try{speak(t)}catch(e){}};let wrong=0,done=false;
  const cdoy=Math.round((c-new Date(Y,0,1,12))/864e5);const now=new Date(),tdoy=now.getFullYear()===Y?Math.round((new Date(Y,now.getMonth(),now.getDate(),12)-new Date(Y,0,1,12))/864e5):-1;
  const jq=jqOf(Y),fe=festOf(L),HID=new Set(['春节','除夕']);let h=`<h4>🗓️ ${Y}年日历（公历 · 农历 · 节气 · 节日）</h4><div class="cnysay">春节是<b>农历</b>的新年，就是<b>正月初一</b>。日历里大的数字是公历，小字是农历，<b class="ccjqk">绿色</b>的小字是<b>二十四节气</b>，<b class="ccfek">橙色</b>的是<b>传统节日</b>。<br>找一找：<b>${Y}年的春节是哪一天？</b>点一下那一天。 <button class="btn sm" type="button" id="ccSay">🔊</button></div><div class="ccmsg" id="ccMsg" aria-live="polite"></div><div class="ccnav"><button type="button" class="btn" id="ccPrev" aria-label="上一个月">◀</button><div class="ccdots" id="ccDots"></div><button type="button" class="btn" id="ccNext" aria-label="下一个月">▶</button></div><div class="ccgrid" id="ccGrid">`;
  let doy=0;for(let m=0;m<12;m++){const first=new Date(Y,m,1).getDay(),nd=new Date(Y,m+1,0).getDate();
    const lm=[...new Set(L.slice(doy,doy+nd).map(x=>x[0]))].map(v=>v<0?'闰'+MN[-v]:MN[v]);
    const jqm=Object.keys(jq).map(Number).filter(k=>k>=doy&&k<doy+nd),fem=Object.keys(fe).map(Number).filter(k=>k>=doy&&k<doy+nd&&!HID.has(fe[k]));
    h+=`<div class="ccm" data-m="${m}"><div class="ccmh"><b>${m+1}月</b><small>农历 ${lm.join(' · ')}</small></div>${jqm.length?`<div class="ccjqline">节气：${jqm.map(k=>`<b>${jq[k]}</b> ${m+1}月${k-doy+1}日`).join('　')}</div>`:''}${fem.length?`<div class="ccfeline">节日：${fem.map(k=>`<b>${fe[k]}</b> ${m+1}月${k-doy+1}日`).join('　')}</div>`:''}<div class="ccw">${[...WK].map((w,i)=>`<span class="${i%6?'':'we'}">${w}</span>`).join('')}</div><div class="ccd">`+'<span></span>'.repeat(first);
    for(let d=1;d<=nd;d++,doy++){const [lmv,ld]=L[doy];const J=jq[doy],F=fe[doy],lab=F&&!HID.has(F)?F:ld===1?(lmv<0?'闰'+MN[-lmv]:MN[lmv]):J||DN(ld),wd=(first+d-1)%7;
      h+=`<button type="button" class="ccc${wd%6?'':' we'}${F&&!HID.has(F)?' fe':ld===1?' m1':J?' jq':''}"${F&&HID.has(F)?` data-f="${F}"`:''}${doy===tdoy?' today':''}" data-i="${doy}" aria-label="${m+1}月${d}日，农历${(lmv<0?'闰'+MN[-lmv]:MN[lmv])}${DN(ld)}${J?'，'+J:''}${F&&!HID.has(F)?'，'+F:''}"><b>${d}</b><small>${lab}</small></button>`}
    h+='</div></div>'}
  A.innerHTML=h+'</div><div class="ccswipe">👆 左右划动（或点 ◀ ▶）换月份</div><div class="cnyzod"></div>';
  /* 一次只看一个月：左右划动换月份 */
  const G=A.querySelector('#ccGrid'),dots=A.querySelector('#ccDots');let cm=0;
  dots.innerHTML=[...Array(12)].map((_,i)=>`<button type="button" data-m="${i}" aria-label="${i+1}月">${i+1}</button>`).join('');
  const go=(m,smooth=true)=>{cm=Math.max(0,Math.min(11,m));G.scrollTo({left:cm*G.clientWidth,behavior:smooth?'smooth':'auto'});mark()};
  const mark=()=>dots.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===cm));
  let st;G.addEventListener('scroll',()=>{clearTimeout(st);st=setTimeout(()=>{const m=Math.round(G.scrollLeft/Math.max(1,G.clientWidth));if(m!==cm){cm=m;mark()}},80)});
  A.querySelector('#ccPrev').onclick=()=>go(cm-1);A.querySelector('#ccNext').onclick=()=>go(cm+1);dots.querySelectorAll('button').forEach(b=>b.onclick=()=>go(+b.dataset.m));
  G.tabIndex=0;G.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();go(cm-1)}if(e.key==='ArrowRight'){e.preventDefault();go(cm+1)}});
  /* 电脑上用鼠标拖也可以换月份 */
  let dx=null,moved=false;G.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;dx=e.clientX;moved=false});
  addEventListener('pointerup',e=>{if(dx==null)return;const d=e.clientX-dx;dx=null;if(Math.abs(d)>40){moved=true;go(cm+(d<0?1:-1))}});
  G.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);
  addEventListener('resize',()=>go(cm,false));
  requestAnimationFrame(()=>go(tdoy>=0?new Date().getMonth():0,false));try{window.cnyZod(A.querySelector('.cnyzod'))}catch(e){}
  const msg=A.querySelector('#ccMsg'),Q=`${Y}年的春节是哪一天？`;A.querySelector('#ccSay').onclick=()=>say('春节是农历的正月初一。找一找，'+Q);
  A.querySelectorAll('.ccc').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,dt=new Date(Y,0,1+i,12),[lmv,ld]=L[i],ln=(lmv<0?'闰'+MN[-lmv]:MN[lmv])+DN(ld),gd=`${dt.getMonth()+1}月${dt.getDate()}日`;
    if(i===cdoy){A.querySelectorAll('.ccc.no').forEach(x=>x.classList.remove('no'));b.classList.add('yes');
      const t=`答对了！${Y}年的春节是${gd}，星期${WK[dt.getDay()]}，农历正月初一。${Y}年是${z[0]}年。`;
      A.querySelectorAll('.ccc[data-f]').forEach(x=>{x.classList.add('fe');x.querySelector('small').textContent=x.dataset.f});msg.className='ccmsg ok';msg.innerHTML=`🎉 ${t} <span style="font-size:28px">${z[1]}</span>`;say(t);fireworks();if(!done){done=true;try{addStars(wrong?1:2)}catch(e){}}return}
    const jn=jq[i],fn=fe[i]&&!HID.has(fe[i])?fe[i]:(done?fe[i]:null);if(done){msg.className='ccmsg';msg.textContent=`${gd}是农历${ln}。`+(fn?`这天是${fn}。`:'')+(jn?`这天是${jn}，二十四节气之一。`:'');say(msg.textContent);return}
    wrong++;b.classList.add('no');setTimeout(()=>b.classList.remove('no'),900);try{buzz()}catch(e){}
    let t=jn==='立春'?`${gd}是立春，是二十四节气之一，不是春节哦！春节是农历正月初一。`:`${gd}是农历${ln}${fn||jn?'（'+[fn,jn].filter(Boolean).join('、')+'）':''}，不是正月初一。`+(fe[i]==='除夕'?'很接近了！':'');
    if(wrong>=4)t+='提示：春节在一月或者二月，找写着「正月」的那一天。';else if(wrong>=2)t+='提示：春节一般在公历的一月或二月。';else t+='再找找！';
    msg.className='ccmsg no';msg.textContent=t;say(t);
    if(wrong===4)A.querySelector('#ccPrev').closest('.ccnav').nextElementSibling.scrollTo({left:0,behavior:'smooth'}),A.querySelector('#ccDots button').click()})};

/* 查生肖：按那一年春节的日子算（1930–2045） */
const CNYD='2947362544342341304938264535244332214028473626443323423048382745352443322039294736264533224130483727463524433250392847362645342240304937274635234231213928483725443322403049382746352442312140284736254333224130493827453423423121402947';
function cnyDay(Y){if(Y<1930||Y>2045)return null;const v=+CNYD.substr((Y-1930)*2,2);return v<31?[1,v+1]:[2,v-30]}
window.cnyZod=function(A){if(!A)return;const say=t=>{try{speak(t)}catch(e){}};const y0=new Date().getFullYear();
  A.innerHTML=`<h4 style="margin-top:16px">🐲 查一查你的生肖</h4><div class="row" style="flex-wrap:wrap;gap:8px"><label>我出生于 <input id="czY" type="number" min="1930" max="2045" placeholder="2016" style="width:90px;font:inherit;font-size:18px;padding:4px 8px;border-radius:8px;border:2px solid var(--line)"> 年</label>
    <label><select id="czM" style="font:inherit;font-size:17px;padding:4px;border-radius:8px;border:2px solid var(--line)"><option value="">几</option>${[...Array(12)].map((_,i)=>`<option>${i+1}</option>`).join('')}</select> 月</label>
    <label><select id="czD" style="font:inherit;font-size:17px;padding:4px;border-radius:8px;border:2px solid var(--line)"><option value="">几</option>${[...Array(31)].map((_,i)=>`<option>${i+1}</option>`).join('')}</select> 日</label>
    <button class="btn primary" type="button" id="czGo">看看我的生肖</button></div>
    <div class="cnysay" id="czS">十二生肖：${ZOD.map(z=>z[1]+z[0]).join(' ')}<br><small>生肖是按<b>农历</b>算的：春节以前出生的，属前一年的生肖。</small></div>`;
  A.querySelector('#czGo').onclick=()=>{const y=parseInt(A.querySelector('#czY').value),m=+A.querySelector('#czM').value,d=+A.querySelector('#czD').value,S=A.querySelector('#czS');
    if(!y||y<1900||y>y0+20){A.querySelector('#czY').focus();return}
    const c=cnyDay(y);let zy=y,note='';
    if(c&&m&&d){if(m<c[0]||(m===c[0]&&d<c[1])){zy=y-1;note=`${y}年的春节是${c[0]}月${c[1]}日，你在春节以前出生，所以属${ZOD[((zy-2020)%12+12)%12][0]}。`}else note=`${y}年的春节是${c[0]}月${c[1]}日，`+(m===c[0]&&d===c[1]?'你正好在春节那天出生！':'你在春节以后出生。')}
    else if(c&&(!m||m<=2))note=`${y}年的春节是${c[0]}月${c[1]}日。如果你在这天以前出生，生肖是前一个：${ZOD[((y-1-2020)%12+12)%12][0]}。选上月和日，可以算得更准。`;
    const z=ZOD[((zy-2020)%12+12)%12],t=`我的生肖是${z[0]}。我出生于${y}年。`;
    S.innerHTML=`<span style="font-size:48px">${z[1]}</span> <b style="font-size:20px">${t}</b>${note?'<br><small>'+note+'</small>':''}`;say(t)}};
const st=document.createElement('style');st.textContent=`
.ccgrid{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:8px auto 0;max-width:560px;outline:none;user-select:none;-webkit-user-select:none}.ccgrid::-webkit-scrollbar{display:none}.ccgrid>.ccm{flex:0 0 100%;scroll-snap-align:start;box-sizing:border-box}.ccnav{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:10px;max-width:560px;margin-left:auto;margin-right:auto}.ccdots{display:flex;flex-wrap:wrap;gap:4px;justify-content:center}.ccdots button{border:1.5px solid var(--line);background:var(--surface);border-radius:999px;min-width:30px;height:30px;font:inherit;font-size:13px;font-weight:700;cursor:pointer;color:inherit}.ccdots button[aria-pressed=true]{background:#C9302A;border-color:#C9302A;color:#fff}.ccswipe{text-align:center;font-size:13px;opacity:.7;margin-top:6px}
.ccm{border:1.5px solid var(--line);border-radius:14px;padding:8px;background:var(--surface);transition:opacity .3s}.ccm.dim{opacity:.35}
.ccmh{display:flex;justify-content:space-between;align-items:baseline;gap:6px;margin-bottom:4px}.ccmh b{font-size:24px;color:#C9302A}.ccmh small{font-size:12px;opacity:.75}
.ccw,.ccd{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center}.ccw span{font-size:12px;font-weight:700;opacity:.7}.ccw .we{color:#C9302A}
.ccc{border:1px solid transparent;background:none;border-radius:8px;padding:6px 0;line-height:1.1;cursor:pointer;color:inherit;font:inherit;min-width:0}
.ccc b{display:block;font-size:20px}.ccc small{display:block;font-size:12px;opacity:.7;white-space:nowrap;overflow:hidden}.ccc.we b{color:#C9302A}.ccc.m1 small{color:#C9302A;opacity:1;font-weight:700}.ccc.jq small{color:#1b7f3b;opacity:1;font-weight:700}.ccjqk{color:#1b7f3b}.ccc.fe small{color:#d9480f;opacity:1;font-weight:800}.ccfek{color:#d9480f}.ccfeline{font-size:13px;margin:0 0 6px;color:#d9480f}.ccfeline b{font-weight:800}.ccjqline{font-size:13px;margin:0 0 6px;color:#1b7f3b}.ccjqline b{font-weight:800}
.ccc:hover{border-color:var(--line);background:rgba(201,48,42,.06)}.ccc.today{outline:2px solid #2f80ed;outline-offset:-2px}
.ccc.no{background:#f3d2d0;animation:ccsh .35s}.ccc.yes{background:#C9302A;color:#fff}.ccc.yes b,.ccc.yes small{color:#fff;opacity:1}
@keyframes ccsh{25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}
.ccmsg{min-height:1.6em;margin-top:8px;font-size:17px;font-weight:600}.ccmsg:not(:empty){position:sticky;top:6px;z-index:3;background:var(--surface);padding:6px 10px;border-radius:10px;box-shadow:0 2px 10px rgba(0,0,0,.15)}.ccmsg.ok{color:#1b7f3b}.ccmsg.no{color:#C9302A}
@media (max-width:520px){.ccc b{font-size:17px}.ccc small{font-size:11px}.ccdots button{min-width:26px;height:26px;font-size:12px}}`;document.head.appendChild(st);
/* 页面先画好了「春节是什么」那一站，这里补上日历 */
const c0=document.getElementById('cnyCal');if(c0&&!c0.firstChild)window.cnyCal(c0);
})();
