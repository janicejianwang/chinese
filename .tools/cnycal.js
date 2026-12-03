/* ================= 春节日历：公历 + 农历，找一找今年的春节是哪一天 ================= */
(function(){
const LUN=__LUNAR__;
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
  let h=`<h4>🗓️ ${Y}年日历（公历 + 农历）</h4><div class="cnysay">春节是<b>农历</b>的新年，就是<b>正月初一</b>。日历里大的数字是公历，小字是农历。<br>找一找：<b>${Y}年的春节是哪一天？</b>点一下那一天。 <button class="btn sm" type="button" id="ccSay">🔊</button></div><div class="ccmsg" id="ccMsg" aria-live="polite"></div><div class="ccgrid">`;
  let doy=0;for(let m=0;m<12;m++){const first=new Date(Y,m,1).getDay(),nd=new Date(Y,m+1,0).getDate();
    const lm=[...new Set(L.slice(doy,doy+nd).map(x=>x[0]))].map(v=>v<0?'闰'+MN[-v]:MN[v]);
    h+=`<div class="ccm" data-m="${m}"><div class="ccmh"><b>${m+1}月</b><small>农历 ${lm.join(' · ')}</small></div><div class="ccw">${[...WK].map((w,i)=>`<span class="${i%6?'':'we'}">${w}</span>`).join('')}</div><div class="ccd">`+'<span></span>'.repeat(first);
    for(let d=1;d<=nd;d++,doy++){const [lmv,ld]=L[doy];const lab=ld===1?(lmv<0?'闰'+MN[-lmv]:MN[lmv]):DN(ld),wd=(first+d-1)%7;
      h+=`<button type="button" class="ccc${wd%6?'':' we'}${ld===1?' m1':''}${doy===tdoy?' today':''}" data-i="${doy}" aria-label="${m+1}月${d}日，农历${(lmv<0?'闰'+MN[-lmv]:MN[lmv])}${DN(ld)}"><b>${d}</b><small>${lab}</small></button>`}
    h+='</div></div>'}
  A.innerHTML=h+'</div>';
  const msg=A.querySelector('#ccMsg'),Q=`${Y}年的春节是哪一天？`;A.querySelector('#ccSay').onclick=()=>say('春节是农历的正月初一。找一找，'+Q);
  A.querySelectorAll('.ccc').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,dt=new Date(Y,0,1+i,12),[lmv,ld]=L[i],ln=(lmv<0?'闰'+MN[-lmv]:MN[lmv])+DN(ld),gd=`${dt.getMonth()+1}月${dt.getDate()}日`;
    if(i===cdoy){A.querySelectorAll('.ccc.no').forEach(x=>x.classList.remove('no'));b.classList.add('yes');
      const t=`答对了！${Y}年的春节是${gd}，星期${WK[dt.getDay()]}，农历正月初一。${Y}年是${z[0]}年。`;
      msg.className='ccmsg ok';msg.innerHTML=`🎉 ${t} <span style="font-size:28px">${z[1]}</span>`;say(t);fireworks();if(!done){done=true;try{addStars(wrong?1:2)}catch(e){}}return}
    if(done){msg.className='ccmsg';msg.textContent=`${gd}是农历${ln}。`;say(msg.textContent);return}
    wrong++;b.classList.add('no');setTimeout(()=>b.classList.remove('no'),900);try{buzz()}catch(e){}
    let t=`${gd}是农历${ln}，不是正月初一。`;
    if(wrong>=4)t+='提示：春节在一月或者二月，找写着「正月」的那一天。';else if(wrong>=2)t+='提示：春节一般在公历的一月或二月。';else t+='再找找！';
    msg.className='ccmsg no';msg.textContent=t;say(t);
    if(wrong>=4)A.querySelectorAll('.ccm').forEach(x=>x.classList.toggle('dim',+x.dataset.m>1))})};
const st=document.createElement('style');st.textContent=`
.ccgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;margin-top:10px}
.ccm{border:1.5px solid var(--line);border-radius:14px;padding:8px;background:var(--surface);transition:opacity .3s}.ccm.dim{opacity:.35}
.ccmh{display:flex;justify-content:space-between;align-items:baseline;gap:6px;margin-bottom:4px}.ccmh b{font-size:18px;color:#C9302A}.ccmh small{font-size:12px;opacity:.75}
.ccw,.ccd{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center}.ccw span{font-size:12px;font-weight:700;opacity:.7}.ccw .we{color:#C9302A}
.ccc{border:1px solid transparent;background:none;border-radius:8px;padding:2px 0;line-height:1.1;cursor:pointer;color:inherit;font:inherit;min-width:0}
.ccc b{display:block;font-size:15px}.ccc small{display:block;font-size:10px;opacity:.7;white-space:nowrap;overflow:hidden}.ccc.we b{color:#C9302A}.ccc.m1 small{color:#C9302A;opacity:1;font-weight:700}
.ccc:hover{border-color:var(--line);background:rgba(201,48,42,.06)}.ccc.today{outline:2px solid #2f80ed;outline-offset:-2px}
.ccc.no{background:#f3d2d0;animation:ccsh .35s}.ccc.yes{background:#C9302A;color:#fff}.ccc.yes b,.ccc.yes small{color:#fff;opacity:1}
@keyframes ccsh{25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}
.ccmsg{min-height:1.6em;margin-top:8px;font-size:17px;font-weight:600}.ccmsg:not(:empty){position:sticky;top:6px;z-index:3;background:var(--surface);padding:6px 10px;border-radius:10px;box-shadow:0 2px 10px rgba(0,0,0,.15)}.ccmsg.ok{color:#1b7f3b}.ccmsg.no{color:#C9302A}
@media (max-width:520px){.ccgrid{grid-template-columns:1fr}.ccc b{font-size:16px}.ccc small{font-size:11px}}`;document.head.appendChild(st);
/* 页面先画好了「春节是什么」那一站，这里补上日历 */
const c0=document.getElementById('cnyCal');if(c0&&!c0.firstChild)window.cnyCal(c0);
})();
