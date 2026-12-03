/* ================= 听力训练：一句一句听，每句回答 1–3 个问题 ================= */
const LT=(()=>{const H=c=>isHan(c);let R=0,D=0,N=0,given=false,run=0;
  const shuf=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
  /* 找到这句话在课文里的位置（第几行、第几个汉字），换算成录音里的开始、结束时间 */
  function where(se){const all=[];LINES.forEach((l,i)=>{let k=0;[...l.t].forEach(c=>{if(H(c))all.push([i,k++])})});
    const hs=LINES.map(l=>[...l.t].filter(H).join('')).join(''),h=[...se].filter(H).join(''),ix=hs.indexOf(h);if(ix<0)return null;
    const a=all[ix],b=all[ix+h.length-1];return{i:a[0],k:a[1],j:b[0],m:b[1]+1}}
  function times(p){const CT=(CT_ALL[CTL]||{})[TEXT]||[],cnt=i=>[...LINES[p.i===i?p.i:i].t].filter(H).length;
    const ca=CT[p.i],cb=CT[p.j];let s,e;
    if(p.k===0)s=SEG[p.i][0];else if(ca&&ca.length===cnt(p.i))s=ca[p.k]-.06;else return null;
    if(p.m>=cnt(p.j))e=SEG[p.j][1];else if(cb&&cb.length===cnt(p.j))e=cb[p.m]-.08;else return null;return[s,e]}
  function play(se,btn){const r=++run;document.querySelectorAll('#ltList .ltplay').forEach(b=>b.textContent='🔊 听这句');btn.textContent='🔊 播放中…';
    const p=where(se),t=p&&times(p);const done=()=>{if(r===run)btn.textContent='🔊 再听一遍'};
    (t?playSeg(t[0],t[1],()=>speak(se,{who:LINES[p.i].w})):speak(se,{who:p?LINES[p.i].w:'A'})).then(done,done)}
  function build(){const box=$('#ltList');if(!box)return;run++;box.innerHTML='';R=0;D=0;given=false;
    const data=(LTD[CTL]||{})[TEXT]||[];N=data.reduce((s,x)=>s+x[1].length,0);
    $('#ltTitle').textContent='听力训练 · '+(TINFO[TEXT].t||'').replace(/^课文[一二]?：?/,'');
    data.forEach(([se,qs],si)=>{const p=where(se);const d=el('div','card ltcard');
      d.innerHTML=`<div class="lthead"><b class="ltno">第 ${si+1} 句</b>${p&&NAMES[LINES[p.i].w]&&new Set(LINES.map(l=>l.w)).size>1?`<span class="tag ${LINES[p.i].w}" style="font-size:13px">${NAMES[LINES[p.i].w]}</span>`:''}<button class="btn primary ltplay">🔊 听这句</button><button class="btn ltshow">👀 看原文</button></div><div class="hz ltsent" hidden>${esc(se)}</div><div class="ltqs"></div>`;
      d.querySelector('.ltplay').onclick=e=>play(se,e.currentTarget);
      const sb=d.querySelector('.ltshow'),tx=d.querySelector('.ltsent');sb.onclick=()=>{tx.hidden=!tx.hidden;sb.textContent=tx.hidden?'👀 看原文':'🙈 收起原文'};
      const qb=d.querySelector('.ltqs');let left=qs.length;
      qs.forEach(([q,o],qi)=>{const w=el('div','lq');w.innerHTML=`<div class="qt"><b>${qi+1}</b><button class="play-mini" aria-label="听这个问题"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></button><span class="hz">${esc(q)}</span></div><div class="lopts"></div>`;
        w.querySelector('.play-mini').onclick=()=>{run++;speak(q)};
        shuf(o.map((t,k)=>[t,k])).forEach(([t,k])=>{const b=el('button','lopt hz',t);b.dataset.k=k;b.onclick=()=>{if(w.dataset.done)return;w.dataset.done=1;D++;
          if(k===0){b.classList.add('ok');ding();R++}else{b.classList.add('no');w.querySelector('.lopt[data-k="0"]').classList.add('ok');buzz()}
          if(--left===0){tx.hidden=false;sb.textContent='🙈 收起原文'}upd()};w.querySelector('.lopts').appendChild(b)});qb.appendChild(w)});
      box.appendChild(d)});upd()}
  function upd(){const sc=$('#ltScore'),sub=$('#ltSub');if(!sc)return;sc.textContent=`得分：${R} / ${N}`+(N&&D===N?(R===N?'　全对！':'　做完了'):`　（还有 ${N-D} 题）`);
    if(N&&D===N&&!sub.firstChild){if(!given){given=true;addStars(rateStars(R,N))}sub.appendChild(submitBtn('听力训练-课文'+(TEXT===1?'一':'二')+'（满分'+N+'）',String(R)))}
    if(D<N)sub.innerHTML=''}
  return{build,stop(){run++}}})();
$('#ltRedo').onclick=()=>LT.build();
try{LT.build()}catch(e){console.warn('LT',e)}
