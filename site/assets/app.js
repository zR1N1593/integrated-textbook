/* 統合教科書ビューア本体：data/ の項目を読み、目次・本文・依存マップを描く */
const SN=Object.fromEntries(SUB.map(s=>[s.id,s]));
NODES.forEach(x=>{x.deps=x.deps||[];x.kids=[];x.same=x.same||[]});
const N=Object.fromEntries(NODES.map(x=>[x.id,x]));
NODES.forEach(x=>x.deps.forEach(d=>N[d].kids.push(x.id)));
NODES.forEach(x=>x.same.forEach(d=>{if(N[d]&&!N[d].same.includes(x.id))N[d].same.push(x.id)}));
const M={'\\cv':'\\htmlClass{cv}{#1}','\\ck':'\\htmlClass{ck}{#1}','\\cf':'\\htmlClass{cf}{#1}','\\ce':'\\htmlClass{ce}{#1}','\\kt':'\\left|#1\\right\\rangle','\\br':'\\left\\langle #1\\right|','\\ip':'\\langle #1|#2\\rangle'};
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let known=new Set();
try{known=new Set(JSON.parse(localStorage.getItem('tb-known')||'[]'))}catch(e){}
const save=()=>{try{localStorage.setItem('tb-known',JSON.stringify([...known]))}catch(e){}};
let cur=null;

const tex=(s,d)=>window.katex?katex.renderToString(s,{displayMode:d,throwOnError:false,trust:c=>c.command==='\\htmlClass',strict:'ignore',macros:{...M}}):'<code>'+esc(s)+'</code>';
const chip=(id,l)=>{const x=N[id];if(!x)return esc(id);const other=cur&&x.s!==cur;return `<a href="#${id}">${esc(l||x.sh||x.t)}</a>${other?`<span class="note">（${SN[x.s].n}）</span>`:''}`};
// 数式を先に退避してから太字・リンクを変換する（**…** の中に数式があっても太字にするため）
const inline=s=>{const math=[];
  const text=esc(s.replace(/\$([^$]+)\$/g,(m,t)=>`\u0000${math.push(tex(t,false))-1}\u0000`));
  return text.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\[\[([\w-]+)(?:\|(.+?))?\]\]/g,(m,id,l)=>chip(id,l)).replace(/\u0000(\d+)\u0000/g,(m,i)=>math[i])};
const splitQ=t=>{const out=[];let d=0,st=0;for(let i=0;i<t.length;i++){const c=t[i];if(c==='{')d++;else if(c==='}')d--;else if(d===0&&t.startsWith('\\qquad',i)&&!/[a-zA-Z]/.test(t[i+6]||'')){out.push(t.slice(st,i));st=i+6;i+=5}}out.push(t.slice(st));const r=out.map(x=>x.trim().replace(/^,|,$/g,'').trim()).filter(Boolean);return r.some(x=>/\\(begin|end)\b|&/.test(x))?[t]:r};
function figHTML(k){const f=FIG[k]&&FIG[k]();if(!f)return '';return `<figure class="fig">${f.svg}<figcaption>${f.cap}<span class="fsrc">出典：${esc(f.src)}</span></figcaption></figure>`}

const rich=s=>s.trim().split(/\n\s*\n/).map(p=>{p=p.trim();if(p.startsWith('::fig '))return figHTML(p.slice(6).trim());if(p.startsWith('::cite '))return `<p class="cite">${inline(p.slice(7))}</p>`;if(p.startsWith('$$')&&p.endsWith('$$')){const ps=splitQ(p.slice(2,-2));return `<div class="eq${ps.length>1?' multi':''}">${ps.map(q=>`<div>${tex(q,true)}</div>`).join('')}</div>`}const ls=p.split('\n'),li=ls.findIndex(l=>l.startsWith('- '));if(li>=0&&ls.slice(li).every(l=>l.startsWith('- ')))return (li?`<p>${inline(ls.slice(0,li).join('\n'))}</p>`:'')+`<ul>${ls.slice(li).map(l=>`<li>${inline(l.slice(2))}</li>`).join('')}</ul>`;return `<p>${inline(p)}</p>`}).join('');

