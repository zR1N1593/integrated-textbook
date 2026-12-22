/* 量子論　第7章 3.5 ハイゼンベルク描像（3 項目） */
NODES.push(
{id:'thm-heis',s:'qm',c:7,k:'定理',t:'ハイゼンベルクの運動方程式',sh:'ハイゼンベルク方程式',
 g:'状態を止めて観測量のほうを動かしても期待値は同じ。観測量は dA/dt = [A,H]/(iℏ) に従う。',
 sym:[['cf',R`A(t),H,U(t)`,'観測量・ハミルトニアン・時間発展'],['ck',R`\hbar`,'換算プランク定数']],
 body:R`期待値 $\br{\psi(t)}A\kt{\psi(t)}=\br{\psi}U^\dagger AU\kt{\psi}$ なので、$\cf{A(t)}:=\cf{U(t)^\dagger}\cf{A}\cf{U(t)}$ と定義すれば状態は固定のまま同じ予測が得られる（**ハイゼンベルク描像**。状態を動かすのは**シュレーディンガー描像**）。微分すると

$$\frac{d}{dt}\cf{A(t)}=\frac{1}{i\ck\hbar}\left[\cf{A(t)},\tilde H(t)\right],\qquad \tilde H=U^\dagger HU$$

$H$ が時間によらなければ $\tilde H=H$ で $\dfrac{d\cf A}{dt}=\dfrac{1}{i\ck\hbar}[\cf A,\cf H]$。

古典力学のポアソン括弧による運動方程式 $\dot A=[A,H]_P$ と並べると、**ディラックの対応** $\tfrac{1}{i\hbar}[X,Y]\leftrightarrow[X,Y]_P$ が見える（論理的に導けるものではない）。`,
 proof:[R`$U$ は $i\hbar\dot U=HU$ を満たす（[[thm-schrod]] を $U$ について書いたもの）。随伴をとると $-i\hbar\dot U^\dagger=U^\dagger H$。`,R`$\dfrac{d}{dt}(U^\dagger AU)=\dot U^\dagger AU+U^\dagger A\dot U=-\dfrac1{i\hbar}U^\dagger HAU+\dfrac1{i\hbar}U^\dagger AHU$。`,R`$=\dfrac1{i\hbar}U^\dagger[A,H]U$。間に $UU^\dagger=\mathbb 1$ を挟むと $\dfrac1{i\hbar}[A(t),\tilde H(t)]$。`,R`$H$ が時間によらなければ $U=e^{-iHt/\hbar}$ は $H$ と可換なので $\tilde H=H$。`],
 deps:['thm-schrod','def-comm'],src:[['資料','3.5 講義ノート p.47–48']]},
{id:'ex-heis',s:'qm',c:7,k:'例',t:'ハイゼンベルク方程式を解く：スピンと自由粒子',sh:'ハイゼンベルク方程式の例',
 g:'スピンの歳差も、自由粒子の x(t) = x + pt/m も、演算子の運動方程式から古典力学と同じ形で出てくる。',
 sym:[['cf',R`\sigma_x(t),\sigma_y(t),\hat x(t),\hat p(t)`,'時間変化する観測量'],['ck',R`\omega,m`,'角振動数・質量']],
 body:R`**スピンの歳差**：$H=\frac{\hbar\ck\omega}2\sigma_z$ とする。$[\sigma_x,\sigma_z]=-2i\sigma_y$、$[\sigma_y,\sigma_z]=2i\sigma_x$ から

$$\frac{d\cf{\sigma_x}}{dt}=-\ck\omega\cf{\sigma_y},\qquad \frac{d\cf{\sigma_y}}{dt}=\ck\omega\cf{\sigma_x},\qquad \frac{d\cf{\sigma_z}}{dt}=0$$

$$\cf{\sigma_x}(t)=\sigma_x\cos\ck\omega t-\sigma_y\sin\ck\omega t,\qquad \cf{\sigma_y}(t)=\sigma_y\cos\ck\omega t+\sigma_x\sin\ck\omega t$$

状態 $\kt+$（$\langle\sigma_x\rangle=1$、$\langle\sigma_y\rangle=0$）なら $\langle\sigma_x\rangle(t)=\cos\ck\omega t$、$\langle\sigma_y\rangle(t)=\sin\ck\omega t$。ブロッホ球上の $z$ 軸まわりの回転 [[thm-rotation]] と一致する。

**自由粒子**：$H=\hat p^2/2\ck m$ とすると

$$\frac{d\cf{\hat p}}{dt}=0,\qquad \frac{d\cf{\hat x}}{dt}=\frac{\cf{\hat p}}{\ck m},\qquad \cf{\hat x}(t)=\hat x+\frac{\hat p}{\ck m}t$$

ニュートン力学の等速運動と同じ形になる。ただし $\hat x$ と $\hat p$ は交換しないので、異なる時刻の位置どうしも交換しない：$[\hat x(t),\hat x(0)]=-i\hbar t/\ck m$。ある時刻の位置をいくら正確に決めても、その後の位置はぼやける。

この例は本サイトによる補足。`,
 proof:[R`$\dfrac{d\sigma_x}{dt}=\dfrac1{i\hbar}\cdot\dfrac{\hbar\omega}2[\sigma_x,\sigma_z]=\dfrac{\omega}{2i}(-2i\sigma_y)=-\omega\sigma_y$。$\sigma_y$ も同様。`,R`もう1回微分すると $\ddot\sigma_x=-\omega^2\sigma_x$。単振動の式 [[vw-sho]] なので、$t=0$ の値と微分係数から解が決まる。`,R`自由粒子：$[\hat x,\hat p^2]=[\hat x,\hat p]\hat p+\hat p[\hat x,\hat p]=2i\hbar\hat p$。よって $\dfrac{d\hat x}{dt}=\dfrac1{i\hbar}\cdot\dfrac{2i\hbar\hat p}{2m}=\dfrac{\hat p}m$。`,R`$[\hat x(t),\hat x(0)]=\dfrac tm[\hat p,\hat x]=-\dfrac{i\hbar t}m$。`],
 deps:['thm-heis','thm-rotation','thm-xp'],src:[['本サイト','ハイゼンベルク方程式の具体例として追加']]},
{id:'qm-q7',s:'qm',c:7,k:'演習',t:'確認問題 3.5：ハイゼンベルク描像',sh:'確認問題 3.5',
 g:'保存量の条件と、調和振動子の運動方程式。',
 sym:[],
 body:R`本サイトで作った確認問題（資料にはない）。

**(1)** $H$ が時間によらないとき、$[A,H]=0$ なら $\langle A\rangle$ はどんな状態でも時間変化しないことを示せ。

**(2)** $H=\dfrac{\hat p^2}{2m}+\dfrac12m\omega^2\hat x^2$ について $\hat x$ と $\hat p$ の運動方程式を求め、$\hat x(t)$ を求めよ。

**(3)** (2) の $\langle\hat x\rangle$ が、古典的な単振動 [[vw-sho]] と同じ式に従うことを確かめよ。`,
 proof:[R`(1) $\frac{dA}{dt}=\frac1{i\hbar}[A,H]=0$ なので $A(t)=A$。状態は動かないので $\langle A\rangle$ も一定。このような $A$ を保存量という。$A=H$ とすればエネルギーの保存になる。`,R`(2) $[\hat x,H]=\frac1{2m}[\hat x,\hat p^2]=\frac{i\hbar\hat p}m$ から $\dot{\hat x}=\frac{\hat p}m$。$[\hat p,H]=\frac{m\omega^2}2[\hat p,\hat x^2]=-i\hbar m\omega^2\hat x$ から $\dot{\hat p}=-m\omega^2\hat x$。`,R`$\ddot{\hat x}=-\omega^2\hat x$ なので $\hat x(t)=\hat x\cos\omega t+\dfrac{\hat p}{m\omega}\sin\omega t$。`,R`(3) 期待値をとると $\langle\hat x\rangle(t)=\langle\hat x\rangle\cos\omega t+\frac{\langle\hat p\rangle}{m\omega}\sin\omega t$。初期位置 $x_0=\langle\hat x\rangle$、初速度 $v_0=\langle\hat p\rangle/m$ の古典的な単振動と同じ。`],
 deps:['thm-heis','ex-heis'],src:[['本サイト','自作の確認問題と解答']]}
);
