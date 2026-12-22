/* 図（SVG）の描画ヘルパーと、本文の「::fig キー」で呼ぶ図の定義 */
/* ---- 図（SVG）: 本文中の「::fig キー」で呼び出す ---- */
const FIGW=460;
const fnum=v=>(Math.round(v*1000)/1000).toString().replace('-','−');
function plotSVG(o){
 const nLB=o.legB?o.series.filter(c=>c.label).length:0,H0=o.h||300,W=FIGW,H=H0+(nLB?nLB*20+6:0),ml=56,mr=16,mt=14,mb=48,pw=W-ml-mr,ph=H0-mt-mb;
 const X=x=>ml+(x-o.x0)/(o.x1-o.x0)*pw,Y=y=>mt+(o.y1-y)/(o.y1-o.y0)*ph;
 let s=`<svg viewBox="0 0 ${W} ${H}" class="plot" role="img" aria-label="${o.aria}"><defs><clipPath id="cp-${o.id}"><rect x="${ml}" y="${mt}" width="${pw}" height="${ph}"/></clipPath></defs>`;
 s+=`<rect x="${ml}" y="${mt}" width="${pw}" height="${ph}" class="frame"/>`;
 for(const t of o.xt)s+=`<line x1="${X(t)}" x2="${X(t)}" y1="${mt+ph}" y2="${mt+ph+5}" class="tick"/><text x="${X(t)}" y="${mt+ph+19}" text-anchor="middle">${fnum(t)}</text>`;
 for(const t of o.yt)s+=`<line x1="${ml-5}" x2="${ml}" y1="${Y(t)}" y2="${Y(t)}" class="tick"/><text x="${ml-8}" y="${Y(t)+4.5}" text-anchor="end">${fnum(t)}</text>`;
 s+=`<text x="${ml+pw/2}" y="${H0-8}" text-anchor="middle" class="ax">${o.xl}</text>`;
 s+=`<text transform="translate(15 ${mt+ph/2}) rotate(-90)" text-anchor="middle" class="ax">${o.yl}</text>`;
 s+=`<g clip-path="url(#cp-${o.id})">`+(o.under||(()=>''))(X,Y);
 for(const c of o.series){let d='';const n=400;for(let i=0;i<=n;i++){const fa=c.from??o.x0,fb=c.to??o.x1,x=fa+(i/n)*(fb-fa);const y=c.f(x);if(!isFinite(y))continue;d+=(d?'L':'M')+X(x).toFixed(1)+' '+Y(Math.max(o.y0-1e3,Math.min(o.y1+1e3,y))).toFixed(1)}
  s+=`<path d="${d}" fill="none" stroke="${c.c}" stroke-width="2.2"${c.dash?` stroke-dasharray="${c.dash}"`:''}/>`}
 s+='</g>'+(o.over||(()=>''))(X,Y);
 if(o.legend){let ly=mt+(o.ly??16);for(const c of o.series){if(!c.label)continue;s+=`<line x1="${W-mr-150}" x2="${W-mr-122}" y1="${ly-4}" y2="${ly-4}" stroke="${c.c}" stroke-width="2.2"${c.dash?` stroke-dasharray="${c.dash}"`:''}/><text x="${W-mr-116}" y="${ly}">${c.label}</text>`;ly+=20}}
 if(nLB){let ly=H0+14;for(const c of o.series){if(!c.label)continue;s+=`<line x1="${ml}" x2="${ml+28}" y1="${ly-4}" y2="${ly-4}" stroke="${c.c}" stroke-width="2.2"${c.dash?` stroke-dasharray="${c.dash}"`:''}/><text x="${ml+36}" y="${ly}">${c.label}</text>`;ly+=20}}
 return s+'</svg>'}
/* 準位図：L=[{x,y,w,lab,side,e,n}]（n=縮重数, e=電子数）, C=[[i,j]] 相関線 */
function levelSVG(o){
 const W=FIGW,H=o.h;let s=`<svg viewBox="0 0 ${W} ${H}" class="plot mo" role="img" aria-label="${o.aria}">`;
 s+=o.pre||'';
 const ends=[];
 for(const L of o.L){const n=L.n||1,g=6,w=L.w||40,sw=n*w+(n-1)*g,x0=L.x-sw/2;const segs=[];for(let k=0;k<n;k++)segs.push(x0+k*(w+g));
  ends.push({l:x0,r:x0+sw,y:L.y});
  for(const sx of segs)s+=`<line x1="${sx}" x2="${sx+w}" y1="${L.y}" y2="${L.y}" class="lv${L.nb?' nb':''}"/>`;
  let e=L.e||0;const per=segs.map(()=>0);for(let k=0;k<segs.length&&e>0;k++){per[k]=1;e--}for(let k=0;k<segs.length&&e>0;k++){per[k]=2;e--}
  segs.forEach((sx,k)=>{const cx=sx+w/2;if(per[k]>=1)s+=arrow(per[k]===2?cx-5:cx,L.y,1);if(per[k]===2)s+=arrow(cx+5,L.y,-1)});
  if(L.lab){const sd=L.side||'r';const tx=sd==='r'?x0+sw+6:sd==='l'?x0-6:L.x;const ty=sd==='t'?L.y-7:L.y+5;s+=`<text x="${tx}" y="${ty}" text-anchor="${sd==='r'?'start':sd==='l'?'end':'middle'}"${L.nb?' class="nbt"':''}>${L.lab}</text>`}}
 for(const [i,j] of o.C||[]){const a=ends[i],b=ends[j];const [p,q]=a.r<=b.l?[a.r,b.l]:[a.l,b.r];s+=`<line x1="${p}" x2="${q}" y1="${a.y}" y2="${b.y}" class="cor"/>`}
 return s+(o.post||'')+'</svg>'}