const anc=id=>{const out=new Set(),st=[...N[id].deps];while(st.length){const d=st.pop();if(!out.has(d)){out.add(d);st.push(...N[d].deps)}}return out};
const levels=ids=>{const S=new Set(ids),L={};const lv=i=>L[i]??(L[i]=Math.max(-1,...N[i].deps.filter(d=>S.has(d)).map(lv))+1);ids.forEach(lv);return L};
const topo=ids=>{const L=levels(ids);return [...ids].sort((a,b)=>L[a]-L[b]||SO[N[a].s]-SO[N[b].s])};
const order=NODES.map(x=>x.id);
/* ---------- display options (F+) ---------- */
const OPTS=[['brief','要点だけ'],['nav','目次を隠す'],['example','例題を1つ'],['margin','余白に出典・録音'],['memo','自分のメモ'],['label','記号の意味ラベル'],['know','理解済み・未習の印'],['preview','リンクのプレビュー'],['progress','進み具合'],['subj','科目の色（点だけ）']];
let opt={progress:true,know:true,label:true,subj:true,preview:true};
try{opt={...opt,...JSON.parse(localStorage.getItem('tb-opt')||'{}')}}catch(e){}
const applyOpt=()=>{OPTS.forEach(([k])=>document.body.classList.toggle('f-'+k,!!opt[k]));document.body.classList.toggle('nonav',!!opt.nav)};
function sets(){
  $('#sets').innerHTML=`<b>表示を足す</b>`+OPTS.map(([k,l])=>`<label><input type="checkbox" data-o="${k}"${opt[k]?' checked':''}>${l}</label>`).join('');
  $('#sets').querySelectorAll('input').forEach(i=>i.onchange=()=>{opt[i.dataset.o]=i.checked;try{localStorage.setItem('tb-opt',JSON.stringify(opt))}catch(e){}applyOpt()});
}
const SC={cv:'変数・状態',ck:'定数・固有値',cf:'演算子・関数',ce:'この項目で定義されるもの'};

/* ---------- nav ---------- */
let here={s:null,c:null,id:null};
function side(){
  const q=($('#q').value||'').trim().toLowerCase();
  $('#tree').innerHTML=SUB.map(s=>`<a class="sj" href="#ch-${s.id}-1"><span class="dot" style="background:var(--${s.id})"></span>${s.n}</a>`+
    s.ch.map((c,i)=>{const items=NODES.filter(x=>x.s===s.id&&x.c===i+1&&(!q||(x.t+x.g+x.k+(x.sh||'')).toLowerCase().includes(q)));
      const open=q?items.length:(here.s===s.id&&here.c===i+1);if(q&&!items.length)return '';
      return `<a class="ch${here.s===s.id&&here.c===i+1?' cur':''}" href="#ch-${s.id}-${i+1}">${esc(c)}</a>`+(open?items.map(x=>`<a class="it${here.id===x.id?' on':''}" href="#${x.id}">${esc(x.sh||x.t)}${known.has(x.id)?'<span class="ok"> ✓</span>':''}</a>`).join(''):'')}).join('')).join('')+`<a class="sj feat${$('#main').dataset.v==='feat'?' cur':''}" href="#feature-se"><span class="dot" style="background:var(--sc)"></span>特集：方程式の解き方</a>`;
  const p=$('#prog');
  if(here.s&&here.c){const its=NODES.filter(x=>x.s===here.s&&x.c===here.c),i=here.id?its.findIndex(x=>x.id===here.id)+1:0,k=its.filter(x=>known.has(x.id)).length;
    const name=SN[here.s].ch[here.c-1];
    p.innerHTML=`<div><span>${esc(name)}</span><span>${i?`${i} / ${its.length}`:`${its.length} 項目`}</span></div><div class="b"><i style="width:${100*(i||0)/its.length}%"></i></div>${opt.know?`<div style="margin-top:4px">理解済み ${k} / ${its.length}</div>`:''}`;
  }else{p.innerHTML=`<div><span>全体</span><span>${NODES.length} 項目</span></div><div class="b"><i style="width:${100*known.size/NODES.length}%"></i></div>`}
  document.querySelector('#tree .on')?.scrollIntoView({block:'nearest'});
}

