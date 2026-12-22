/* 構造化学　第3章 3.1–3.4 シュレーディンガー方程式（3 項目） */
NODES.push(
{id:'sc-tise',s:'sc',c:3,k:'定理',t:'時間に依存しないシュレーディンガー方程式',sh:'シュレーディンガー方程式',
 g:'古典的な波動方程式の波長を、ド・ブロイの関係で運動量に、さらにエネルギーに置き換えると得られる。Ĥψ = Eψ の固有値問題。',
 sym:[['cv',R`\psi(x)`,'波動関数'],['cf',R`\hat H,\ U(x)`,'ハミルトニアン・ポテンシャル'],['ck',R`\hbar,m`,'定数・質量'],['ce',R`E`,'エネルギー固有値']],
 body:R`時間に依存しない波動方程式 $f''+(2\pi/\lambda)^2f=0$（[[sc-sepvar]]）に $\lambda=h/p$（[[sc-debroglie]]）を入れ、$p^2=2m\{E-U(x)\}$ と置き換えると

$$-\frac{\ck\hbar^2}{2\ck m}\frac{d^2\cv\psi}{dx^2}+\cf{U(x)}\cv\psi=\ce{E}\cv\psi\qquad\Longleftrightarrow\qquad \cf{\hat H}\cv\psi=\ce E\cv\psi$$

方程式を解くとは、ハミルトニアン $\cf{\hat H}=-\frac{\hbar^2}{2m}\frac{d^2}{dx^2}+U(x)$ の**固有関数** $\psi$ と**固有値** $E$ を求めること。固有値が系のエネルギーになる。

量子論の講義ではこれがエネルギー固有状態 $\kt{E_i}$ を決める方程式にあたる（[[thm-solution]]）。`,
 deps:['sc-debroglie','sc-sepvar'],same:['thm-solution'],src:[['資料','3.1–3.3 配布資料 p.32–34']]},
{id:'sc-operators',s:'sc',c:3,k:'定義',t:'位置演算子と運動量演算子',sh:'位置・運動量演算子',
 g:'エネルギーの式の p を −iℏ ∂/∂x に置き換えるとハミルトニアンになる。符号はド・ブロイ波の運動量が +p になるように選ぶ。',
 sym:[['cf',R`\hat q,\ \hat p,\ \hat H`,'演算子'],['ck',R`\hbar`,'定数'],['cv',R`q_i`,'座標']],
 body:R`古典的なエネルギー $E=p^2/2m+U(x)$ の位置と運動量を演算子で置き換える。

$$\cf{\hat q_i}=\cv{q_i}\times,\qquad \cf{\hat p_i}=-i\ck\hbar\frac{\partial}{\partial \cv{q_i}}\qquad\Longrightarrow\qquad \cf{\hat H}=\frac{\cf{\hat p}^2}{2m}+U(x)=-\frac{\hbar^2}{2m}\frac{d^2}{dx^2}+U(x)$$

符号を $+i\hbar$ にしても $\hat p^2$ は同じだが、$+x$ 向きに進むド・ブロイ波 $Ae^{i(p/\hbar)(x-vt)}$（$p>0$）に作用させたとき固有値が $+p$ になるよう $-i\hbar$ を選ぶ。

（資料の式(3.12)は波を $e^{i\alpha(x+vt)}$ と書いているが、$\alpha>0$ のこの波は $-x$ 向きに進む。運動量の向きと波の進む向きがそろうように、本サイトでは $x-vt$ に直した。$x$ で微分する計算と結論は変わらない。）

量子論の講義の位置演算子 [[def-position]] と同じもので、$[\hat x,\hat p]=i\hbar$（[[thm-xp]]）の出どころでもある。`,
 deps:['sc-tise'],same:['def-position'],src:[['資料','3.3 配布資料 p.34–35']]},
{id:'sc-born',s:'sc',c:3,k:'定義',t:'ボルンの解釈と波動関数の規格化',sh:'ボルンの解釈',
 g:'|ψ(x)|² dx が x〜x+dx に粒子を見つける確率。|ψ|² は確率ではなく確率密度で、全空間で積分すると1。',
 sym:[['cv',R`\psi(x)`,'波動関数'],['ce',R`|\psi(x)|^2`,'確率密度']],
 body:R`**ボルンの解釈**：波動関数の大きさの2乗は粒子を見いだす確率密度に比例する。$c\psi$ も解になる任意性を、規格化で取り除く。

$$\int_{-\infty}^{\infty}\cv\psi^*(x)\,\cv\psi(x)\,dx=\int|\cv\psi|^2dx=1$$

波動関数に求められる性質：

- 連続でなめらか（2階微分が定義できる）
- 有限（規格化できる）
- 1価（1点で確率が1つに決まる）

量子論の講義ではこれが規格化 $\ip{\psi}{\psi}=1$（[[ax-1]]）とボルン則（[[ax-2]]）を位置の測定に当てはめたものにあたる。`,
 deps:['sc-tise'],same:['ax-2','ax-1'],src:[['資料','3.4 配布資料 p.35–38（図3.1）']]}
);
