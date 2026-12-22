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

が得られる。この考え方は膜（[[sc-membrane]]）や3次元の問題（[[sc-separable]]）でも繰り返し使う。

**定在波と進行波の関係**：$\sin\alpha x\cos\omega t$ のような「位置だけの関数×時間だけの関数」は、右向きと左向きの進行波の和になっている。

$$\sin\alpha x\cos\omega t=\frac12\left[\sin(\alpha x-\omega t)+\sin(\alpha x+\omega t)\right]$$

$\sin(\alpha x-\omega t)=\sin\alpha(x-vt)$ は、$t$ が増えると形を保ったまま $+x$ 向きに速さ $v=\omega/\alpha$ でずれていく。変数分離の解を足し合わせれば進行波も表せるので、分離した形だけを考えても一般性は失われない。`,
 proof:[R`$u=f(x)g(t)$ を波動方程式に代入すると $f''g=\dfrac1{v^2}fg''$。両辺を $fg$ で割ると $\dfrac{f''}f=\dfrac1{v^2}\dfrac{g''}g$。左辺は $x$ だけ、右辺は $t$ だけなので、どちらも定数 $k$。`,R`$f=e^{px}$ とおくと $p^2=k$。$k>0$ なら $f=Ae^{\sqrt kx}+Be^{-\sqrt kx}$、$k=0$ なら重解で $f=A+Bx$、$k<0$ なら $f=Ae^{i\alpha x}+Be^{-i\alpha x}$（$k=-\alpha^2$）。`,R`$k=0$ で $f(0)=f(l)=0$ を課すと $A=0$、$B=0$。まったく動かない解しかない。`,R`$k>0$ では $A+B=0$ と $A(e^{\sqrt kl}-e^{-\sqrt kl})=0$ から $A=B=0$。時間の部分も $e^{\pm\sqrt kvt}$ で、振動しない。`,R`$k<0$ なら時間の式は $g''=-\alpha^2v^2g$ となり、角振動数 $\omega=\alpha v$ の単振動になる。`],
 deps:['sc-wave-eq'],src:[['資料','2.1.3 配布資料 p.22–25']]},
{id:'sc-string',s:'sc',c:2,k:'例',t:'両端を固定した弦',sh:'両端固定の弦',
 g:'両端で変位0という境界条件から、波形は sin(nπx/l) だけが許される。n − 1 個の節をもつ定常波。',
 sym:[['cv',R`x,t`,'位置・時間'],['ck',R`l,n`,'弦の長さ・自然数'],['ce',R`f_n,\ \omega_n`,'定常波の波形・角振動数']],
 body:R`境界条件 $u(0,t)=u(l,t)=0$ を [[sc-sepvar]] の一般解に課すと $B=-A$、$\sin(\alpha l)=0$ より $\alpha l=n\pi$：

$$\ce{f_n(x)}=\sin\frac{\ck n\pi \cv x}{\ck l},\qquad \ce{g_n(t)}=a_n\cos(\ce{\omega_n}\cv t-\phi_n),\quad \ce{\omega_n}=\frac{\ck n\pi v}{\ck l}$$

$n=0$ は振動なし、$-n$ は波形の上下反転で同じ定常波なので、$\ck n$ は自然数だけを考えればよい。$f_n$ は $n-1$ 個の節をもつ。

同じ「境界条件で量子数が生まれる」構造が [[sc-box1d]] で現れる。`,
 proof:[R`$f(0)=A+B=0$ から $B=-A$、$f(x)=A(e^{i\alpha x}-e^{-i\alpha x})=2iA\sin\alpha x$。`,R`$f(l)=2iA\sin\alpha l=0$ で $A\ne0$ なので $\alpha l=n\pi$。`,R`$\omega_n=\alpha_nv=\dfrac{n\pi v}l$。波長は $\lambda_n=\dfrac{2\pi}{\alpha_n}=\dfrac{2l}n$、つまり弦の長さが半波長の $n$ 倍。`,R`節（両端を除く）は $\dfrac{n\pi x}l=\pi,2\pi,\dots,(n-1)\pi$ の $n-1$ か所。`],
 deps:['sc-sepvar'],src:[['資料','2.2 配布資料 p.26–27（図2.4）']]},
{id:'sc-membrane',s:'sc',c:2,k:'例',t:'4辺を固定した2次元の膜',sh:'2次元の膜',
 g:'変数分離を2回くり返すと、膜の振動は2つの整数 n, m で番号づけられる定常波の積になる。',
 sym:[['cv',R`x,y,t`,'位置・時間'],['ck',R`a,b,n,m`,'辺の長さ・自然数'],['ce',R`\omega_{n,m}`,'角振動数']],
 body:R`$$\frac{\partial^2u}{\partial x^2}+\frac{\partial^2u}{\partial y^2}=\frac1{v^2}\frac{\partial^2u}{\partial t^2}$$