/* ---------- graph (monochrome) ---------- */
let redraw=null;
const ro=new ResizeObserver(()=>redraw&&redraw());
const fit=(s,w)=>{const n=Math.max(3,Math.floor((w-10)/12));return s.length>n?s.slice(0,n-1)+'…':s};
function graph(svg,ids,focus){
  const S=new Set(ids),L=levels(ids),rows=[],X={};
  ids.forEach(i=>(rows[L[i]]??=[]).push(i));
  rows.forEach(r=>{const bc=i=>{const p=N[i].deps.filter(d=>S.has(d));return p.length?p.reduce((a,d)=>a+X[d],0)/p.length:(SO[N[i].s]+.5)/3};
    r.sort((a,b)=>bc(a)-bc(b)||SO[N[a].s]-SO[N[b].s]);r.forEach((i,j)=>X[i]=(j+.5)/r.length)});
  const draw=()=>{
    const m=Math.max(...rows.map(r=>r.length));svg.style.minWidth=Math.max(600,m*100)+'px';
    const W=svg.clientWidth||600,bw=Math.min(150,W/m-10),bh=40,rh=80,H=rows.length*rh;
    svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('height',H);
    const P=i=>[X[i]*W,L[i]*rh+12];let e='',n='';
    ids.forEach(i=>N[i].deps.filter(d=>S.has(d)).forEach(d=>{const[x1,y]=P(d),[x2,y2]=P(i),y1=y+bh,ym=(y1+y2)/2,span=L[i]-L[d];
      const sd=span>1&&Math.abs(x1-x2)<bw/2?(bw/2+10+span*6)*((d.length+i.length)%2?1:-1):0;
      const dp=sd?`M${x1},${y1} C${x1+sd},${y1+rh*.6} ${x2+sd},${y2-rh*.6} ${x2},${y2}`:`M${x1},${y1} C${x1},${ym} ${x2},${ym} ${x2},${y2}`;
      e+=`<path class="e${N[d].s!==N[i].s?' cr':''}" d="${dp}"/>`}));
    const seen=new Set();ids.forEach(i=>N[i].same.filter(d=>S.has(d)).forEach(d=>{const k=[i,d].sort().join('|');if(seen.has(k))return;seen.add(k);const[x1,y1]=P(i),[x2,y2]=P(d);const a1=y1+bh/2,a2=y2+bh/2;const up=Math.min(a1,a2)-30-Math.abs(x1-x2)*.08;e+=`<path class="e cr same" d="M${x1},${a1} C${x1},${up} ${x2},${up} ${x2},${a2}"/>`}));
    ids.forEach(i=>{const[x,y]=P(i),x0=x-bw/2;
      n+=`<g class="n${i===focus?' f':''}${N[i].k==='公理'?' ax':''}" data-id="${i}" tabindex="0" role="link" aria-label="${esc(N[i].t)}"><rect x="${x0}" y="${y}" width="${bw}" height="${bh}" rx="6"/><text class="tk" x="${x}" y="${y+15}">${N[i].k}・${SN[N[i].s].n}</text><text x="${x}" y="${y+31}">${esc(fit(N[i].sh||N[i].t,bw))}</text></g>`});
    svg.innerHTML=e+n;
  };
  ro.disconnect();redraw=draw;draw();ro.observe(svg);
}

/* ---------- symbol tooltips ---------- */
const plain=t=>{const d=document.createElement('div');d.innerHTML=tex(t,false);return (d.querySelector('.katex-html')||d).textContent.replace(/[\s\u200b]+/g,'')};
function symTips(x){
  const ents=x.sym.map(([c,t,l])=>({c,l,p:t.split(/,(?![^{]*})/).map(plain).filter(Boolean),all:plain(t)}));
  document.getElementById(x.id).querySelectorAll('.cv,.ck,.cf,.ce').forEach(el=>{
    if(el.parentElement.closest('.cv,.ck,.cf,.ce'))return;
    const c=['cv','ck','cf','ce'].find(k=>el.classList.contains(k)),t=el.textContent.replace(/[\s\u200b]+/g,'');
    const same=ents.filter(e=>e.c===c);
    let hit=same.find(e=>e.p.includes(t))||same.find(e=>e.p.some(p=>p&&(t.includes(p)||p.includes(t))))||ents.find(e=>e.p.includes(t))||(same.length===1?same[0]:null);
    el.dataset.tip=hit?`${t}：${hit.l}`:`${t}：${SC[c]}`;el.tabIndex=0;
  });
}
const tipEl=()=>$('#tip');
function showTip(el){const r=el.getBoundingClientRect(),t=tipEl();t.textContent=el.dataset.tip;t.style.display='block';
  const w=t.offsetWidth;t.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';t.style.top=(r.bottom+6+t.offsetHeight>innerHeight?r.top-6-t.offsetHeight:r.bottom+6)+'px';
  el.classList.add('hot')}
function hideTip(){tipEl().style.display='none';document.querySelectorAll('.hot').forEach(e=>e.classList.remove('hot'))}

/* ---------- link preview ---------- */
function showPv(a){const x=N[a.getAttribute('href').slice(1)];if(!x)return;const p=$('#pv');
  p.innerHTML=`<small>${x.k}・${SN[x.s].n}</small><b>${esc(x.t)}</b><p>${inline(x.g)}</p>`;p.style.display='block';
  const r=a.getBoundingClientRect();p.style.left=Math.max(8,Math.min(innerWidth-296,r.left))+'px';p.style.top=(r.bottom+8+p.offsetHeight>innerHeight?r.top-8-p.offsetHeight:r.bottom+8)+'px'}

/* ---------- views ---------- */
const lk=id=>{const x=N[id];return x?`<a href="#${id}">${esc(x.sh||x.t)}</a>${cur&&x.s!==cur?`<span class="note">（${SN[x.s].n}）</span>`:''}`:esc(id)};
// 折りたたみ（proof）の呼び名：演習は解答、定理は証明、それ以外は途中式
const pwOf=k=>k==='演習'?'解答':k==='定理'?'証明':'途中式';
const exOf=x=>{if(x.k==='例'||x.k==='実験')return null;const seen=new Set([x.id]);let fr=[...x.kids,...x.same];
  for(let d=0;d<3&&fr.length;d++){const h=fr.find(i=>N[i].k==='例');if(h)return N[h];fr.forEach(i=>seen.add(i));fr=fr.flatMap(i=>N[i].kids).filter(i=>!seen.has(i))}return null};