function arrow(x,y,d){const h=9;const y1=y-h,y2=y+h;return d>0?`<path d="M${x} ${y2}V${y1}M${x-3} ${y1+4}L${x} ${y1}L${x+3} ${y1+4}" class="el"/>`:`<path d="M${x} ${y1}V${y2}M${x-3} ${y2-4}L${x} ${y2}L${x+3} ${y2-4}" class="el"/>`}
const brk=(x,y)=>`<path d="M${x-7} ${y-2}l7 -4l7 4M${x-7} ${y+4}l7 -4l7 4" class="brk"/>`;
const vaxis=(x,y0,y1,lab)=>`<line x1="${x}" x2="${x}" y1="${y0}" y2="${y1}" class="tick"/><path d="M${x-4} ${y1+7}L${x} ${y1}L${x+4} ${y1+7}" class="tick" fill="none"/><text transform="translate(12 ${(y0+y1)/2}) rotate(-90)" text-anchor="middle" class="ax">${lab}</text>`;
const sb=(b,s,r='')=>`${b}<tspan dy="4" font-size="0.75em">${s}</tspan><tspan dy="-4">${r}</tspan>`;
const H2E=(()=>{const a0=0.0529177,Eh=27.2114;return(Rnm,sgn)=>{const R=Rnm/a0;const S=Math.exp(-R)*(1+R+R*R/3),J=1/R-(1+1/R)*Math.exp(-2*R),K=(1+R)*Math.exp(-R);const al=-0.5+1/R-J,be=S*(-0.5+1/R)-K;return(sgn>0?(al+be)/(1+S):(al-be)/(1-S))*Eh}})();
const FIG={
 'h1s':()=>{const ax=x=>x;return {svg:plotSVG({id:'h1s',aria:'水素1s軌道のψ、|ψ|²、動径分布関数のグラフ',x0:0,x1:6,y0:0,y1:1.1,xt:[0,1,2,3,4,5,6],yt:[0,0.5,1],xl:'r / a₀（ボーア半径を単位とする距離）',yl:'各関数（最大値を1に規格化）',legend:1,ly:110,
   series:[{f:r=>Math.exp(-r),c:'var(--fg1)',label:sb('ψ','1s',' ∝ exp(−r/a₀)')},{f:r=>Math.exp(-2*r),c:'var(--fg2)',dash:'7 4',label:'|'+sb('ψ','1s','|² ∝ exp(−2r/a₀)')},{f:r=>r*r*Math.exp(-2*r)/Math.exp(-2),c:'var(--fg3)',dash:'2 3',label:sb('P','1s',' ∝ r²exp(−2r/a₀)')}],
   over:(X,Y)=>`<line x1="${X(1)}" x2="${X(1)}" y1="${Y(0)}" y2="${Y(1)}" class="guide"/><circle cx="${X(1)}" cy="${Y(1)}" r="4" fill="var(--fg3)"/><text x="${X(1)+8}" y="${Y(1)+28}">P の最大：r = a₀</text><text x="${X(0)+14}" y="${Y(0)-14}">原点で P = 0</text>`}),
   cap:'図6.19（再描画）　水素1s軌道の波動関数 ψ<sub>1s</sub>、確率密度 |ψ<sub>1s</sub>|²、動径分布関数 P<sub>1s</sub>。縦軸は各関数の最大値が1になるようにスケーリングしてあるので、曲線どうしの値は比較できない（資料の図と同じ扱い）。資料は3段に分けて r/a₀ = 0〜10 を描いているが、ここでは1枚に重ね、0〜6 に縮めた。曲線は資料の式(6.39) などから計算した。',
   src:'『構造化学2026 配布資料』PDF p.131（§6.6.1、式(6.38)(6.39)、図6.19）'}},
 'h2p':()=>({svg:plotSVG({id:'h2p',aria:'水素分子イオンのエネルギーE1とE2の核間距離依存性',h:320,x0:0,x1:0.5,y0:-20,y1:5,xt:[0,0.1,0.2,0.3,0.4,0.5],yt:[-20,-15,-10,-5,0,5],xl:'核間距離 R / nm',yl:'エネルギー E / eV',legend:1,
   series:[{f:R=>H2E(R,1),from:0.012,c:'var(--fg1)',label:'E₁（結合性）'},{f:R=>H2E(R,-1),from:0.03,c:'var(--fg2)',dash:'7 4',label:'E₂（反結合性）'}],
   under:(X,Y)=>`<line x1="${X(0)}" x2="${X(0.5)}" y1="${Y(-13.606)}" y2="${Y(-13.606)}" class="guide"/>`,
   over:(X,Y)=>`<circle cx="${X(0.1319)}" cy="${Y(-15.37)}" r="4" fill="var(--fg1)"/><text x="${X(0.1319)+6}" y="${Y(-15.37)+22}">極小 R = 0.132 nm, E ≈ −15.4 eV</text><text x="${X(0.5)-4}" y="${Y(-13.606)+18}" text-anchor="end">解離極限 ${sb('E','1s',' = −13.6 eV')}</text><text x="${X(0.075)}" y="${Y(2.2)}">← 短距離：核間反発で急上昇</text>`}),
   cap:'図8.7（再描画）　水素分子イオン H₂⁺ のエネルギー E₁ = (α+β)/(1+S)、E₂ = (α−β)/(1−S) の核間距離依存性。破線の水平線は水素原子1s軌道のエネルギー E<sub>1s</sub>。曲線は、水素原子1s軌道で作った α・β・S の解析式（一般的な教科書にある式で、資料には式としては載っていない）から本サイトで計算した。資料の図の軸範囲（R = 0〜0.5 nm、E = −20〜5 eV）と、極小位置 R = 0.132 nm を再現している。',
   src:'『構造化学2026 配布資料』PDF p.163（§8.4.6、式(8.18)、図8.7）'}),
 'mo-o2':()=>({svg:homoSVG(false),cap:'図9.9 左（模式図・電子を追加）　分子軌道間の反発を考えない場合の等核2原子分子のエネルギーダイアグラム。O₂, F₂, Ne₂ に対応する。電子（矢印）は O₂（16電子）について表9.1の電子配置どおりに本サイトで書き加えた。縮重した 1π<sub>g</sub> の2本には、フントの規則でスピンをそろえて1個ずつ入る。エネルギーは定性的で、間隔は正確ではない（資料も同じ注記）。',src:'『構造化学2026 配布資料』PDF p.182（§9.7–9.8、図9.9）、PDF p.183（表9.1）'}),
 'mo-n2':()=>({svg:homoSVG(true),cap:'図9.9 右（模式図・電子を追加）　同じ対称性の分子軌道どうしの反発を考えた場合。B₂, C₂, N₂ に対応し、3σ<sub>g</sub> が 1π<sub>u</sub> より上に押し上げられる。電子は N₂（14電子）について表9.1どおりに本サイトで書き加えた。エネルギーは定性的。',src:'『構造化学2026 配布資料』PDF p.182（§9.7、図9.9 右）、PDF p.183（表9.1）'}),
 'mo-lih':()=>({svg:lihSVG(),cap:'図10.1（模式図）　水素化リチウム LiH のエネルギーダイアグラム。左端の数値（0, −5.3, −13.6, −67.4 eV）は資料の図10.1 左側にある原子軌道エネルギー。分子軌道の高さは定性的。中央が分子軌道、点線は原子軌道との対応。灰色のラベルは結合に関わらない軌道。',src:'『構造化学2026 配布資料』PDF p.186（§10.2、図10.1）'}),
 'mo-hf':()=>({svg:hfSVG(),cap:'図10.3（模式図）　フッ化水素 HF のエネルギーダイアグラム。左端の数値（−13.6, −19.9, −42.8, −718 eV）は資料の図10.3 左側にある原子軌道エネルギー。≈ は縦軸の省略。灰色のラベルは非結合性軌道（1σ, 2σ, 1π）。',src:'『構造化学2026 配布資料』PDF p.187（§10.3、図10.3）'}),
 'mo-co':()=>({svg:coSVG(),cap:'図10.5（模式図）　一酸化炭素 CO のエネルギーダイアグラム。資料の図には目盛の数値がないため、ここでも高さは定性的。点線は主な対応だけを示した（資料の図はより多くの線で混ざり合いを示している）。≈ は縦軸の省略。',src:'『構造化学2026 配布資料』PDF p.188（§10.4、図10.5）'})
};
function homoSVG(swap){
 const xa=92,xm=240,xb=390,y1s=372;
 const yp=96,ys=196;
 const mo=swap?{'3σu':40,'1π<sub>g</sub>':72,'3σ<sub>g</sub>':104,'1π<sub>u</sub>':136,'2σu':176,'2σg':236}:{'3σu':40,'1π<sub>g</sub>':76,'1π<sub>u</sub>':116,'3σ<sub>g</sub>':146,'2σu':176,'2σg':226};
 const ne=swap?{a2p:3,'1π<sub>u</sub>':4,'3σ<sub>g</sub>':2,'1π<sub>g</sub>':0}:{a2p:4,'1π<sub>u</sub>':4,'3σ<sub>g</sub>':2,'1π<sub>g</sub>':2};
 const L=[
  {x:xa,y:y1s,lab:'1s',side:'l',e:2},{x:xb,y:y1s,lab:'1s',side:'r',e:2},
  {x:xm,y:y1s+22,lab:sb('1σ','g'),e:2},{x:xm,y:y1s-20,lab:sb('1σ','u'),e:2},
  {x:xa,y:ys,lab:'2s',side:'l',e:2},{x:xb,y:ys,lab:'2s',side:'r',e:2},
  {x:xm,y:mo['2σg'],lab:sb('2σ','g'),e:2},{x:xm,y:mo['2σu'],lab:sb('2σ','u'),e:2},
  {x:xa,y:yp,n:3,w:22,lab:'2p',side:'l',e:ne.a2p},{x:xb,y:yp,n:3,w:22,lab:'2p',side:'r',e:ne.a2p},
  {x:xm,y:mo['3σ<sub>g</sub>'],lab:sb('3σ','g'),e:ne['3σ<sub>g</sub>']},{x:xm,y:mo['1π<sub>u</sub>'],n:2,w:30,lab:sb('1π','u'),e:ne['1π<sub>u</sub>']},
  {x:xm,y:mo['1π<sub>g</sub>'],n:2,w:30,lab:sb('1π','g'),e:ne['1π<sub>g</sub>']},{x:xm,y:mo['3σu'],lab:sb('3σ','u'),e:0}];
 const C=[[0,2],[1,2],[0,3],[1,3],[4,6],[5,6],[4,7],[5,7]];for(const j of [10,11,12,13])C.push([8,j],[9,j]);
 return levelSVG({h:410,aria:swap?'N2型の等核2原子分子の分子軌道エネルギー図':'O2型の等核2原子分子の分子軌道エネルギー図',L,C,
  pre:`<text x="${xa}" y="16" text-anchor="middle" class="hd">${swap?'N':'O'} 原子</text><text x="${xm}" y="16" text-anchor="middle" class="hd">${swap?'N₂':'O₂'} 分子</text><text x="${xb}" y="16" text-anchor="middle" class="hd">${swap?'N':'O'} 原子</text>`+vaxis(30,400,30,'エネルギー（定性的）')+brk(30,300),
  post:''})}