を $u=X(x)Y(y)g(t)$ と分離し、4辺固定の境界条件を課すと

$$\cv u=a_{n,m}\sin\frac{\ck n\pi \cv x}{\ck a}\sin\frac{\ck m\pi \cv y}{\ck b}\cos(\ce{\omega_{n,m}}t-\phi_{n,m}),\qquad \ce{\omega_{n,m}}=\pi v\sqrt{\frac{\ck n^2}{\ck a^2}+\frac{\ck m^2}{\ck b^2}}$$

$x$ 方向に $n-1$ 個、$y$ 方向に $m-1$ 個の節をもつ。変数が増えても分離をくり返せば1次元の問題に帰着する。3次元の箱 [[sc-box3d]] はこの量子版。

**正方形の膜の縮重**（$a=b$、本サイトによる補足）：$(n,m)=(1,2)$ と $(2,1)$ は、振動の形が違うのに角振動数が等しい。このように違う状態が同じ値をもつことを、量子論では **縮重** と呼ぶ。対称性が高いほど縮重が増えるのは、膜でも立方体の箱（[[sc-box3d]]）でも同じである。`,
 proof:[R`$u=F(x,y)g(t)$ と分けると $\dfrac1F\left(\dfrac{\partial^2F}{\partial x^2}+\dfrac{\partial^2F}{\partial y^2}\right)=\dfrac1{v^2}\dfrac{g''}g=-\kappa^2$。`,R`さらに $F=X(x)Y(y)$ とすると $\dfrac{X''}X=-\kappa^2-\dfrac{Y''}Y$。左辺は $x$ だけ、右辺は $y$ だけなので定数 $-p^2$。よって $X''=-p^2X$、$Y''=-q^2Y$、$p^2+q^2=\kappa^2$。`,R`4辺固定の条件は弦と同じなので $p=\dfrac{n\pi}a$、$q=\dfrac{m\pi}b$。`,R`時間の部分は $\omega=\kappa v=v\sqrt{p^2+q^2}=\pi v\sqrt{\dfrac{n^2}{a^2}+\dfrac{m^2}{b^2}}$。`],
 deps:['sc-string'],src:[['資料','2.3 配布資料 p.27–31（図2.5–2.7）']]},
{id:'sc-q2',s:'sc',c:2,k:'演習',t:'確認問題 2：弦と膜の定常波',sh:'確認問題 2',
 g:'波動方程式の解の確認、節の位置、弦と膜の振動数の並び方の違い。',
 sym:[],
 body:R`本サイトで作った確認問題（資料にはない）。

**(1)** $u=A\sin\left(\frac{3\pi x}l\right)\cos\omega t$ が波動方程式を満たすように $\omega$ を定め、節の位置（両端を除く）を求めよ。

**(2)** 長さ 0.65 m、線密度 $4.0\times10^{-4}$ kg/m の弦を 70 N で張る。最も低い振動数を求めよ。

**(3)** 正方形の膜（$a=b$）の振動数を、最も低いもの $\nu_{1,1}$ を1とした比で低いほうから5つ書け。弦の場合とどこが違うか。`,
 proof:[R`(1) $\dfrac{\partial^2u}{\partial x^2}=-\dfrac{9\pi^2}{l^2}u$、$\dfrac1{v^2}\dfrac{\partial^2u}{\partial t^2}=-\dfrac{\omega^2}{v^2}u$ から $\omega=\dfrac{3\pi v}l$。節は $x=\dfrac l3,\dfrac{2l}3$。`,R`(2) $v=\sqrt{70/4.0\times10^{-4}}=418$ m/s。$\nu_1=\dfrac v{2l}=322$ Hz。`,R`(3) 振動数は $\sqrt{n^2+m^2}$ に比例する。$(1,1)$ が $\sqrt2$、$(1,2),(2,1)$ が $\sqrt5$、$(2,2)$ が $\sqrt8$、$(1,3),(3,1)$ が $\sqrt{10}$、$(2,3),(3,2)$ が $\sqrt{13}$。比は $1:1.58:2:2.24:2.55$。`,R`弦の比 $1:2:3:\cdots$ と違って整数倍にならない。太鼓の音の高さがはっきりしないのはこのため。`],
 deps:['sc-string','sc-membrane'],src:[['本サイト','自作の確認問題と解答']]}
);