function item(x){
  const id=x.id,ex=exOf(x);let memo='';try{memo=localStorage.getItem('tb-memo-'+id)||''}catch(e){}
  const dep=x.deps.map(d=>lk(d)+(known.has(d)?'':'<span class="todo">（未習）</span>')).join('、');
  return `<article class="item" id="${id}" data-id="${id}">
  <span class="kind">${x.k}</span>
  <h3>${esc(x.t)}</h3>
  <p class="gist">${inline(x.g)}</p>
  <div class="lbls">${x.sym.map(([c,t,l])=>`<span>${tex(`\\htmlClass{${c}}{${t}}`,false)}　${esc(l)}</span>`).join('')}</div>
  <section class="body">${rich(x.body)}</section>
  ${ex?`<a class="ex" href="#${ex.id}"><small>例</small><b>${esc(ex.t)}</b><br>${inline(ex.g)}</a>`:''}
  <p class="meta">${x.deps.length?`前提：${dep}`:'前提：なし'}${x.kids.length?`　／　使われる先：${x.kids.map(lk).join('、')}`:''}${x.same.length?`<br>同じ内容：${x.same.map(lk).join('、')}`:''}</p>
  <p class="acts">${x.proof?`<button data-t="proof" aria-expanded="false">＋ ${pwOf(x.k)}</button>`:''}<button data-t="srcs" aria-expanded="false">＋ 出典</button><button class="know" data-k="${id}">${known.has(id)?'✓ 理解済み':'理解したら押す'}</button></p>
  ${x.proof?`<ol class="proof" hidden>${x.proof.map(p=>`<li>${inline(p)}</li>`).join('')}</ol>`:''}
  <ul class="srcs" hidden>${x.src.map(([t,l])=>`<li><span>${t}</span>${esc(l)}</li>`).join('')}</ul>
  <label class="memo">自分のメモ<textarea data-m="${id}" placeholder="気づいたこと・質問を書く">${esc(memo)}</textarea></label>
  </article>`;
}
function railFor(x){
  const r=$('#rail');if(!r)return;const open=$('#map')?.classList.contains('open');
  const a=d=>`<a href="#${d}"${N[d].s!==x.s?' class="d"':''}>${esc(N[d].sh||N[d].t)}</a>`;
  r.innerHTML=`<div class="mgn"><b>この項目の出典</b>${x.src.map(([t,l])=>`${t} ${esc(l)}<br>`).join('')}${x.src.some(([t])=>t==='録音')?'':'<span class="note">録音：未登録</span>'}</div>
  <div id="map"${open?' class="open"':''}><div class="row">${x.deps.map(a).join('')||'<span class="cap">前提なし</span>'}</div><span class="ar">↓</span><span class="me">${esc(x.sh||x.t)}</span>${x.kids.length?`<span class="ar">↓</span><div class="row">${x.kids.map(a).join('')}</div>`:''}${x.same.length?`<span class="cap" style="margin-top:8px">同じ内容</span><div class="row">${x.same.map(d=>`<a class="d" href="#${d}">${esc(N[d].sh||N[d].t)}</a>`).join('')}</div>`:''}</div>
  <button id="mapbtn" aria-expanded="${!!open}">${open?'つながり ▴ 閉じる':'つながり ▾'}</button>`;
  $('#mapbtn').onclick=()=>{const m=$('#map'),o=m.classList.toggle('open');$('#mapbtn').textContent=o?'つながり ▴ 閉じる':'つながり ▾';$('#mapbtn').setAttribute('aria-expanded',o)};
}
let shown=null,spy=null;
function setActive(id){if(here.id===id)return;const x=N[id];here={s:x.s,c:x.c,id};railFor(x);side();
  const h='#'+id;if(location.hash!==h)history.replaceState(null,'',h)}
