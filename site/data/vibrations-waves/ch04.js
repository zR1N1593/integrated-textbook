/* 振動・波動論　第4章 4 弦の振動とフーリエ級数（11 項目） */
NODES.push(
{id:'vw-string-eq',s:'vw',c:4,k:'定理',t:'弦の運動方程式（波動方程式）の導出',sh:'弦の波動方程式',
 g:'張力 T、線密度 σ の弦の小さな横振動は ∂²u/∂t² = v² ∂²u/∂x²、v² = T/σ に従う。おもりの番号 n が連続な位置 x に置き換わった形。',
 sym:[['cv',R`u(x,t)`,'弦の変位'],['ck',R`T`,'張力'],['ck',R`\sigma`,'線密度（kg/m）'],['ck',R`v=\sqrt{T/\sigma}`,'波の速さ']],
 body:R`**直感**：$N$ 個のおもりの鎖で $N\to\infty$ にしたものが弦。対応は $x_n(t)\Leftrightarrow u(x,t)$、$n\Leftrightarrow x$、$t\Leftrightarrow t$（式(4.1)）。

**仮定**：(1) 変位は十分小さく、弦の微小部分は上下にだけ動く。(2) 弦の傾き $\theta$ は1に比べて小さい（$\cos\theta\approx1$、$\sin\theta\approx\tan\theta\approx\theta$）。

**導出**：$x$ から $x+\Delta x$ の微小部分（質量 $\Delta m=\sigma\Delta x$）に、右端で張力 $T$（角 $\theta$）、左端で $T'$（角 $\theta'$）がはたらく（図4.2）。

$$\begin{aligned}\text{左右}:&\ 0=T\cos\theta-T'\cos\theta'\ \Rightarrow\ T=T'\\ \text{上下}:&\ \Delta m\,\frac{\partial^2u}{\partial t^2}=T\sin\theta-T'\sin\theta'\approx T(\theta-\theta')\end{aligned}$$

傾きは $\tan\theta=\dfrac{\partial u(x+\Delta x,t)}{\partial x}$、$\tan\theta'=\dfrac{\partial u(x,t)}{\partial x}$。テイラー展開で

$$T(\theta-\theta')\approx T\left[\frac{\partial u(x+\Delta x,t)}{\partial x}-\frac{\partial u(x,t)}{\partial x}\right]\approx T\frac{\partial^2u}{\partial x^2}\Delta x$$

両辺を $\Delta x$ で割り、$v^2=T/\sigma$ とおくと

$$\frac{\partial^2\cv u}{\partial t^2}=\ck v^2\frac{\partial^2\cv u}{\partial x^2}\qquad(4.9)$$

これを **波動方程式** という。$\partial/\partial t$ は **偏微分**（$x$ を止めたまま $t$ で微分する）。

**単位の確認**：$\sigma$ は単位長さあたりの質量なので単位は kg/m。$T/\sigma$ の単位は $\mathrm{N}/(\mathrm{kg/m})=\mathrm{m^2/s^2}$ で、$v$ は速さになる。（スライド p.15 では $\sigma$ の単位が「[N/m]」と書かれているが、kg/m の誤記と読んだ。）

**モードを仮定**：$u(x,t)=A(x)\cos(\omega t+\phi)$（式(4.10)）を代入すると

$$v^2\frac{d^2A}{dx^2}=-\omega^2A(x)\qquad(4.11)$$

$x$ についての単振動と同じ形。続きは [[vw-string-modes]]。構造化学での同じ導出は [[sc-wave-eq]]。

::cite 出典：振動・波動論 第4回 PDF p.13–16（教科書 pp.60–64、式(4.1)–(4.11)、図4.1–4.2）。`,
 deps:['vw-chain'],same:['sc-wave-eq'],src:[['資料','第4回 PDF p.13–16（教科書 pp.60–64、式(4.1)–(4.11)）']]},
{id:'vw-string-modes',s:'vw',c:4,k:'定理',t:'両端固定の弦のモードと高調波',sh:'弦のモード',
 g:'両端固定の弦のモードは sin(mπx/L)、角振動数は ωₘ = vmπ/L（m = 1, 2, …、上限なし）。分散関係 ω = vp は境界条件によらない。',
 sym:[['ck',R`p_m=m\pi/L`,'波数'],['ck',R`\lambda_m=2L/m`,'波長'],['ce',R`\omega_m=vp_m`,'固有角振動数']],
 body:R`**解の形**：(4.11) は単振動と同じ形なので $A(x)=A\sin(px+\theta)$（式(4.12)）。代入すると

$$\omega^2=v^2p^2\quad\Longrightarrow\quad \omega=vp\qquad\text{（波動方程式の分散関係）}$$

**境界条件**（両端固定）：$u(0,t)=0$、$u(L,t)=0$（式(4.14)）。どの $t$ でも成り立つので $A(0)=A(L)=0$。

- $A(0)=A\sin\theta=0$ から $\theta=0$（$\theta=\pi$ でも符号が変わるだけ）。
- $A(L)=A\sin pL=0$、$A\ne0$ から $pL=m\pi$。

$$p_m=\frac{m\pi}{L}\quad(m=1,2,3,\dots)\qquad(4.17)$$

$N$ 自由度と違い、**$m$ に上限がない**（自由度が無限大）。

$$A_m(x)=A_m\sin\frac{m\pi}{L}x\ \ (4.18),\qquad \omega_m=v\frac{m\pi}{L},\qquad u_m(x,t)=A_m\sin\frac{m\pi}{L}x\,\cos\!\left(v\frac{m\pi}{L}t+\phi\right)$$

**波長・周期**：$\lambda_m=\dfrac{2\pi}{p_m}=\dfrac{2L}{m}$（式(4.19)）、$\nu_m=\omega_m/2\pi$、$T_m=2\pi/\omega_m$。

$$p_m=mp_1,\qquad \lambda_m=\frac{\lambda_1}{m},\qquad \omega_m=m\omega_1\qquad(4.21),(4.23)$$

$\omega_2,\omega_3,\dots$ を **高調波**（$\omega_2$ は倍音、$\omega_3$ は3倍音）という。$\omega_m=\sqrt{T/\sigma}\,m\pi/L$ なので、張力を上げると高くなり、弦を太く（重く）すると低くなる。

::fig vw-string

**例題4.2（数値の目安）**：ヴァイオリンの G 線（196 Hz）を、線密度 0.01 g/cm（= $10^{-3}$ kg/m）、長さ 50 cm と仮定する。$\omega_1=v\pi/L$ から $T=\sigma(\omega_1L/\pi)^2=\sigma(2\nu L)^2=10^{-3}\times196^2\approx38$ N。$\omega=2\pi\nu$ の換算に注意。

**つながり**：量子力学の箱の中の粒子（[[sc-box1d]]）も同じ境界条件で $\sin(n\pi x/L)$ になる。違いは、弦では $\omega\propto p$、粒子では $E\propto p^2$（[[sc-string]]）。

::cite 出典：振動・波動論 第4回 PDF p.17–21（教科書 pp.64–69、式(4.12)–(4.23)、例題4.2）。図は本サイトで作成。`,
 deps:['vw-string-eq'],same:['sc-string'],src:[['資料','第4回 PDF p.17–21（教科書 pp.64–69、式(4.12)–(4.23)、例題4.2）']]},
{id:'vw-string-ivp',s:'vw',c:4,k:'定理',t:'初期値問題と直交関係：係数を積分で取り出す',sh:'弦の初期値問題',
 g:'一般解はモードの重ね合わせ。静止した形 f(x) から始めると φₙ = 0、係数は Aₙ = (2/L)∫₀ᴸ f(x) sin pₙx dx（sin の直交関係を使う）。',
 sym:[['cf',R`f(x)`,'初期の形'],['ck',R`A_n`,'各モードの振幅']],
 body:R`**一般解**：$N$ 自由度と同じく、モードの重ね合わせ

$$u(x,t)=\sum_{m=1}^{\infty}A_m\sin p_mx\,\cos(\omega_mt+\phi_m)\qquad(4.27)$$

**初期条件**：$t=0$ で弦が $f(x)$ の形で静止しているとする。

$$u(x,0)=\cf f(x),\qquad \left.\frac{\partial u}{\partial t}\right|_{t=0}=0\qquad(4.28)$$

2つ目から $-\sum_m A_m\omega_m\sin p_mx\,\sin\phi_m=0$ が $0\le x\le L$ のすべての $x$ で成り立つので $\phi_1=\phi_2=\cdots=0$（式(4.29)）。1つ目から

$$A_1\sin p_1x+A_2\sin p_2x+A_3\sin p_3x+\cdots=f(x)\qquad(4.30)$$

**係数の決め方**：両辺に $\sin p_nx$ を掛けて $0$ から $L$ まで積分する。次の **直交関係** を使う（証明は [[vw-ex4-1]]）。

$$\frac2L\int_0^L\sin p_mx\,\sin p_nx\,dx=\begin{cases}1&(m=n)\\0&(m\ne n)\end{cases}\qquad(4.33)$$

左辺は $\sum_mA_m\int_0^L\sin p_mx\sin p_nx\,dx=\dfrac L2A_n$ だけが残るので

$$A_n=\frac2L\int_0^L f(x)\sin p_nx\,dx,\qquad u(x,t)=\sum_{n=1}^{\infty}A_n\sin p_nx\cos\omega_nt$$

（スライド p.25 では和が $n=0$ から書かれているが、$\sin p_0x=0$ なので $n=1$ からと同じ。）

**つながり**：量子力学で波動関数を固有関数で展開し、係数を内積で取り出す手順（[[sc-eigen]]）と同じ構造。

::cite 出典：振動・波動論 第4回 PDF p.22–25（教科書 pp.70–71、式(4.27)–(4.33)）。第5回 PDF p.12–13 で同じ証明を復習している。`,
 deps:['vw-string-modes'],same:['sc-eigen'],src:[['資料','第4回 PDF p.22–25、第5回 PDF p.12–13（教科書 pp.70–71、式(4.27)–(4.33)）']]},
{id:'vw-fourier-series',s:'vw',c:4,k:'定理',t:'フーリエ級数：関数を三角関数で展開する',sh:'フーリエ級数',
 g:'f(x) を sin pₙx の無限級数で表すのがフーリエ展開。sin の集合は直交関数系で、両端で0になる関数をすべて表せる完全系。',
 sym:[['cf',R`f(x)`,'展開する関数'],['ck',R`A_n`,'フーリエ係数'],['ck',R`(f,g)`,'関数の内積']],
 body:R`**定義**：(4.30) のように $f(x)$ を三角関数の無限級数で表すことを **フーリエ展開**、その級数を **フーリエ級数** という。テイラー展開 $f=C_0+C_1x+C_2x^2+\cdots$ の $x^n$ の代わりに $\sin p_nx$ を使っている。

**なぜ展開できるはずか**：(4.30) はニュートン力学の初期値問題そのもの。初期値問題はいつでも解けるはずなので、両端で0になる任意の $f(x)$ は $\sin p_nx$ で展開できるはず、と考えられる。

**例題4.3（三角形の初期形）**：弦の中央を高さ $a$ まで持ち上げて離す。

$$f(x)=\begin{cases}\dfrac{2a}{L}x&(0\le x\le L/2)\\[2mm]\dfrac{2a}{L}(L-x)&(L/2\le x\le L)\end{cases}\qquad(4.34)$$

$A_n=\dfrac{8a}{n^2\pi^2}\sin\dfrac{n\pi}{2}$ となり、$A_1=\frac{8a}{\pi^2}$、$A_2=0$、$A_3=-\frac{8a}{9\pi^2}$、…。

$$\begin{aligned}u(x,t)=\ &\frac{8a}{\pi^2}\sin p_1x\cos\omega_1t-\frac{8a}{9\pi^2}\sin p_3x\cos\omega_3t\\&+\frac{8a}{25\pi^2}\sin p_5x\cos\omega_5t-\cdots\quad(4.35)\end{aligned}$$

偶数番目が0なのは、$f$ が中央に対して対称で、偶数番目のモードは中央に対して反対称だから。

::fig vw-fourier

**補足（$A_n$ の途中計算）**：対称性から $A_n=\dfrac4L\displaystyle\int_0^{L/2}\frac{2a}{L}x\sin\frac{n\pi x}{L}dx$（$n$ 奇数）。部分積分で $\displaystyle\int_0^{L/2}x\sin\frac{n\pi x}{L}dx=\left(\frac{L}{n\pi}\right)^2\sin\frac{n\pi}{2}$（$n$ 奇数では $\cos\frac{n\pi}2=0$）。よって $A_n=\dfrac{8a}{L^2}\dfrac{L^2}{n^2\pi^2}\sin\dfrac{n\pi}2$。

**抽象的な意味**：3次元ベクトルは $\vec a=A_1\vec e_1+A_2\vec e_2+A_3\vec e_3$（式(4.37)）、係数は内積 $A_i=\vec a\cdot\vec e_i$。関数では無限個の基底が必要で、**無限次元空間での展開** とみなせる。

$$(f,g)=\frac2L\int_0^Lf(x)g(x)\,dx\qquad(4.40)$$

を内積とみなすと、$\sin\frac{m\pi x}{L}$ と $\sin\frac{n\pi x}{L}$（$m\ne n$）は直交している。$\{\sin p_nx\}$ を **直交関数系**、両端で0の任意の関数を表せることから **完全系** という。

::cite 出典：振動・波動論 第5回 PDF p.11–17（教科書 pp.70–75、式(4.30)–(4.40)、図4.5、例題4.3）。部分和の図は本サイトで計算して作成。`,
 deps:['vw-string-ivp'],src:[['資料','第5回 PDF p.11–17（教科書 pp.70–75、式(4.34)–(4.40)、例題4.3）']]},
{id:'vw-free-end',s:'vw',c:4,k:'定理',t:'自由端の弦：cos のモードと m = 0',sh:'自由端',
 g:'端の傾きが0（自由端）だとモードは cos(mπx/L)。m = 0（全体の平行移動）が加わる。展開は cos のフーリエ級数で B₀ = (1/L)∫g dx。',
 sym:[['ck',R`B_m`,'cos 展開の係数'],['cf',R`g(x)`,'初期の形']],
 body:R`**自由端**：弦の両端に輪をつけ、摩擦なしで上下に動ける棒に通す（図4.6）。端は動けるが、端に上下の力がはたらかないので **傾きが0** になる。

$$\left.\frac{\partial u}{\partial x}\right|_{x=0}=0,\qquad \left.\frac{\partial u}{\partial x}\right|_{x=L}=0\qquad(4.41)$$

（端で傾きがあると、端の微小部分に上下の力が残って素早く動き、傾き0の状態になる、図4.7。）

**モード**：$A(x)=B\sin(px+\theta)$（式(4.42)）、分散関係は固定端と同じ $\omega=vp$。**分散関係は運動方程式で決まり、境界条件によらない。** 境界条件は $A'(0)=A'(L)=0$（式(4.43)）。

$$A'(0)=Bp\cos\theta=0\ \Rightarrow\ \theta=\frac\pi2$$

$$\begin{aligned}A'(L)&=Bp\cos\!\left(pL+\frac\pi2\right)=-Bp\sin pL=0\quad(4.44)\\&\Rightarrow\ p=\frac{m\pi}{L}\quad(m=0,1,2,\dots)\quad(4.45)\end{aligned}$$

$$A(x)=B\cos px\qquad(4.46)$$

$p$ の式は固定端と同じだが、**$m=0$ が含まれる**（$\omega_0=0$：全体が平行移動するだけのモード、[[vw-ex4-4]]）。

**初期値問題**：初速度0なら $\phi_m=0$。初期形 $u(x,0)=g(x)$（式(4.48)）から

$$B_0+B_1\cos p_1x+B_2\cos p_2x+\cdots=g(x)\qquad(4.49)$$

$\{\cos p_nx\}$（$n=0,1,2,\dots$）も直交関数系で、両端で傾き0の滑らかな関数を表せる。係数は

$$B_0=\frac1L\int_0^Lg(x)\,dx,\qquad B_n=\frac2L\int_0^Lg(x)\cos p_nx\,dx\quad(n\ge1)$$

$B_0$ だけ係数が $1/L$ なのは、$\int_0^L\cos^2(0)\,dx=L$（$n\ge1$ では $L/2$）だから。$B_0$ は $g$ の平均値。

::cite 出典：振動・波動論 第5回 PDF p.18–22（教科書 pp.76–79、式(4.41)–(4.49)、図4.6–4.7）。$B_0$ の係数の理由は本サイトでの補足。`,
 deps:['vw-fourier-series'],src:[['資料','第5回 PDF p.18–22（教科書 pp.76–79、式(4.41)–(4.49)）']]},
{id:'vw-discrete-continuum',s:'vw',c:4,k:'概念',t:'おもりの鎖と弦の対応（差分→微分）',sh:'離散と連続の対応',
 g:'間隔 a のおもりの鎖で、差分 (uₙ₊₁ − 2uₙ + uₙ₋₁)/a² が ∂²u/∂x² に対応する。鎖の分散関係は小さい波数で弦の ω = vp に近づく。',
 sym:[['ck',R`a`,'おもりの間隔'],['cv',R`u_n(t)`,'n 番目の変位']],
 body:R`弦を、間隔 $a$ でおもり（とばね）が並んだものとみなす（図4.9）。$u(x,t)\Leftrightarrow x_n(t)$ の対応で

$$\frac{\partial^2u}{\partial t^2}\Leftrightarrow\frac{d^2x_n}{dt^2}\qquad(4.52)$$

$$\frac{\partial u}{\partial x}\Leftrightarrow\frac{u_{n+1}-u_n}{a}\qquad(4.53)$$

$$\begin{aligned}\frac{\partial^2u}{\partial x^2}&\Leftrightarrow\frac1a\left(\frac{u_{n+1}-u_n}{a}-\frac{u_n-u_{n-1}}{a}\right)\\&=\frac{u_{n+1}-2u_n+u_{n-1}}{a^2}\quad(4.55)\end{aligned}$$

鎖の運動方程式 (3.11) $M\ddot x_n=k(x_{n+1}-2x_n+x_{n-1})$ の右辺がちょうどこの差分。

**補足（係数の対応）**：$M\ddot x_n=ka^2\cdot\dfrac{x_{n+1}-2x_n+x_{n-1}}{a^2}$ と書き、$M=\sigma a$（線密度×間隔）とおくと $\sigma\ddot u=ka\,\partial^2u/\partial x^2$。$ka$ が張力 $T$ の役割をし、$v^2=ka^2/M$。

**補足（分散関係の対応）**：鎖の波数 $p$ は隣との位相差（無次元）。長さあたりの波数 $q=p/a$ を使うと、[[vw-chain-dispersion]] の $\omega=2\sqrt{k/M}\sin(qa/2)$ は $qa\ll1$ で $\omega\approx\sqrt{k/M}\,a\,q=vq$ となり、弦の $\omega=vp$ に一致する。

::cite 出典：振動・波動論 第5回 PDF p.23（教科書 p.80、式(4.52)–(4.55)、図4.9）。係数と分散関係の対応は本サイトでの補足。`,
 deps:['vw-chain','vw-string-eq'],src:[['資料','第5回 PDF p.23（教科書 p.80、式(4.52)–(4.55)）']]},
{id:'vw-sepvar',s:'vw',c:4,k:'補足',t:'補足：変数分離法で波動方程式を解く',sh:'変数分離法',
 g:'u = f(x)g(t) と仮定すると、x だけの式と t だけの式が同じ定数に等しくなり、2つの単振動の式に分かれる。',
 sym:[['cf',R`f(x),\ g(t)`,'空間部分・時間部分'],['ck',R`c`,'分離定数']],
 body:R`授業で「おまけ」として扱われた内容。**仮定**：$u(x,t)=f(x)g(t)$。(4.9) に代入して $f(x)g(t)$ で割ると

$$\frac{1}{g}\frac{d^2g}{dt^2}=v^2\frac1f\frac{d^2f}{dx^2}=-c^2$$

左辺は $t$ だけ、中辺は $x$ だけの関数なので、両方とも $x$ にも $t$ にもよらない定数（$-c^2$ とおく）。

$$\frac{d^2g}{dt^2}=-c^2g\ \ (\mathrm A),\qquad \frac{d^2f}{dx^2}=-\left(\frac cv\right)^2f\ \ (\mathrm B)$$

$g=A\cos(ct+\phi)$、$f=B\sin\!\left(\frac cvx+\theta\right)$。固定端 $f(0)=f(L)=0$ から $\theta=0$、$c_m/v=m\pi/L$。

$$u_m(x,t)=A_m\sin\frac{m\pi}{L}x\,\cos\!\left(v\frac{m\pi}{L}t+\phi\right)$$

[[vw-string-modes]] と同じ結果。構造化学の [[sc-sepvar]] も同じ方法。

::cite 出典：振動・波動論 第5回 PDF p.24–25（「おまけ」、教科書の章立て外）。スライド p.25 の最終式に残っている $+\theta$ は $\theta=0$ を代入済みと読んだ。`,
 deps:['vw-string-eq'],same:['sc-sepvar'],src:[['資料','第5回 PDF p.24–25（おまけ）']]},
{id:'vw-ex4-1',s:'vw',c:4,k:'演習',t:'演習 第4章[1]：sin の直交関係の証明',sh:'演習4[1] 直交関係',
 g:'積を和に直す公式を使う。m = n では sin² = (1 − cos 2pₘx)/2、m ≠ n では端点で sin が0になる。',
 sym:[],
 body:R`**問題**（第4回 p.26、教科書 p.81）：直交関係 (4.33) を証明せよ。

**考え方**：$\sin\alpha\sin\beta=\frac12[\cos(\alpha-\beta)-\cos(\alpha+\beta)]$。$p_m=m\pi/L$ なので $(p_m\pm p_n)L$ は $\pi$ の整数倍。

**解答の扱い**：授業の解答例（第5回 p.9）に沿った。`,
 proof:[R`$m=n$：$\dfrac2L\displaystyle\int_0^L\sin^2p_mx\,dx=\dfrac2L\int_0^L\dfrac{1-\cos2p_mx}{2}dx=\dfrac2L\cdot\dfrac L2=1$（$\sin2p_mL=\sin2m\pi=0$）。`,R`$m\ne n$：$\dfrac2L\displaystyle\int_0^L\dfrac{\cos(p_m-p_n)x-\cos(p_m+p_n)x}{2}dx=\dfrac1L\left[\dfrac{\sin(p_m-p_n)x}{p_m-p_n}-\dfrac{\sin(p_m+p_n)x}{p_m+p_n}\right]_0^L=0$。`,R`$(p_m\pm p_n)L=(m\pm n)\pi$ なので $\sin$ は端点で0。`,R`よくあるミス：$m=n$ の場合を $m\ne n$ の式に入れて $0/0$ にしてしまう。場合分けが必要。`],
 deps:['vw-string-ivp'],src:[['資料','第4回 PDF p.26（教科書 p.81、演習[1]）'],['解答','第5回 PDF p.9（授業の解答例）']]},
{id:'vw-ex4-2',s:'vw',c:4,k:'演習',t:'演習 第4章[2]：スチール弦の音の高さ',sh:'演習4[2] スチール弦',
 g:'σ = 密度 × 断面積。T = 500 N、直径 1 mm、長さ 50 cm で約 266 Hz。直径を半分にすると σ が 1/4、振動数は2倍（1オクターブ上）。',
 sym:[['ck',R`\rho`,'密度'],['ck',R`\sigma=\rho\pi r^2`,'線密度']],
 body:R`**問題**（第4回 p.26、教科書 p.81）：密度 9 g/cm³ のスチール弦（直径 1 mm、長さ 50 cm）を 500 N で張ったとき、何 Hz の音が出るか。直径 0.5 mm の弦では振動数が倍（1オクターブ上）になることを示せ。

**考え方**：$\omega_1=\sqrt{T/\sigma}\,\pi/L$、$\nu_1=\omega_1/2\pi$。$\sigma$ は「体積あたり」ではなく「長さあたり」の質量。

**解答の扱い**：授業の解答例（第5回 p.10）に沿って単位換算を補った。`,
 proof:[R`$\rho=9\times10^3\ \mathrm{kg/m^3}$、半径 $r=5\times10^{-4}$ m。$\sigma=\rho\pi r^2=9\times10^3\times\pi\times(5\times10^{-4})^2=7.07\times10^{-3}$ kg/m。`,R`$\sqrt{T/\sigma}=\sqrt{500/7.07\times10^{-3}}=266$ m/s。$\omega_1=266\times\pi/0.5=1671$ rad/s、$\nu_1=\omega_1/2\pi=266$ Hz（ドの音に近い）。`,R`直径が半分 → 断面積 $1/4$ → $\sigma$ が $1/4$ → $\sqrt{T/\sigma}$ が2倍 → 振動数が2倍。振動数2倍は1オクターブ上。`,R`検算：$\nu_1=\dfrac{1}{2L}\sqrt{T/\sigma}=\dfrac{266}{1.0}=266$ Hz。`,R`よくあるミス：密度 $\rho$ をそのまま $\sigma$ に入れる。g/cm³ → kg/m³ の換算（×1000）を忘れる。`],
 deps:['vw-string-modes'],src:[['資料','第4回 PDF p.26（教科書 p.81、演習[2]）'],['解答','第5回 PDF p.10（授業の解答例）']]},
{id:'vw-ex4-4',s:'vw',c:4,k:'演習',t:'演習 第4章[4]：自由端の低いほうから3つのモード',sh:'演習4[4] 自由端モード',
 g:'m = 0 は一定のずれ（ω₀ = 0、平行移動）、m = 1 は cos(πx/L)、m = 2 は cos(2πx/L)。',
 sym:[],
 body:R`**問題**（第5回 p.26、教科書 p.81）：自由端の弦のモードのうち、固有振動数の小さい方から3つについてどのような振動をするか考えよ。特に最低のモードはどのような運動か。

**解答の扱い**：授業の解答例（第6回 p.11）に沿った。モードの形は [[vw-string-modes]] の図の下段に示した。`,
 proof:[R`$A_m(x)=B_m\cos\dfrac{m\pi}{L}x$（$m=0,1,2,\dots$）より、$A_0=B_0$、$A_1=B_1\cos\dfrac{\pi x}{L}$、$A_2=B_2\cos\dfrac{2\pi x}{L}$。`,R`$m=1$：両端が逆向きに動き、中央が節。$m=2$：両端が同じ向き、中央が逆向き、節が2つ。`,R`$m=0$：$\omega_0=v\cdot0=0$ なので振動しない。弦全体が $B_0$ だけずれたまま止まっている（あるいは等速で平行移動する）。`,R`補足：$\omega=0$ のとき運動方程式 $\ddot u=0$ の解は $u=B_0+Ct$ なので、「等速で動く」も含まれる。`],
 deps:['vw-free-end'],src:[['資料','第5回 PDF p.26（教科書 p.81、演習[4]）'],['解答','第6回 PDF p.11（授業の解答例）']]},
{id:'vw-ex4-9',s:'vw',c:4,k:'演習',t:'演習 第4章[9]：片端固定・片端自由の弦',sh:'演習4[9] 固定＋自由',
 g:'x = 0 固定で θ = 0、x = L 自由で cos pL = 0。pₘ = (2m − 1)π/(2L)、ωₘ = vpₘ。',
 sym:[],
 body:R`**問題**（第5回 p.26、教科書 p.81）：$x=0$ で固定端、$x=L$ で自由端のとき、弦の振動モードの形と固有振動数を求めよ。

**解答の扱い**：授業の解答例（第6回 p.12）に沿った。`,
 proof:[R`$A(x)=A\sin(px+\theta)$。$x=0$ で固定 → $A(0)=0$ → $\theta=0$。`,R`$x=L$ で自由 → $A'(L)=pA\cos pL=0$ → $pL=\dfrac\pi2,\dfrac{3\pi}2,\dots$。`,R`$u_m(x,t)=A_m\sin p_mx\cos(\omega_mt+\phi)$、$p_m=\dfrac{(2m-1)\pi}{2L}$、$\omega_m=vp_m$（$m=1,2,3,\dots$）。分散関係は境界条件によらない。`,R`検算：最低モードの波長 $\lambda_1=2\pi/p_1=4L$。弦の長さが波長の $1/4$（閉管・開管の気柱と同じ形）。`,R`よくあるミス：$p=0$ を含めてしまう。$p=0$ では $A=A\sin0=0$ で、振動していない。`],
 deps:['vw-free-end'],src:[['資料','第5回 PDF p.26（教科書 p.81、演習[9]）'],['解答','第6回 PDF p.12（授業の解答例）']]}
);
