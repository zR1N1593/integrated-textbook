/* 構造化学　第2章 2 古典的な波動（4 項目） */
NODES.push(
{id:'sc-wave-eq',s:'sc',c:2,k:'定理',t:'古典的な波動方程式',sh:'波動方程式',
 g:'張った弦の小さな振動は、位置の2階微分と時間の2階微分が比例する方程式に従う。',
 sym:[['cv',R`u(x,t)`,'弦の変位'],['ck',R`T,\rho,v`,'張力・線密度・波の速さ']],
 body:R`弦の微小部分に運動方程式 $F=ma$ を立てる。変位が小さいとき $\sin\theta\simeq\tan\theta=\partial u/\partial x$ とでき、

$$\frac{\partial^2\cv u}{\partial x^2}=\frac{1}{\ck v^2}\frac{\partial^2\cv u}{\partial t^2},\qquad \ck v=\sqrt{\ck T/\ck\rho}$$

が得られる。自然長0のばねでつながった質点の列として弦をモデル化しても、同じ方程式になる。正弦進行波 $u=A\sin 2\pi\nu(t-x/v)$ はこの方程式を満たす。

**質点列モデルでの導出**（§2.1.2）：弦を、間隔 $\Delta x$ で並んだ質量 $m=\ck\rho\Delta x$ の質点が自然長0のばね（ばね定数 $k$）でつながったものと考える。張力は $T=k\Delta x$。位置 $x$ の質点について、右隣との変位の差を $\Delta u_1=u(x+\Delta x,t)-u(x,t)$、左隣との差を $\Delta u_2=u(x,t)-u(x-\Delta x,t)$ とする。右のばねの力の大きさは $|T_1|=k\sqrt{\Delta u_1^2+\Delta x^2}$ で、その垂直成分は $|T_1|\cdot\Delta u_1/\sqrt{\Delta u_1^2+\Delta x^2}=k\Delta u_1$（自然長0なので長さがそのまま力に比例し、平方根が消える）。左も同様なので

$$F_\perp=k\Delta u_1-k\Delta u_2=\ck T\frac{\Delta u_1}{\Delta x}-\ck T\frac{\Delta u_2}{\Delta x}\quad(2.9)$$

（水平成分は左右で打ち消し合い $F_\parallel=0$）。$\Delta u_1/\Delta x$、$\Delta u_2/\Delta x$ は、それぞれ隣り合う2質点を結ぶ直線の傾きで、$\Delta x$ が波長より十分小さければ中間点 $x+\Delta x/2$ と $x-\Delta x/2$ での傾き $\partial u/\partial x$ で置き換えられる（式(2.10)）。運動方程式 $m\,\partial^2u/\partial t^2=F_\perp$（式(2.11)）の両辺を $T\Delta x$ で割ると

$$\frac{1}{\Delta x}\left[\left(\frac{\partial u}{\partial x}\right)_{x+\Delta x/2}-\left(\frac{\partial u}{\partial x}\right)_{x-\Delta x/2}\right]=\frac{\ck\rho}{\ck T}\frac{\partial^2u}{\partial t^2}$$

左辺は「傾きの差 ÷ 間隔」、つまり傾きの変化率。$\Delta x\to0$ の極限でこれは2階微分 $\partial^2u/\partial x^2$ になり、$v^2=T/\rho$ の波動方程式（式(2.6)）が得られる。隣どうしの力の **差** が、曲がり具合（2階微分）として現れるのがポイント。

::cite 出典：『構造化学2026 配布資料』PDF p.21–23（§2.1.2、式(2.7)–(2.11)、図2.2）。記号 $\Delta u_1,\Delta u_2$ は資料と同じ定義。`,
 proof:[R`微小区間に働く垂直方向の力 $F_\perp\simeq T\left[(\partial u/\partial x)_{x+dx/2}-(\partial u/\partial x)_{x-dx/2}\right]=T\frac{\partial^2u}{\partial x^2}dx$。`,R`質量 $\rho\,dx$、加速度 $\partial^2u/\partial t^2$ で運動方程式を立てる。`,R`両辺を $T\,dx$ で割れば波動方程式。`],
 src:[['資料','2.1.1–2.1.2 配布資料 p.18–23（式(2.6)–(2.11)、図2.1–2.2）']]},
{id:'sc-sepvar',s:'sc',c:2,k:'概念',t:'変数分離と2階線形微分方程式',sh:'変数分離',
 g:'u(x,t) = f(x)g(t) と積に分けると、偏微分方程式が1変数の常微分方程式2本になる。波になるのは分離定数が負のときだけ。',
 sym:[['cf',R`f(x),g(t)`,'1変数の関数'],['ck',R`k=-\alpha^2`,'分離定数']],
 body:R`$\cv u=\cf{f(x)}\cf{g(t)}$ を代入して両辺を $u$ で割ると、左辺は $x$ だけ、右辺は $t$ だけの関数になる。どんな $x,t$ でも等しいので両辺は定数 $\ck k$：

$$\frac{d^2\cf f}{dx^2}-\ck k\,\cf f=0,\qquad \frac{d^2\cf g}{dt^2}-\ck k\ck v^2\cf g=0$$

定係数2階線形方程式は特性方程式の判別式で解が分かれる。$k=0$ は1次式、$k>0$ は指数関数で、いずれも波にならない。$\ck k=-\ck\alpha^2<0$ のときだけ振動解

$$\cf{f(x)}=A e^{+i\ck\alpha x}+Be^{-i\ck\alpha x}$$

が得られる。この考え方は膜（[[sc-membrane]]）や3次元の問題（[[sc-separable]]）でも繰り返し使う。`,
 deps:['sc-wave-eq'],src:[['資料','2.1.3 配布資料 p.22–25']]},
{id:'sc-string',s:'sc',c:2,k:'例',t:'両端を固定した弦',sh:'両端固定の弦',
 g:'両端で変位0という境界条件から、波形は sin(nπx/l) だけが許される。n − 1 個の節をもつ定常波。',
 sym:[['cv',R`x,t`,'位置・時間'],['ck',R`l,n`,'弦の長さ・自然数'],['ce',R`f_n,\ \omega_n`,'定常波の波形・角振動数']],
 body:R`境界条件 $u(0,t)=u(l,t)=0$ を [[sc-sepvar]] の一般解に課すと $B=-A$、$\sin(\alpha l)=0$ より $\alpha l=n\pi$：

$$\ce{f_n(x)}=\sin\frac{\ck n\pi \cv x}{\ck l},\qquad \ce{g_n(t)}=a_n\cos(\ce{\omega_n}\cv t-\phi_n),\quad \ce{\omega_n}=\frac{\ck n\pi v}{\ck l}$$

$n=0$ は振動なし、$-n$ は波形の上下反転で同じ定常波なので、$\ck n$ は自然数だけを考えればよい。$f_n$ は $n-1$ 個の節をもつ。

同じ「境界条件で量子数が生まれる」構造が [[sc-box1d]] で現れる。`,
 deps:['sc-sepvar'],src:[['資料','2.2 配布資料 p.26–27（図2.4）']]},
{id:'sc-membrane',s:'sc',c:2,k:'例',t:'4辺を固定した2次元の膜',sh:'2次元の膜',
 g:'変数分離を2回くり返すと、膜の振動は2つの整数 n, m で番号づけられる定常波の積になる。',
 sym:[['cv',R`x,y,t`,'位置・時間'],['ck',R`a,b,n,m`,'辺の長さ・自然数'],['ce',R`\omega_{n,m}`,'角振動数']],
 body:R`$$\frac{\partial^2u}{\partial x^2}+\frac{\partial^2u}{\partial y^2}=\frac1{v^2}\frac{\partial^2u}{\partial t^2}$$

を $u=X(x)Y(y)g(t)$ と分離し、4辺固定の境界条件を課すと

$$\cv u=a_{n,m}\sin\frac{\ck n\pi \cv x}{\ck a}\sin\frac{\ck m\pi \cv y}{\ck b}\cos(\ce{\omega_{n,m}}t-\phi_{n,m}),\qquad \ce{\omega_{n,m}}=\pi v\sqrt{\frac{\ck n^2}{\ck a^2}+\frac{\ck m^2}{\ck b^2}}$$

$x$ 方向に $n-1$ 個、$y$ 方向に $m-1$ 個の節をもつ。変数が増えても分離をくり返せば1次元の問題に帰着する。3次元の箱 [[sc-box3d]] はこの量子版。`,
 deps:['sc-string'],src:[['資料','2.3 配布資料 p.27–31（図2.5–2.7）']]}
);