function readView(sid,target){
  const s=SN[sid];cur=sid;
  if(shown!==sid){
    shown=sid;
    $('#main').innerHTML=`<div id="col">
    <span class="kind">${s.n}　通して読む</span><h1>${s.n}</h1>
    <p class="gist">${NODES.filter(x=>x.s===sid).length} 項目を章の順に1本の本文にしています。下へスクロールするだけで最後まで読めます。</p>
    ${s.ch.map((c,i)=>{const its=NODES.filter(x=>x.s===sid&&x.c===i+1);return `<section class="chap" id="ch-${sid}-${i+1}"><h2 class="cht"><small>第${i+1}章</small>${esc(c)}</h2>${its.map(item).join('')}</section>`}).join('')}
    ${SUB.filter(o=>o.id!==sid).map(o=>`<p class="pn"><a class="nx" href="#ch-${o.id}-1">${o.n}を通して読む →</a></p>`).join('')}
    </div><aside id="rail"></aside>`;
    NODES.filter(x=>x.s===sid).forEach(symTips);
    spy?.disconnect();
    const vis=new Map();
    spy=new IntersectionObserver(es=>{es.forEach(e=>vis.set(e.target.dataset.id,e.isIntersecting?e.boundingClientRect.top:null));
      const best=[...document.querySelectorAll('.item')].find(el=>{const r=el.getBoundingClientRect();return r.bottom>innerHeight*.3});if(best)setActive(best.dataset.id)},{rootMargin:'-20% 0px -60% 0px'});
    document.querySelectorAll('.item').forEach(el=>spy.observe(el));
  }
  const first=NODES.find(x=>x.s===sid);
  const tid=N[target]?target:(document.getElementById(target)?.querySelector('.item')?.dataset.id||first.id);
  here={};setActive(tid);
  const el=document.getElementById(target)||document.getElementById(tid);
  const top=()=>{const y=target&&el&&target!==first.id&&target!==`ch-${sid}-1`?el.getBoundingClientRect().top+scrollY-(el.classList.contains('chap')?-40:8):0;scrollTo(0,y)};top();setTimeout(top,120);
}
const repoTree=`site/                               ← このフォルダがそのまま公開される
├─ index.html                       ← 入口（読み込む順番だけを書く）
├─ assets/
│  ├─ style.css                     ← 見た目
│  ├─ app.js                        ← 目次・本文・依存マップの表示
│  └─ figures.js                    ← 図（SVG）
└─ data/                            ← 科目フォルダ
   ├─ subjects.js                   ← 科目と章の一覧
   ├─ quantum/ch01.js … ch08.js     ← 量子論（1章 = 1ファイル）
   ├─ structural-chemistry/ch01.js … ch15.js
   └─ vibrations-waves/ch01.js … ch07.js`;
