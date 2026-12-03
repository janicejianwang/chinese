<script id="shScore">
/* 影子跟读评分（免费版，试用）：
   Match Text 文字吻合 · Pronunciation 发音 · Tone 声调 —— 用浏览器的中文语音识别结果和课文逐字比；
   Thought Group 意群停顿 —— 分析自己的录音里哪里停了、停多久，和课文的标点比；
   Overall —— 以上四项的平均。满分 5 分。这只是参考分。 */
(function(){
if(typeof shadowLine!=='function'||typeof ASR==='undefined')return;
const PUN=/[，、。！？；：,.!?;:]/;
let last=null;const sum0=ASR.summary;ASR.summary=function(res,heard){last={res,heard};return sum0.apply(this,arguments)};
const orig=shadowLine;
window.shadowLine=async function(i,run){last=null;const ok=await orig(i,run);try{if(ok&&recs[i])await score(i,last)}catch(e){console.warn('score',e)}return ok};
const r1=x=>Math.max(0,Math.min(5,Math.round(x*10)/10));
async function pauses(blob){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;const ac=new AC();
  try{const buf=await ac.decodeAudioData(await blob.arrayBuffer());const d=buf.getChannelData(0),sr=buf.sampleRate,hop=Math.round(sr*.02),E=[];
    for(let k=0;k+hop<=d.length;k+=hop){let s=0;for(let j=k;j<k+hop;j++)s+=d[j]*d[j];E.push(Math.sqrt(s/hop))}
    const so=[...E].sort((a,b)=>a-b),hi=so[Math.floor(so.length*.95)]||0,lo=so[Math.floor(so.length*.2)]||0,th=Math.max(lo*2.5,hi*.12,.004);
    const v=E.map(e=>e>th);let a=v.indexOf(true),b=v.lastIndexOf(true);if(a<0)return{speech:0,list:[]};
    const list=[];let run=0;for(let k=a;k<=b;k++){if(!v[k])run++;else{if(run*.02>=.28)list.push({at:k-run,len:run*.02});run=0}}
    /* 每个停顿发生在说话时间的几分之几（不算停顿本身） */
    const tot=(b-a+1)-list.reduce((s,p)=>s+p.len/.02,0);let gone=0,prev=a;list.forEach(p=>{gone+=p.at-prev;p.frac=gone/tot;prev=p.at+p.len/.02});
    return{speech:(b-a+1)*.02,list}}catch(e){return null}finally{try{ac.close()}catch(e){}}}
function posMap(ct,n){if(ct.length!==n||n<2)return f=>Math.round(f*n);const du=[];for(let q=0;q<n;q++)du.push(q<n-1?Math.min(Math.max(ct[q+1]-ct[q],.08),.45):.3);
  const tot=du.reduce((a,b)=>a+b,0),cum=[0];du.forEach(x=>cum.push(cum[cum.length-1]+x/tot));return f=>{let best=0;cum.forEach((c,k)=>{if(Math.abs(c-f)<Math.abs(cum[best]-f))best=k});return best}}
window.__shTest={pauses,posMap};
async function score(i,ar){const l=LINES[i],d=shEls[i],box=d.querySelector('.prres');if(!box)return;
  const chars=[...l.t],hz=chars.filter(c=>isHan(c)),n=hz.length;
  /* 每个汉字后面有没有标点（句中） */
  const brk=[];let k=0;chars.forEach((c,ix)=>{if(isHan(c)){k++;return}if(PUN.test(c)&&k>0&&k<n&&!brk.includes(k))brk.push(k)});
  let M=null,P=null,T=null;
  if(ar&&ar.res&&ar.res.n){const mk=ar.res.marks,ok=mk.filter(x=>x&&x.st==='ok').length,tn=mk.filter(x=>x&&x.st==='tone').length,miss=mk.filter(x=>!x||x.st==='miss').length;
    M=r1(5*(n-miss)/n);P=r1(5*(ok+tn*.5)/n);T=ok+tn?r1(5*ok/(ok+tn)):0}
  const pa=await pauses(recs[i].blob);let G=null;const fb=[];
  /* 用课本录音里每个字的开始时间，把「说到几分之几」换算成「说到第几个字」；课本录音里停得久的地方也算该停的地方 */
  const ct=(typeof CT_ALL!=='undefined'&&((CT_ALL[CTL]||{})[TEXT]||[])[i])||[];const F=posMap(ct,n);
  if(ct.length===n)for(let q=1;q<n;q++)if(ct[q]-ct[q-1]>.45&&!brk.includes(q))brk.push(q);
  if(pa&&pa.speech>0){G=5;const at=pa.list.map(p=>({...p,pos:F(p.frac)}));
    const bad=at.filter(p=>p.pos>0&&p.pos<n&&!brk.some(b=>Math.abs(b-p.pos)<=1));
    bad.forEach(p=>{G-=.8;fb.push(`「${hz.slice(Math.max(0,p.pos-3),p.pos).join('')}」后面停了 ${p.len.toFixed(1)} 秒，这里是一个意群，不用停，连起来读。`)});
    const miss=brk.filter(b=>!at.some(p=>Math.abs(p.pos-b)<=1));
    if(miss.length&&n>=8){G-=Math.min(1,.4*miss.length);fb.push(`「${hz.slice(Math.max(0,miss[0]-3),miss[0]).join('')}」后面有标点，可以稍微停一下再往下读。`)}
    const ref=(SEG[i][1]-SEG[i][0]),ratio=pa.speech/Math.max(.6,ref);
    if(ratio>1.8){G-=.6;fb.push('读得比原音慢不少，熟了以后试着读得连贯一点。')}else if(ratio<.6){G-=.4;fb.push('读得太快了，跟着原音的速度来。')}
    if(!fb.length)fb.push(brk.length?'停顿的位置很好，在标点处停、意群里连着读。':'整句连着读，很流畅！');
    G=r1(Math.max(1,G))}
  const parts=[M,P,T,G].filter(x=>x!=null),O=parts.length?r1(parts.reduce((a,b)=>a+b,0)/parts.length):null;
  const cell=(name,cn,v)=>`<div class="scc"><div class="scv">${v==null?'—':v.toFixed(1)}</div><div class="scn">${name}<br><small>${cn}</small></div></div>`;
  let card=box.querySelector('.shsc');if(!card){card=document.createElement('div');card.className='shsc';box.appendChild(card)}
  card.innerHTML=`<div class="scgrid">${cell('Overall','总分',O)}${cell('Pronunciation','发音',P)}${cell('Tone','声调',T)}${cell('Match Text','文字吻合',M)}${cell('Thought Group','意群停顿',G)}</div>`+
    `<div class="scfb"><b>Thought Group Feedback：</b>${fb.length?fb.map(esc).join(' '):'（这次没能分析录音的停顿）'}</div>`+
    (M==null?`<div class="status">发音、声调、文字吻合要用 Chrome 或 Safari 的语音识别才能打分。</div>`:'')+`<div class="status" style="font-size:12px">满分 5 分 · 电脑自动评的参考分</div>`}
const st=document.createElement('style');st.textContent='.shsc{margin-top:8px;border:1.5px solid var(--line);border-radius:14px;padding:10px;background:var(--surface)}.scgrid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;text-align:center}.scc{background:var(--surface-2,#F1F5F2);border-radius:10px;padding:6px 2px}.scc:first-child{background:#FFF3D6}.scv{font-size:24px;font-weight:800}.scn{font-size:12px;line-height:1.25;color:var(--muted,#556)}.scfb{margin-top:8px;font-size:15px}@media (max-width:520px){.scgrid{grid-template-columns:repeat(3,minmax(0,1fr))}.scv{font-size:20px}}';document.head.appendChild(st);
})();
</script>