function lihSVG(){
 const yE=e=>e>-20?40+(-e)*14:330+(-e-67.4)*0;const xa=120,xm=250,xb=360;
 const L=[{x:xa,y:yE(-13.6),lab:'H 1s',side:'l',e:1},{x:xb,y:yE(-5.3),lab:'Li 2s',side:'r',e:1},{x:xb,y:330,lab:'Li 1s',side:'r',e:2},
  {x:xm,y:yE(-17),lab:'2σ',e:2},{x:xm,y:yE(-2),lab:'3σ（反結合性）',e:0},{x:xm,y:330,lab:'1σ',e:2,nb:1}];
 return levelSVG({h:360,aria:'水素化リチウムの分子軌道エネルギー図',L,C:[[0,3],[1,3],[0,4],[1,4],[2,5]],
  pre:`<text x="${xa}" y="18" text-anchor="middle" class="hd">H</text><text x="${xm}" y="18" text-anchor="middle" class="hd">LiH</text><text x="${xb}" y="18" text-anchor="middle" class="hd">Li</text>`+vaxis(58,350,28,'エネルギー / eV')+
   [[0,'0'],[-5.3,'−5.3'],[-13.6,'−13.6']].map(([e,t])=>`<line x1="54" x2="58" y1="${yE(e)}" y2="${yE(e)}" class="tick"/><text x="50" y="${yE(e)+4}" text-anchor="end" class="sm">${t}</text>`).join('')+
   `<line x1="54" x2="58" y1="330" y2="330" class="tick"/><text x="50" y="334" text-anchor="end" class="sm">−67.4</text>`+brk(58,300),
  post:`<text x="${xm}" y="${yE(-17)+24}" text-anchor="middle" class="note">H 1s に近い</text>`})}