function homeView(){
  cur=null;here={s:null,c:null,id:null};$('#main').dataset.v='home';
  const links=NODES.filter(x=>x.s==='sc'&&x.same.some(d=>N[d].s==='qm')).length;
  $('#main').innerHTML=`<div id="col" class="wide">
  <span class="kind">全体</span><h1>科目どうしのつながり</h1>
  <p class="lead">${SUB.map(s=>`${s.n} ${NODES.filter(x=>x.s===s.id).length} 項目`).join('、')}。構造化学の ${links} 項目は、量子論の一般論と同じ内容を別の角度から扱っています。振動・波動論の ${NODES.filter(x=>x.s==='vw'&&x.same.length).length} 項目は、構造化学・量子論の項目とつながっています。上が前提、下へ行くほど応用です。四角を押すとその項目へ移ります。</p>
  <div class="seg" role="group" aria-label="表示する科目"><button data-f="all" class="on">全体</button>${SUB.map(s=>`<button data-f="${s.id}">${s.n}</button>`).join('')}</div>
  <p class="note" style="margin:0 0 6px">破線：科目をまたぐつながり　太い枠：公理</p>
  <div class="scroll"><svg class="g" id="g"></svg></div>
  <h2>数式の色</h2>
  <div class="keys"><span><b class="cv">ψ</b>変数・状態</span><span><b class="ck">ℏ</b>定数・固有値</span><span><b class="cf">H</b>演算子・関数</span><span><b class="ce">Π</b>その項目で定義されるもの</span></div>
  <p class="note">数式の記号にマウスを乗せると、その記号の意味が出ます。</p>
  <h2>リポジトリの構成</h2>
  <p style="font-size:15px;color:var(--sub)">科目ごとにフォルダを分け、1章を1ファイルにしています。各項目には依存先 <code>deps</code>・同じ内容 <code>same</code>・出典 <code>src</code> を書き、相互リンクと依存マップはそこから自動で作られます。<code>main</code> に push すると GitHub Actions が <code>site/</code> を公開します。</p>
  <pre id="tree2"></pre></div>`;
  $('#tree2').textContent=repoTree;
  graph($('#g'),order,null);
  $('.lead').insertAdjacentHTML('afterend','<p style="margin:-12px 0 20px"><a href="#feature-se">特集：構造化学のシュレーディンガー方程式と解き方の型 →</a></p>');
  document.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.seg button').forEach(c=>c.classList.toggle('on',c===b));const f=b.dataset.f;graph($('#g'),f==='all'?order:order.filter(o=>N[o].s===f),null)});
}
/* ---------- 特集：構造化学のシュレーディンガー方程式と解き方の類型 ---------- */
const FEAT={
 lead:R`構造化学の講義に出てくるシュレーディンガー方程式を1か所に集め、「どうやって解いたか」で6つの型に分けた。各カードの本文リンクから、導出の詳しい項目へ移れる。型の記号（A〜F）はこのページで付けたもので、資料にはない。`,
 types:[
  ['A','定数係数の2階微分方程式＋固定端の境界条件',R`ポテンシャルが一定の区間では $\psi''=-k^2\psi$ の形になり、一般解は $A\sin kx+B\cos kx$（または $e^{\pm ikx}$）。両端で $\psi=0$ を課すと $k$ がとびとびに決まり、エネルギーが量子化される。原型は古典的な弦（[[sc-sepvar]]、[[sc-string]]）。`,['sc-sepvar','sc-string','sc-box1d']],
  ['B','周期的境界条件',R`回転では1周して同じ点に戻るので $\psi(\phi+2\pi)=\psi(\phi)$。一般解 $e^{\pm i\alpha\phi}$ にこれを課すと $\alpha$ が整数 $m$ になる。壁がなくても量子化が起こる例。`,['sc-rot2d','sc-lz']],
  ['C','変数分離（独立な部分の和に分ける）',R`ハミルトニアンが独立な部分の和 $\hat H=\hat H_1+\hat H_2$ なら、波動関数は積、エネルギーは和になる（[[sc-separable]]）。直交座標（3次元の箱）、極座標（動径と角度）、重心運動と相対運動（2体問題 → 換算質量）の分離がこの型。分けた後の1変数方程式を A・B・D の型で解く。`,['sc-separable','sc-reduced','sc-box3d','sc-polar','sc-h-ham','sc-dof']],
  ['D','漸近形を括り出して級数解 → 打ち切り条件で量子化',R`係数が変数を含む方程式では、まず遠方でのふるまい（例：$e^{-\beta x^2/2}$）を括り出し、残りをべき級数 $\sum a_j\xi^j$ で表す。漸化式が得られるが、無限級数のままだと発散して規格化できない。級数が有限で切れる条件から量子数が生まれ、残る多項式が特殊関数（エルミート、ルジャンドル、ラゲール）になる。`,['sc-ho','sc-rot3d','sc-h-radial']],
  ['E','既に解いた方程式への帰着',R`形が同じなら答えも同じ。水素類似原子は $e^2\to Ze^2$、水素原子の角度部分は3次元剛体回転子、分子の振動はポテンシャル曲線の底を放物線とみた調和振動子、分子の回転は剛体回転子に帰着する。`,['sc-hlike','sc-h-ham','sc-vib','sc-rot-spec']],
  ['F','厳密には解けない → 近似で解く',R`電子どうしの反発 $e^2/4\pi\varepsilon_0r_{12}$ があると変数分離できない。そこで (1) 核を止めて電子だけを考える（ボルン–オッペンハイマー近似）、(2) 電子1個ずつに分け、反発は有効核電荷に押し込める（独立粒子近似）、(3) 分子軌道を原子軌道の線形結合で近似し（LCAO）、変分原理でエネルギーを最小にする係数を選ぶ（永年方程式）。`,['sc-many-ham','sc-zeff','sc-h2p-ham','sc-lcao','sc-variation','sc-secular'] ]],
 eqs:[
  {t:'両端を固定した弦（古典・参考）',eq:R`\frac{\partial^2u}{\partial x^2}=\frac{1}{v^2}\frac{\partial^2u}{\partial t^2},\qquad u(0,t)=u(l,t)=0`,ty:'C＋A',q:'両端固定',r:R`f_n=\sin\frac{n\pi x}{l}`,ids:['sc-wave-eq','sc-sepvar','sc-string']},
  {t:'1次元井戸型ポテンシャル中の粒子',eq:R`-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2}=E\psi\ \ (0<x<L),\qquad \psi(0)=\psi(L)=0`,ty:'A',q:'壁で ψ = 0',r:R`E_n=\frac{n^2h^2}{8mL^2}\qquad \psi_n=\sqrt{\frac2L}\sin\frac{n\pi x}{L}`,ids:['sc-box1d','sc-zpe','sc-polyene']},
  {t:'3次元井戸型ポテンシャル中の粒子',eq:R`-\frac{\hbar^2}{2m}\left(\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}+\frac{\partial^2}{\partial z^2}\right)\psi=E\psi`,ty:'C＋A',q:'各方向の壁',r:R`E=\frac{h^2}{8m}\left(\frac{n_x^2}{a^2}+\frac{n_y^2}{b^2}+\frac{n_z^2}{c^2}\right)`,ids:['sc-box3d','sc-separable']},
  {t:'1次元調和振動子（2原子分子の振動）',eq:R`-\frac{\hbar^2}{2\mu}\frac{d^2\psi}{dx^2}+\frac12kx^2\psi=E\psi`,ty:'C（換算質量）＋D',q:'級数の打ち切り',r:R`E_v=\hbar\omega\left(v+\tfrac12\right)\qquad \psi_v\propto e^{-\beta x^2/2}H_v(\sqrt\beta x)`,ids:['sc-reduced','sc-ho','sc-tunnel']},
  {t:'平面内の剛体回転子',eq:R`-\frac{\hbar^2}{2I}\frac{d^2\psi}{d\phi^2}=E\psi,\qquad \psi(\phi+2\pi)=\psi(\phi)`,ty:'B',q:'周期的境界条件',r:R`E_m=\frac{m^2\hbar^2}{2I}\qquad \psi_m=\frac{e^{im\phi}}{\sqrt{2\pi}}`,ids:['sc-rot2d','sc-lz']},
  {t:'3次元の剛体回転子',eq:R`-\frac{\hbar^2}{2I}\left[\frac{1}{\sin\theta}\frac{\partial}{\partial\theta}\left(\sin\theta\frac{\partial}{\partial\theta}\right)+\frac{1}{\sin^2\theta}\frac{\partial^2}{\partial\phi^2}\right]Y=EY`,ty:'C（θ と φ）＋B＋D',q:'φ は周期的境界条件、θ は級数の打ち切り（ルジャンドル）',r:R`E_l=\frac{l(l+1)\hbar^2}{2I}\qquad Y_{l,m}\propto P_l^{|m|}(\cos\theta)e^{im\phi}`,ids:['sc-polar','sc-rot3d','sc-l3d']},
  {t:'水素原子',eq:R`\left[-\frac{\hbar^2}{2m_e}\nabla^2-\frac{e^2}{4\pi\varepsilon_0r}\right]\psi=E\psi`,ty:'C（動径と角度）＋E＋D',q:'角度部分は3次元回転子、動径は級数の打ち切り（ラゲール）',r:R`E_n=-\frac{m_ee^4}{8\varepsilon_0^2h^2}\frac{1}{n^2}\qquad \psi=R_{n,l}(r)Y_{l,m}(\theta,\phi)`,ids:['sc-h-ham','sc-h-radial','sc-h-qn']},
  {t:'水素類似原子（He⁺, Li²⁺ など）',eq:R`\left[-\frac{\hbar^2}{2m_e}\nabla^2-\frac{Ze^2}{4\pi\varepsilon_0r}\right]\psi=E\psi`,ty:'E',q:'水素原子の解で e² → Ze²',r:R`E_n\propto-\frac{Z^2}{n^2}\qquad \text{大きさ}\propto\frac1Z`,ids:['sc-hlike']},
  {t:'多電子原子（He など）',eq:R`\hat H=\hat h_1+\hat h_2+\frac{e^2}{4\pi\varepsilon_0r_{12}}\qquad \hat h_i=-\frac{\hbar^2}{2m_e}\nabla_i^2-\frac{Ze^2}{4\pi\varepsilon_0r_i}`,ty:'F',q:'電子間反発で分離できない → 独立粒子近似。各電子を有効核電荷 Z_eff の水素類似原子として扱う',r:R`E\approx\sum_i\varepsilon_i(Z_{\text{eff}})`,ids:['sc-many-ham','sc-zeff','sc-orb-energy']},
  {t:'水素分子イオン H₂⁺',eq:R`\left[-\frac{\hbar^2}{2m_e}\nabla^2-\frac{e^2}{4\pi\varepsilon_0}\left(\frac{1}{r_A}+\frac{1}{r_B}-\frac{1}{R}\right)\right]\psi=E\psi`,ty:'F',q:'核を固定（BO 近似）→ LCAO＋変分 → 永年方程式',r:R`E_{1,2}=\frac{\alpha\pm\beta}{1\pm S}`,ids:['sc-h2p-ham','sc-lcao','sc-variation','sc-secular','sc-bonding']},
  {t:'H₂ と2原子分子の分子軌道',eq:R`\hat H=\sum_i\hat h_i+\sum_{i<j}\frac{e^2}{4\pi\varepsilon_0r_{ij}}\qquad \hat h\,\psi=\varepsilon\psi\ \ (\text{独立粒子近似})`,ty:'F',q:'独立粒子近似で H₂⁺ 型の分子軌道に電子を詰める',r:R`\text{結合次数}=\frac{n_{\text{結合性}}-n_{\text{反結合性}}}{2}`,ids:['sc-h2','sc-mo-rules','sc-bond-order','sc-hetero-rules']},
  {t:'2原子分子の運動（並進・回転・振動）',eq:R`\hat H\approx\hat H_{\text{並進}}+\hat H_{\text{回転}}+\hat H_{\text{振動}}`,ty:'C＋E',q:'回転は剛体回転子、振動は調和振動子に帰着',r:R`E_J=\frac{\hbar^2J(J+1)}{2I}\qquad E_v=\hbar\omega\left(v+\tfrac12\right)`,ids:['sc-dof','sc-vib','sc-rot-spec','sc-levels']}],
 flow:R`**迷ったときの順番**

- 1. 2体の問題なら、重心運動と相対運動に分け、換算質量 $\mu$ の1体問題にする（[[sc-reduced]]）。分子なら核を止める（[[sc-h2p-ham]]）。
- 2. ハミルトニアンが座標ごとの和に分かれるか見る。分かれれば変数分離（型C）。座標は対称性に合わせて選ぶ（箱は直交座標、球対称は極座標 [[sc-polar]]）。
- 3. 分けた1変数の方程式が定数係数なら三角関数・指数関数で解き、境界条件（型A・B）で量子化する。
- 4. 係数が変数を含むなら、漸近形を括り出して級数解（型D）。級数が切れる条件が量子化。
- 5. 既に解いた形なら、それを使う（型E）。
- 6. 電子間反発などで分かれないときは近似（型F）。`
};
function featureView(){
  cur='sc';here={s:null,c:null,id:null};$('#main').dataset.v='feat';side();
  const ty=Object.fromEntries(FEAT.types.map(t=>[t[0],t]));
  $('#main').innerHTML=`<div id="col"><span class="kind">特集・構造化学</span><h1>シュレーディンガー方程式と解き方の型</h1>
  <div class="body"><p class="lead">${inline(FEAT.lead)}</p>
  <h2>6つの解き方の型</h2>${FEAT.types.map(t=>`<div class="ftype"><div class="fhd"><span class="tag">${t[0]}</span>${esc(t[1])}</div>${rich(t[2])}<p class="fln">本文：${t[3].map(id=>chip(id)).join(' ')}</p></div>`).join('')}
  <div class="fflow">${rich(FEAT.flow)}</div>
  <h2>講義に出てくる方程式の一覧</h2>
  ${FEAT.eqs.map((e,i)=>`<section class="fcard"><div class="fhd"><span class="no">${i+1}</span>${esc(e.t)}</div>
   ${rich('$$'+e.eq+'$$')}
   <dl><dt>型</dt><dd>${e.ty.split(/([A-F])/).map(x=>ty[x]?`<span class="tag" title="${esc(ty[x][1])}">${x}</span>`:esc(x)).join('')}</dd><dt>量子化・要点</dt><dd>${esc(e.q)}</dd><dt>結果</dt><dd>${tex('\\displaystyle '+e.r,false)}</dd><dt>本文</dt><dd>${e.ids.map(id=>chip(id)).join(' ')}</dd></dl></section>`).join('')}
  <p class="cite">出典：『構造化学2026 配布資料』の第2〜11章（各カードの本文リンク先に、資料のページ・式番号を記載）。型の分類と「迷ったときの順番」はこのページで整理したもので、資料にはない。</p></div></div>`;
  document.title='特集：シュレーディンガー方程式と解き方の型 — 統合教科書';scrollTo(0,0);
}
function route_(){
  hideTip();$('#pv').style.display='none';
  const h=decodeURIComponent(location.hash.slice(1));const m=h.match(/^ch-(\w+)-(\d+)$/);
  if(h==='feature-se'){shown=null;spy?.disconnect();featureView()}else if(N[h])readView(N[h].s,h);else if(m&&SN[m[1]]&&SN[m[1]].ch[m[2]-1])readView(m[1],h);else{shown=null;spy?.disconnect();homeView();side()}
  document.body.classList.remove('open');
}
applyOpt();sets();route_();
addEventListener('hashchange',()=>route_());
const go=e=>{const g=e.target.closest('.g .n');if(g)location.hash=g.dataset.id};
document.addEventListener('click',e=>{go(e);
  const tb=e.target.closest('.acts [data-t]');if(tb){const el=tb.closest('.item').querySelector('.'+tb.dataset.t),o=el.hidden;el.hidden=!o;tb.setAttribute('aria-expanded',o);const pw=pwOf(tb.closest('.item').querySelector('.kind').textContent);tb.textContent=tb.dataset.t==='proof'?(o?`− ${pw}を閉じる`:`＋ ${pw}`):(o?'− 出典を閉じる':'＋ 出典')}
  const kb=e.target.closest('[data-k]');if(kb){const id=kb.dataset.k;known.has(id)?known.delete(id):known.add(id);save();kb.textContent=known.has(id)?'✓ 理解済み':'理解したら押す';side()}
  if(e.target.closest('#setbtn')){const s=$('#sets');s.hidden=!s.hidden;$('#setbtn').setAttribute('aria-expanded',!s.hidden);return}
  if(!e.target.closest('#sets'))$('#sets').hidden=true;
  const t=e.target.closest('[data-tip]');if(t)showTip(t);else hideTip()});
document.addEventListener('keydown',e=>{if(e.key==='Enter')go(e);if(e.key==='Escape'){$('#sets').hidden=true;hideTip()}});
document.addEventListener('mouseover',e=>{const t=e.target.closest('[data-tip]');if(t)showTip(t);
  const a=e.target.closest('#col a[href^="#"]');if(a&&opt.preview&&!a.closest('.ex'))showPv(a)});
document.addEventListener('mouseout',e=>{if(e.target.closest('[data-tip]'))hideTip();if(e.target.closest('#col a[href^="#"]'))$('#pv').style.display='none'});
document.addEventListener('focusin',e=>{const t=e.target.closest('[data-tip]');if(t)showTip(t)});
document.addEventListener('focusout',e=>{if(e.target.closest('[data-tip]'))hideTip()});
addEventListener('scroll',hideTip,{passive:true});
$('#navbtn').onclick=()=>{if(innerWidth<=760)document.body.classList.toggle('open');else{opt.nav=false;applyOpt();sets()}};
$('#q').oninput=()=>side();
document.addEventListener('input',e=>{const m=e.target.dataset.m;if(m)try{localStorage.setItem('tb-memo-'+m,e.target.value)}catch(_){}});