function hfSVG(){
 const yE=e=>e>-50?40+(-e)*5.2:350;const xa=120,xm=250,xb=355;
 const L=[{x:xa,y:yE(-13.6),lab:'H 1s',side:'l',e:1},
  {x:xb,y:yE(-19.9),n:3,w:20,lab:'F 2p',side:'r',e:5},{x:xb,y:yE(-42.8),lab:'F 2s',side:'r',e:2},{x:xb,y:350,lab:'F 1s',side:'r',e:2},
  {x:xm,y:yE(-6),lab:'4σ（反結合性）',e:0},{x:xm,y:yE(-19.9),n:2,w:24,lab:'1π',e:4,nb:1},{x:xm,y:yE(-25.5),lab:'3σ（結合性）',e:2},
  {x:xm,y:yE(-42.8),lab:'2σ',e:2,nb:1},{x:xm,y:350,lab:'1σ',e:2,nb:1}];
 return levelSVG({h:380,aria:'フッ化水素の分子軌道エネルギー図',L,C:[[0,4],[0,6],[1,4],[1,6],[1,5],[2,7],[3,8]],
  pre:`<text x="${xa}" y="18" text-anchor="middle" class="hd">H</text><text x="${xm}" y="18" text-anchor="middle" class="hd">HF</text><text x="${xb}" y="18" text-anchor="middle" class="hd">F</text>`+vaxis(58,370,28,'エネルギー / eV')+
   [[-13.6,'−13.6'],[-19.9,'−19.9'],[-42.8,'−42.8']].map(([e,t])=>`<line x1="54" x2="58" y1="${yE(e)}" y2="${yE(e)}" class="tick"/><text x="50" y="${yE(e)+4}" text-anchor="end" class="sm">${t}</text>`).join('')+
   `<line x1="54" x2="58" y1="350" y2="350" class="tick"/><text x="50" y="354" text-anchor="end" class="sm">−718</text>`+brk(58,315)})}
function coSVG(){
 const xa=105,xm=245,xb=368;
 const L=[{x:xa,y:388,lab:'C 1s',side:'l',e:2},{x:xb,y:410,lab:'O 1s',side:'r',e:2},
  {x:xa,y:180,lab:'C 2s',side:'l',e:2},{x:xb,y:228,lab:'O 2s',side:'r',e:2},
  {x:xa,y:112,n:3,w:18,lab:'C 2p',side:'l',e:2},{x:xb,y:150,n:3,w:18,lab:'O 2p',side:'r',e:4},
  {x:xm,y:410,lab:'1σ',e:2,nb:1},{x:xm,y:388,lab:'2σ',e:2,nb:1},{x:xm,y:272,lab:'3σ',e:2},{x:xm,y:178,lab:'4σ',e:2},
  {x:xm,y:144,n:2,w:24,lab:'1π',e:4},{x:xm,y:110,lab:'5σ（孤立電子対）',e:2},{x:xm,y:74,n:2,w:24,lab:'2π',e:0},{x:xm,y:42,lab:'6σ',e:0}];
 return levelSVG({h:432,aria:'一酸化炭素の分子軌道エネルギー図',L,C:[[1,6],[0,7],[2,8],[3,8],[2,9],[3,9],[4,10],[5,10],[4,11],[4,12],[5,12],[4,13],[5,13]],
  pre:`<text x="${xa}" y="18" text-anchor="middle" class="hd">C</text><text x="${xm}" y="18" text-anchor="middle" class="hd">CO</text><text x="${xb}" y="18" text-anchor="middle" class="hd">O</text>`+vaxis(30,425,28,'エネルギー（定性的）')+brk(30,330)})}
/* ---- 振動・波動論の図（すべて本サイトで作図・計算） ---- */
const spr=(x1,x2,y,n=8,a=7)=>{let d=`M${x1} ${y}L${x1+6} ${y}`;const L=x2-x1-12;for(let i=0;i<n;i++){d+=`L${(x1+6+L*(i+.5)/n).toFixed(1)} ${y+(i%2?a:-a)}`}return `<path d="${d}L${x2-6} ${y}L${x2} ${y}" class="spr"/>`};
const arr=(x1,x2,y)=>`<line x1="${x1}" x2="${x2}" y1="${y}" y2="${y}" class="arw"/><path d="M${x2} ${y}l${x2>x1?-7:7} -4v8z" class="arh"/>`;
const sinc=x=>Math.abs(x)<1e-9?1:Math.sin(x)/x;
Object.assign(FIG,{
 'vw-modes2':()=>{const W=FIGW;let s=`<svg viewBox="0 0 ${W} 250" class="plot" role="img" aria-label="2つのおもりの連成振動の2つのモード。上は2つが同じ向きに動く同相モード、下は逆向きに動く逆相モード">`;
  const row=(y,dir2,title,om)=>{let r=`<text x="8" y="${y-34}" class="hd">${title}</text><text x="${W-8}" y="${y-34}" text-anchor="end">${om}</text>`;
   r+=`<line x1="30" x2="30" y1="${y-22}" y2="${y+22}" class="wall"/><line x1="${W-30}" x2="${W-30}" y1="${y-22}" y2="${y+22}" class="wall"/>`;
   r+=spr(30,140,y)+`<text x="85" y="${y+26}" text-anchor="middle" class="sm">k</text>`;
   r+=`<rect x="140" y="${y-16}" width="40" height="32" rx="4" class="mass"/><text x="160" y="${y+5}" text-anchor="middle">m</text>`;
   r+=spr(180,280,y)+`<text x="230" y="${y+26}" text-anchor="middle" class="sm">k′</text>`;
   r+=`<rect x="280" y="${y-16}" width="40" height="32" rx="4" class="mass"/><text x="300" y="${y+5}" text-anchor="middle">m</text>`;
   r+=spr(320,W-30,y)+`<text x="${(320+W-30)/2}" y="${y+26}" text-anchor="middle" class="sm">k</text>`;
   r+=arr(160,195,y-24)+`<text x="160" y="${y-28}" text-anchor="end" class="sm">x</text>`;
   r+=dir2>0?arr(300,335,y-24):arr(300,265,y-24);r+=`<text x="${dir2>0?300:300}" y="${y-28}" text-anchor="${dir2>0?'end':'start'}" class="sm">${dir2>0?'y':'\u2002y'}</text>`;return r};
  s+=row(76,1,'モード1（同相）B/A = +1','ω₁ = √(k/m)')+row(196,-1,'モード2（逆相）B/A = −1','ω₂ = √((k+2k′)/m)');
  s+=`<text x="${W/2}" y="244" text-anchor="middle" class="sm">同相では中央のばね k′ は伸び縮みしない → ω₁ &lt; ω₂</text>`;
  return {svg:s+'</svg>',cap:'2つのおもりを3本のばねでつないだ連成振動の2つのモード。矢印はある瞬間の変位の向き（同相では同じ向き、逆相では逆向き）。逆相では中央のばねも復元力に加わるので振動数が高い。',src:'振動・波動論 第2回 PDF p.15–18（教科書 図2.5、式(2.12)–(2.14)）を参考に本サイトで作図'}},
 'vw-beat':()=>{const w1=1.15,w2=1.0,dw=w1-w2;return {svg:plotSVG({id:'vwbeat',aria:'振動数の近い2つの単振動の和と、ゆっくり変わる包絡線のグラフ',x0:0,x1:66,y0:-2.4,y1:2.4,xt:[0,10,20,30,40,50,60],yt:[-2,-1,0,1,2],xl:'時刻 t（1/ω₂ を単位とする）',yl:'変位 x / A',legB:1,
   series:[{f:t=>Math.cos(w1*t)+Math.cos(w2*t),c:'var(--fg1)',label:'x(t) = A cos ω₁t + A cos ω₂t'},{f:t=>2*Math.cos(dw*t/2),c:'var(--fg2)',dash:'7 4',label:'包絡線 ±A(t)'},{f:t=>-2*Math.cos(dw*t/2),c:'var(--fg2)',dash:'7 4',label:''}],
   over:(X,Y)=>{const t1=Math.PI/dw,t2=3*Math.PI/dw;return `<line x1="${X(t1)}" x2="${X(t1)}" y1="${Y(-2.4)}" y2="${Y(2.4)}" class="guide"/><line x1="${X(t2)}" x2="${X(t2)}" y1="${Y(-2.4)}" y2="${Y(2.4)}" class="guide"/>${arr(X(t1)+2,X(t2)-2,Y(-2.15))}${arr(X(t2)-2,X(t1)+2,Y(-2.15))}<text x="${(X(t1)+X(t2))/2}" y="${Y(-1.75)}" text-anchor="middle" class="sm">強さの周期 2π/|ω₁−ω₂|</text>`}}),
   cap:'ω₁ = 1.15、ω₂ = 1.0（単位は ω₂）のとき。細かい振動（平均の角振動数）の振幅が、包絡線 A(t) = 2A cos((ω₁−ω₂)t/2) でゆっくり変わる。包絡線の符号を無視した「強さ」は 2π/|ω₁−ω₂| ごとに繰り返す。凡例の破線は上下2本の包絡線。',src:'振動・波動論 第2回 PDF p.22–23（教科書 式(2.38)–(2.45)、図2.9）を参考に本サイトで計算'}},
 'vw-chain':()=>({svg:plotSVG({id:'vwchain',aria:'おもりの鎖の分散関係。波数pに対する角振動数ωのグラフと、N=5の場合のとびとびの点',x0:0,x1:3.4,y0:0,y1:2.4,xt:[0,1,2,3],yt:[0,0.5,1,1.5,2],xl:'波数 p（隣のおもりとの位相差、rad）',yl:'ω / √(k/M)',legB:1,
   series:[{f:p=>2*Math.sin(p/2),to:Math.PI,c:'var(--fg1)',label:'ω = 2√(k/M) sin(p/2)'},{f:p=>p,to:2.3,c:'var(--fg3)',dash:'2 3',label:'小さい p：ω ≈ √(k/M) p'},{f:p=>Math.sqrt(0.64+4*Math.sin(p/2)**2),to:Math.PI,c:'var(--fg2)',dash:'7 4',label:'振り子の鎖（ω₀ = 0.8√(k/M)）'}],
   over:(X,Y)=>{let s=`<line x1="${X(Math.PI)}" x2="${X(Math.PI)}" y1="${Y(0)}" y2="${Y(2.4)}" class="guide"/><text x="${X(Math.PI)+4}" y="${Y(0.12)}" class="sm">π</text>`;for(let m=1;m<=5;m++){const p=m*Math.PI/6;s+=`<circle cx="${X(p)}" cy="${Y(2*Math.sin(p/2))}" r="4.5" class="pt"/>`}
    s+=`<text x="${X(1.9)}" y="${Y(0.55)}" class="sm">● N = 5 の5つのモード（p = mπ/6）</text><line x1="${X(0)}" x2="${X(Math.PI)}" y1="${Y(0.8)}" y2="${Y(0.8)}" class="guide"/><line x1="${X(0)}" x2="${X(Math.PI)}" y1="${Y(Math.sqrt(4.64))}" y2="${Y(Math.sqrt(4.64))}" class="guide"/><text x="${X(0.06)}" y="${Y(1.25)}" class="sm">振り子の鎖のバンド</text>`;return s}}),
   cap:'両端を固定した N 個のおもりの鎖の分散関係（実線）。N 個のモードは曲線上のとびとびの点で、N を増やすと点が密になる。p の小さいところでは直線（点線、弦の ω = vp に対応）に近い。各おもりに振り子の復元力が加わると（破線）、ω は2本の水平線の間の帯（バンド）に収まる。',src:'振動・波動論 第3回 PDF p.22–27（教科書 式(3.19)(3.22)、図3.6、例題3.2）を参考に本サイトで計算'}),
 'vw-string':()=>{const fx=m=>x=>m===0?1:Math.sin(m*Math.PI*x),fr=m=>x=>Math.cos(m*Math.PI*x);
  const a=plotSVG({id:'vwstrA',aria:'両端固定の弦のモード m=1,2,3 の形',h:250,x0:0,x1:1.42,y0:-0.6,y1:5.6,xt:[0,0.5,1],yt:[],xl:'位置 x / L',yl:'固定端：sin(mπx/L)',
   series:[1,2,3].map((m,i)=>({to:1,f:x=>4.6-i*2+0.8*fx(m)(x),c:['var(--fg1)','var(--fg2)','var(--fg3)'][i],dash:['','7 4','2 3'][i]})),
   over:(X,Y)=>[1,2,3].map((m,i)=>`<text x="${X(1)+8}" y="${Y(4.6-i*2)+4}" class="sm">m = ${m}（λ = 2L/${m}）</text>`).join('')+[0,1].map(x=>`<line x1="${X(x)}" x2="${X(x)}" y1="${Y(-0.6)}" y2="${Y(5.6)}" class="wall"/>`).join('')});
  const b=plotSVG({id:'vwstrB',aria:'自由端の弦のモード m=0,1,2 の形',h:250,x0:0,x1:1.42,y0:-0.6,y1:5.6,xt:[0,0.5,1],yt:[],xl:'位置 x / L',yl:'自由端：cos(mπx/L)',
   series:[0,1,2].map((m,i)=>({to:1,f:x=>4.6-i*2+0.8*fr(m)(x),c:['var(--fg1)','var(--fg2)','var(--fg3)'][i],dash:['','7 4','2 3'][i]})),
   over:(X,Y)=>[0,1,2].map((m,i)=>`<text x="${X(1)+8}" y="${Y(4.6-i*2)+4}" class="sm">m = ${m}${m===0?'（ω = 0）':''}</text>`).join('')});
  return {svg:a+b,cap:'上：両端固定の弦の低いほうから3つのモード（両端が節）。下：両端自由の弦のモード（両端で傾き0）。自由端では m = 0（弦全体が平行移動するだけ、振動数0）が加わる。どの図も、ある瞬間の形を縦にずらして並べた。',src:'振動・波動論 第4回 PDF p.17–20、第5回 PDF p.18–20、第6回 PDF p.11（教科書 式(4.18)(4.46)、図4.3、4.8）を参考に本サイトで計算'}},
 'vw-fourier':()=>{const f=x=>x<=0.5?2*x:2*(1-x),A=n=>8/(n*n*Math.PI*Math.PI)*Math.sin(n*Math.PI/2),S=N=>x=>{let s=0;for(let n=1;n<=N;n+=2)s+=A(n)*Math.sin(n*Math.PI*x);return s};
  return {svg:plotSVG({id:'vwfour',aria:'三角形の関数と、そのフーリエ級数の部分和のグラフ',x0:0,x1:1,y0:0,y1:1.15,xt:[0,0.25,0.5,0.75,1],yt:[0,0.5,1],xl:'位置 x / L',yl:'f(x) / a',legB:1,
   series:[{f,c:'var(--ink)',label:'f(x)（三角形）'},{f:S(1),c:'var(--fg1)',dash:'2 3',label:'第1項まで'},{f:S(3),c:'var(--fg2)',dash:'7 4',label:'第3項（n = 3）まで'},{f:S(5),c:'var(--fg3)',label:'第5項（n = 5）まで'}]}),
   cap:'中央を高さ a まで持ち上げた弦の形 f(x) と、フーリエ級数を n = 1、3、5 まで足したもの（偶数番目は0）。項を増やすほど、尖った頂点まで f(x) に近づく。',src:'振動・波動論 第5回 PDF p.14–15（教科書 例題4.3、式(4.34)(4.35)、図4.5）を参考に本サイトで計算'}},
 'vw-damped':()=>{const wt=Math.sqrt(1-0.04),p1=-2.5+Math.sqrt(5.25),p2=-2.5-Math.sqrt(5.25);
  return {svg:plotSVG({id:'vwdamp',aria:'初速度で動き出した減衰振動、臨界減衰、過減衰の変位のグラフ',x0:0,x1:20,y0:-0.8,y1:1.1,xt:[0,5,10,15,20],yt:[-0.5,0,0.5,1],xl:'時刻 ω₀t',yl:'変位 x ω₀ / v₀',legB:1,
   series:[{f:t=>Math.exp(-0.2*t)*Math.sin(wt*t)/wt,c:'var(--fg1)',label:'減衰振動 γ = 0.4ω₀'},{f:t=>t*Math.exp(-t),c:'var(--fg2)',dash:'7 4',label:'臨界減衰 γ = 2ω₀'},{f:t=>(Math.exp(p1*t)-Math.exp(p2*t))/(p1-p2),c:'var(--fg3)',dash:'2 3',label:'過減衰 γ = 5ω₀'}],
   under:(X,Y)=>`<line x1="${X(0)}" x2="${X(20)}" y1="${Y(0)}" y2="${Y(0)}" class="guide"/>`}),
   cap:'x(0) = 0 から初速度 v₀ で動き出したときの3つの場合（演習 第5章[1]の解）。抵抗が小さいと振動しながら減衰し、大きいと振動せずに戻る。臨界減衰は振動しない場合のうちで最も速く0に近づく。',src:'振動・波動論 第6回 PDF p.13–17、第7回 PDF p.12（教科書 式(5.11)(5.12)、図5.2）を参考に本サイトで計算'}},
 'vw-resonance':()=>{const D=(w,g)=>(1-w*w)**2+g*g*w*w;
  const a=plotSVG({id:'vwresA',aria:'強制振動の振幅を外力の角振動数の関数として描いた共鳴曲線',h:260,x0:0,x1:2.5,y0:0,y1:5.6,xt:[0,0.5,1,1.5,2,2.5],yt:[0,1,2,3,4,5],xl:'外力の角振動数 ω / ω₀',yl:'振幅 ω₀²√(A²+B²) / f₀',legB:1,
   series:[{f:w=>1/Math.sqrt(D(w,0.2)),c:'var(--fg1)',label:'γ = 0.2ω₀'},{f:w=>1/Math.sqrt(D(w,0.5)),c:'var(--fg2)',dash:'7 4',label:'γ = 0.5ω₀'}],
   under:(X,Y)=>`<line x1="${X(1)}" x2="${X(1)}" y1="${Y(0)}" y2="${Y(5.6)}" class="guide"/>`});
  const b=plotSVG({id:'vwresB',aria:'弾性振幅Aと吸収振幅Bのグラフ',h:260,x0:0,x1:2.5,y0:-3,y1:5.6,xt:[0,0.5,1,1.5,2,2.5],yt:[-2,0,2,4],xl:'外力の角振動数 ω / ω₀',yl:'ω₀² × 振幅 / f₀（γ = 0.2ω₀）',legB:1,
   series:[{f:w=>(1-w*w)/D(w,0.2),c:'var(--fg1)',label:'弾性振幅 A（同位相）'},{f:w=>0.2*w/D(w,0.2),c:'var(--fg3)',dash:'7 4',label:'吸収振幅 B（π/2 遅れ）'}],
   under:(X,Y)=>`<line x1="${X(0)}" x2="${X(2.5)}" y1="${Y(0)}" y2="${Y(0)}" class="guide"/><line x1="${X(1)}" x2="${X(1)}" y1="${Y(-3)}" y2="${Y(5.6)}" class="guide"/>`,
   over:(X,Y)=>`<text x="${X(1.08)}" y="${Y(-2.4)}" class="sm">ω = ω₀ で A = 0、B はほぼ最大</text>`});
  return {svg:a+b,cap:'上：定常状態の振幅 f₀χ(ω)。ω = ω₀ の近くで大きくなり（共鳴）、抵抗 γ が小さいほど高く鋭い。下：振幅を外力と同位相の成分 A と π/2 遅れた成分 B に分けたもの。A は ω₀ を境に符号が変わり（ω > ω₀ では外力と逆位相）、エネルギーを吸収するのは B だけ。',src:'振動・波動論 第6回 PDF p.26–30（教科書 式(5.30)、図5.7、5.8）を参考に本サイトで計算'}},
 'vw-dispersion':()=>({svg:plotSVG({id:'vwdisp',aria:'分散のない波と分散のある波の分散関係のグラフ',x0:0,x1:3,y0:0,y1:3.5,xt:[0,1,2,3],yt:[0,1,2,3],xl:'波数 k（ω₀/v を単位とする）',yl:'角振動数 ω / ω₀',legB:1,
   series:[{f:k=>k,c:'var(--fg1)',label:'ω = vk（分散なし）'},{f:k=>Math.sqrt(1+k*k),c:'var(--fg2)',dash:'7 4',label:'ω = √(ω₀² + v²k²)'}],
   under:(X,Y)=>`<rect x="${X(0)}" y="${Y(1)}" width="${X(3)-X(0)}" height="${Y(0)-Y(1)}" class="band"/><line x1="${X(0)}" x2="${X(3)}" y1="${Y(1)}" y2="${Y(1)}" class="guide"/>`,
   over:(X,Y)=>`<text x="${X(1.2)}" y="${Y(0.45)}" class="sm">ω &lt; ω₀：分散のある波は伝われない</text><text x="${X(0.1)}" y="${Y(1)-6}" class="sm">ω = ω₀（プラズマでは ω_P）</text>`}),
   cap:'波動方程式の波（実線、原点を通る直線）と、振り子の鎖・プラズマ中の電磁波の型（破線）。破線では原点と曲線上の点を結ぶ直線の傾きが位相速度 ω/k で、k によって変わる（分散がある）。曲線の接線の傾きは群速度 dω/dk。',src:'振動・波動論 第8回 PDF p.17–20（教科書 式(6.11)(6.12)、図6.3）を参考に本サイトで計算'}),
 'vw-group':()=>{const w0=5,k1=4.5,k2=5.5,om=k=>Math.sqrt(w0*w0+k*k),w1=om(k1),w2=om(k2),ka=(k1+k2)/2,wa=(w1+w2)/2,dk=k2-k1,dw=w2-w1,vg=dw/dk,vp=wa/ka,t1=3;
  const u=t=>x=>Math.cos(k1*x-w1*t)+Math.cos(k2*x-w2*t),env=t=>x=>2*Math.cos(dk/2*x-dw/2*t);
  const P=(t,id,lab)=>plotSVG({id,aria:`2つの進行波の和の時刻${lab}でのスナップショット`,h:180,x0:-3,x1:14,y0:-2.4,y1:2.6,xt:[0,4,8,12],yt:[-2,0,2],xl:'位置 x（v/ω₀ を単位とする）',yl:`u（t = ${lab}）`,
   series:[{f:u(t),c:'var(--fg1)'},{f:env(t),c:'var(--fg2)',dash:'7 4'},{f:x=>-env(t)(x),c:'var(--fg2)',dash:'7 4'}],
   over:(X,Y)=>`<path d="M${X(vg*t)} ${Y(2)-4}l-6 -9h12z" class="arh"/><circle cx="${X(vp*t)}" cy="${Y(u(t)(vp*t))}" r="5" class="pt2"/>`});
  return {svg:P(0,'vwgrA','0')+P(t1,'vwgrB','3/ω₀'),cap:`分散関係 ω = √(ω₀² + v²k²) の波で、波数 4.5 と 5.5（単位 ω₀/v）の2つの進行波を足したもの。上が t = 0、下が t = 3/ω₀。▼は包絡線（破線）の山で、群速度 v_g = Δω/Δk ≈ ${vg.toFixed(2)}v で進む。○は中の波の1つの山で、位相速度 ω/k ≈ ${vp.toFixed(2)}v で進むので、包絡線を追い越していく。`,src:'振動・波動論 第8回 PDF p.22–24（教科書 式(6.17)–(6.23)、図6.4）を参考に本サイトで計算'}},
 'vw-dalembert':()=>{const g=x=>Math.exp(-x*x/0.5),u=t=>x=>0.5*g(x-t)+0.5*g(x+t),off=[4.4,2.2,0];
  return {svg:plotSVG({id:'vwdal',aria:'静止した山が半分ずつ左右に分かれて進む様子を3つの時刻で並べた図',h:280,x0:-5,x1:5,y0:-0.3,y1:5.6,xt:[-4,-2,0,2,4],yt:[],xl:'位置 x（任意単位、v = 1）',yl:'u（時刻ごとに縦にずらした）',
   series:[0,1.5,3].map((t,i)=>({f:x=>off[i]+u(t)(x),c:['var(--fg1)','var(--fg2)','var(--fg3)'][i],dash:['','7 4','2 3'][i]})),
   over:(X,Y)=>[0,1.5,3].map((t,i)=>`<text x="${X(-4.8)}" y="${Y(off[i]+0.35)}" class="sm">t = ${t}</text>`).join('')+arr(X(1.5)+16,X(1.5)+44,Y(off[1]+0.75))+arr(X(-1.5)-16,X(-1.5)-44,Y(off[1]+0.75))}),
   cap:'初速度0で置いた山 u₀(x) は、高さ半分の2つの山に分かれ、左右に速さ v で進む（式(6.28)）。形は変わらない（分散がない）。',src:'振動・波動論 第8回 PDF p.28–30（教科書 例題6.3、式(6.28)、図6.6）を参考に本サイトで計算'}},
 'vw-reflection':()=>{const f=x=>x<-1.5||x>0.5?0:x<=0?(x+1.5)/1.5:1-x/0.5,off=[4.6,2.3,0];
  const rows=[x=>f(x+3),x=>-f(-x-3),x=>f(-x-3)],lab=['入射（右へ進む）','固定端で反射後（上下逆）','自由端で反射後（上下そのまま）'];
  return {svg:plotSVG({id:'vwref',aria:'端に入射するパルスと、固定端・自由端で反射したあとのパルスの形',h:300,x0:-6,x1:0.6,y0:-1.3,y1:5.9,xt:[-6,-4,-2,0],yt:[],xl:'位置 x（端は x = 0、v = 1）',yl:'u（場合ごとに縦にずらした）',
   series:rows.map((r,i)=>({f:x=>x>0?NaN:off[i]+r(x),to:0,c:['var(--fg1)','var(--fg2)','var(--fg3)'][i],dash:['','7 4','2 3'][i]})),
   over:(X,Y)=>`<line x1="${X(0)}" x2="${X(0)}" y1="${Y(-1.3)}" y2="${Y(5.9)}" class="wall"/>`+lab.map((l,i)=>`<text x="${X(-5.9)}" y="${Y(off[i]+1.05)}" class="sm">${l}</text>`).join('')+arr(X(-2.6),X(-1.9),Y(off[0]+0.5))+arr(X(-3.4),X(-4.1),Y(off[1]-0.5))+arr(X(-3.4),X(-4.1),Y(off[2]+0.5))}),
   cap:'左右非対称な山（前側が急）を端に入射させた。反射波は左右が反転し（進む向きが逆になるので、前側が急なのは変わらない）、固定端では上下も逆になる（g(x) = −f(−x)）。自由端では上下はそのまま（g(x) = f(−x)）。',src:'振動・波動論 第8回 PDF p.31–32（教科書 式(6.29)–(6.37)、図6.7、例題6.4）を参考に本サイトで計算'}},
 'vw-ft-rect':()=>{const a=plotSVG({id:'vwftA',aria:'幅aの矩形関数',h:200,x0:-3,x1:3,y0:-0.2,y1:1.3,xt:[-2,-1,0,1,2],yt:[0,1],xl:'位置 x（a = 2）',yl:'f(x) / b',series:[{f:x=>Math.abs(x)<=1?1:0,c:'var(--fg1)'}],
   over:(X,Y)=>arr(X(-1)+2,X(1)-2,Y(1.15))+arr(X(1)-2,X(-1)+2,Y(1.15))+`<text x="${X(0)}" y="${Y(1.15)-6}" text-anchor="middle" class="sm">Δx = a</text>`});
  const b=plotSVG({id:'vwftB',aria:'矩形関数のフーリエ変換A(k)',h:220,x0:-10,x1:10,y0:-0.6,y1:2.4,xt:[-10,-5,0,5,10],yt:[0,1,2],xl:'波数 k（a = 2）',yl:'A(k) / b',series:[{f:k=>2*sinc(k),c:'var(--fg2)'}],
   under:(X,Y)=>`<line x1="${X(-10)}" x2="${X(10)}" y1="${Y(0)}" y2="${Y(0)}" class="guide"/>`,
   over:(X,Y)=>`<circle cx="${X(Math.PI)}" cy="${Y(0)}" r="4" class="pt"/>`+arr(X(0)+2,X(Math.PI)-2,Y(2.15))+`<text x="${X(Math.PI/2)}" y="${Y(2.15)-6}" text-anchor="middle" class="sm">Δk = 2π/a</text>`});
  return {svg:a+b,cap:'幅 a の矩形（上）と、そのフーリエ変換 A(k) = 2b sin(ka/2)/k（下）。A(k) が初めて0になる k = 2π/a までを幅 Δk とすると Δx Δk = 2π。a を広げると A(k) は狭くなる。',src:'振動・波動論 第9回 PDF p.19–20（教科書 例題7.2、式(7.15)(7.16)、図7.5–7.6）を参考に本サイトで計算'}},
 'vw-packet':()=>{const dk=1,ka=8,env=x=>(2/Math.PI)*(dk/2)*sinc(dk*x/2);
  return {svg:plotSVG({id:'vwpack',aria:'波数k1からk2までの波を足した波束の形',x0:-25,x1:25,y0:-0.4,y1:0.45,xt:[-20,-10,0,10,20],yt:[-0.3,0,0.3],xl:'位置 x（Δk = 1、k_av = 8）',yl:'f(x)',legB:1,
   series:[{f:x=>env(x)*Math.cos(ka*x),c:'var(--fg1)',label:'波束 f(x)'},{f:env,c:'var(--fg2)',dash:'7 4',label:'形 (2/π) sin(Δk x/2)/x'},{f:x=>-env(x),c:'var(--fg2)',dash:'7 4',label:''}],
   over:(X,Y)=>`<line x1="${X(2*Math.PI)}" x2="${X(2*Math.PI)}" y1="${Y(-0.4)}" y2="${Y(0.45)}" class="guide"/>`+arr(X(0)+2,X(2*Math.PI)-2,Y(0.38))+`<text x="${X(Math.PI)}" y="${Y(0.38)-6}" text-anchor="middle" class="sm">Δx = 2π/Δk</text>`}),
   cap:'波数 k₁ から k₂ までの cos 波を同じ重みで足した波束（式(7.19)）。外側の形（破線）が局在していて、中に波長 2π/k_av の細かい波がある。うなりと違い、遠くでは0に近づく。中心から最初の0までが Δx = 2π/Δk。',src:'振動・波動論 第10回 PDF p.15–16（教科書 式(7.19)、図7.7–7.8）を参考に本サイトで計算'}}
});
