/* 振動・波動論　第7章 7 波束とフーリエ変換（10 項目） */
NODES.push(
{id:'vw-fourier-periodic',s:'vw',c:7,k:'定理',t:'進行波の重ね合わせと周期関数のフーリエ展開',sh:'周期関数のフーリエ展開',
 g:'波数 k = 2πn/L の進行波を足すと周期 L の関数になる。逆に周期 L の関数は cos kx と sin kx の和で表せ、係数は直交関係で取り出せる。',
 sym:[['cf',R`f(x)`,'周期 L の関数'],['ck',R`A_k,\ B_k`,'cos・sin の係数'],['ck',R`k=2\pi n/L`,'波数']],
 body:R`**重ね合わせ**：実際の波は多くの波数の進行波の重ね合わせ。

$$u(x,t)=\sum_ka_k\cos(kx-\omega_kt-\phi_k)\qquad(7.1)$$

簡単な場合として $k=\dfrac{2\pi}{L}n$（$n=0,1,2,\dots$、式(7.2)）をとる。$x\to x+L$ で各項の位相は $2\pi n$ 増えるだけなので、$u$ は **周期 $L$ の周期関数**。$t=0$ の形 $f(x)$ が分かれば、その後の伝わり方は $a_k,\phi_k$ で決まる。

$$f(x)=\sum_k(A_k\cos kx+B_k\sin kx),\qquad A_k=a_k\cos\phi_k,\ B_k=a_k\sin\phi_k\qquad(7.5),(7.6)$$

**係数**：

$$A_0=\frac1L\int_0^Lf\,dx,\qquad A_k=\frac2L\int_0^Lf\cos kx\,dx,\qquad B_k=\frac2L\int_0^Lf\sin kx\,dx\quad(n\ge1)\qquad(7.7)$$

証明には次の直交関係 (7.8) を使う（[[vw-ex7-1]]、[[vw-ex7-2]]）。$k=2\pi n/L$、$k'=2\pi n'/L$ として

$$\frac2L\int_0^L\cos k'x\cos kx\,dx=\begin{cases}1&(k=k'\ne0)\\0&(k\ne k')\end{cases}$$

$$\frac2L\int_0^L\sin k'x\sin kx\,dx=\begin{cases}1&(k=k'\ne0)\\0&(k\ne k')\end{cases}$$

$$\frac1L\int_0^L\cos kx\,dx=\delta_{k0}\qquad \frac1L\int_0^L\sin kx\,dx=0$$

**第4章との比較**（図7.1）：固定端の弦の波数は $p_m=\pi m/L$（弦の外側まで延ばすと波長 $2L$）、ここでは $k_m=2\pi m/L$（周期 $L$）。固定端では $\sin$ だけ、周期関数では $\cos$ と $\sin$ の両方が必要。

**例題7.1（パルス列）**：高さ $b$、幅 $a$ の矩形を $x=0$ を中心に周期 $L$ で並べた関数。偶関数なので $B_k=0$。

$$A_0=\frac{ab}{L},\qquad A_k=\frac2L\int_{-a/2}^{a/2}b\cos kx\,dx=\frac{4b}{L}\frac{\sin(ka/2)}{k}$$

（1周期分の積分は、どこから始めても同じなので $-L/2$ から $L/2$ でとった。）

::cite 出典：振動・波動論 第9回 PDF p.11–15（教科書 pp.133–136、式(7.1)–(7.8)、図7.1、例題7.1）。`,
 deps:['vw-traveling','vw-fourier-series'],src:[['資料','第9回 PDF p.11–15（教科書 pp.133–136、式(7.1)–(7.8)、例題7.1）']]},
{id:'vw-fourier-transform',s:'vw',c:7,k:'定理',t:'フーリエ変換と不確定性関係 ΔxΔk = 2π',sh:'フーリエ変換',
 g:'周期を L → ∞ にすると和が積分になり、f(x) = (1/π)∫₀^∞ [A(k)cos kx + B(k)sin kx] dk。幅 a の山は波数の幅 2π/a をもつ。',
 sym:[['cf',R`A(k),\ B(k)`,'フーリエ変換（cos・sin）'],['ck',R`\Delta x,\ \Delta k`,'実空間・波数空間での幅']],
 body:R`**周期でない関数**：$f(x)$ が0でない部分が $x_0\le x\le x_0+L$ に収まるように $L$ を大きくとり、外側に周期的に繰り返した関数 $F(x)$ をつくる（図7.3）。$F$ は周期 $L$ なのでフーリエ級数に展開でき、範囲内では $F=f$（式(7.9)(7.10)）。

**連続極限**：$x_0\to-\infty$、$x_0+L\to+\infty$。$L$ が分母にあって係数が0に近づくのを避けるため

$$A(0)=LA_0,\qquad A(k)=\frac{L}{2}A_k,\qquad B(k)=\frac L2B_k\qquad(7.11)$$

と定義し直すと（式(7.12)）

$$A(k)=\int_{-\infty}^{+\infty}f(x)\cos kx\,dx,\qquad B(k)=\int_{-\infty}^{+\infty}f(x)\sin kx\,dx$$

$F(x)=\dfrac1\pi\sum_k\dfrac{2\pi}{L}\bigl[A(k)\cos kx+B(k)\sin kx\bigr]$（式(7.13)）で、隣の $k$ の間隔 $2\pi/L$ が $dk$ になるので

$$f(x)=\frac1\pi\int_0^\infty A(k)\cos kx\,dk+\frac1\pi\int_0^\infty B(k)\sin kx\,dk\qquad(7.14)$$

$f(x)$ から $A(k),B(k)$ に移ることを **フーリエ変換** という。

**例題7.2（矩形）**：$|x|\le a/2$ で $f=b$、それ以外で0。偶関数なので $B=0$。

$$A(k)=\int_{-a/2}^{a/2}b\cos kx\,dx=\frac{2b\sin(ka/2)}{k}$$

::fig vw-ft-rect

**不確定性関係**：$A(k)$ は $k=0$ 付近に集中し、$k=2\pi/a$ で初めて0になる。この幅を

$$\Delta k=\frac{2\pi}a\qquad(7.15)$$

とする。$a$ を大きくすると $\Delta k\to0$（$a\to\infty$ で $f=b$ 一定、$k=0$ の成分だけ）。実空間での広がりを $\Delta x=a$ とすると

$$\Delta x\,\Delta k=2\pi\qquad(7.16)$$

$x$ と $k$ の広がりは反比例する。量子力学では $p=\hbar k$ なので、位置と運動量の不確定性関係（[[sc-uncert]]、[[thm-xp]]）につながる。**注意**：$2\pi$ という数値は「中心から最初の0まで」という幅の測り方による。幅の定義を変えると数値は変わるが、積が $a$ によらない定数になることは変わらない（[[vw-ex7-5]]）。

::cite 出典：振動・波動論 第9回 PDF p.16–20（教科書 pp.137–142、式(7.9)–(7.16)、図7.3–7.6、例題7.2）。幅の定義についての注意は本サイトでの補足。`,
 deps:['vw-fourier-periodic'],same:['sc-uncert','thm-xp'],src:[['資料','第9回 PDF p.16–20（教科書 pp.137–142、式(7.9)–(7.16)、例題7.2）']]},
{id:'vw-wavepacket',s:'vw',c:7,k:'定理',t:'波束：局在した波は群速度で進む',sh:'波束',
 g:'k₁ から k₂ までの cos 波を一様に足すと局在した波束になる。波束全体は群速度 v_g で、中の細かい波は位相速度 v_φ で進む。分散があると波束は広がる。',
 sym:[['ck',R`k_{\mathrm{av}},\ \Delta k`,'中心波数・波数の幅'],['ck',R`v_g,\ v_\phi`,'群速度・位相速度']],
 body:R`**任意の時間発展**：(7.14) の各成分を右向きの進行波にすると

$$\begin{aligned}u(x,t)=\ &\frac1\pi\int_0^\infty A(k)\cos(kx-\omega_kt)\,dk\\&+\frac1\pi\int_0^\infty B(k)\sin(kx-\omega_kt)\,dk\quad(7.18)\end{aligned}$$

（左向きの波も含めると、さらに $\cos(kx+\omega_kt)$ と $\sin(kx+\omega_kt)$ の項が加わる。スライド p.14 では「余力がある人は考えてみて」とされている。）

**波束をつくる**：$A(k)=1$（$k_1\le k\le k_2$）、それ以外0、$B=0$ とする（図7.7）。$\Delta k=k_2-k_1$、$k_{\mathrm{av}}=\frac{k_1+k_2}2$ として

$$\begin{aligned}f(x)&=\frac1\pi\int_{k_1}^{k_2}\cos kx\,dk=\frac{\sin k_2x-\sin k_1x}{\pi x}\\&=\frac2\pi\frac{\sin\frac{\Delta k}{2}x}{x}\cos k_{\mathrm{av}}x\quad(7.19)\end{aligned}$$

前の因子が波束の形、後ろの因子が中の波長の短い成分。うなり（[[vw-group]]）は全空間に広がっていたが、これは **局在** している。これを **波束** という。ここでも $\Delta x\Delta k=2\pi$（中心から最初の0まで $2\pi/\Delta k$）。

**波束の運動**：$\Delta k$ が小さく、積分が $k_{\mathrm{av}}$ の近くに集中するとして、$\omega_k$ を1次までテイラー展開する。

$$\omega_k\approx\omega(k_{\mathrm{av}})+\left.\frac{d\omega}{dk}\right|_{k_{\mathrm{av}}}(k-k_{\mathrm{av}})=\bar\omega+v_g(k-k_{\mathrm{av}})\qquad(7.20)$$

（スライドではこの $\omega(k_{\mathrm{av}})$ を $\omega_0$ と書いているが、第5章の固有角振動数 $\omega_0$ と区別するため、本サイトでは $\bar\omega$ と書く。）(7.18) に代入すると

$$\begin{aligned}u(x,t)=\ &\frac2\pi\frac{\sin\frac{\Delta k}2(x-v_gt)}{x-v_gt}\\&\times\cos(k_{\mathrm{av}}x-\bar\omega t)\quad(7.21)\end{aligned}$$

- 前の因子：波束の中心が $x=v_gt$ に移る。**波束は群速度で進む。**
- 後ろの因子：$\cos k_{\mathrm{av}}(x-v_\phi t)$、$v_\phi=\bar\omega/k_{\mathrm{av}}$。**中の波は位相速度で進む。**

$v_\phi>v_g$ なら、中の波が波束の中を後ろから前へ通り抜けていくように見える（図7.9）。

::fig vw-packet

**波束と分散**：2次以上の項まで入れると、波数ごとに位相速度が違う効果で波束の形が崩れ、広がっていく（$\Delta x$ が大きくなる）。一般には

$$\Delta x\,\Delta k\ge2\pi\qquad(7.22)$$

分散がない（$\omega_k=vk$）と $u(x,t)=\frac1\pi\int_0^\infty A(k)\cos k(x-vt)\,dk=f(x-vt)$ で、波束は形を変えずに速さ $v$（位相速度＝群速度）で進む。

**広がる速さの見積もり**（本サイトによる補足）：波束に含まれる波数の幅が $\Delta k$ なら、群速度には $\Delta v_g\approx\left|\dfrac{d^2\omega}{dk^2}\right|\Delta k$ のばらつきがある。時間 $t$ がたつと、波束はおよそ $\Delta v_g\,t$ だけ広がる。初めに狭い波束ほど $\Delta k$ が大きいので、速く広がる。自由な粒子の物質波では $\dfrac{d^2\omega}{dk^2}=\dfrac\hbar m$ なので、軽い粒子ほど広がりやすい。

::cite 出典：振動・波動論 第10回 PDF p.14–19（教科書 pp.143–147、式(7.17)–(7.22)、図7.7–7.9）。図は本サイトで計算して作成。`,
 proof:[R`(7.19)：$\sin k_2x-\sin k_1x=2\cos\dfrac{(k_1+k_2)x}2\sin\dfrac{(k_2-k_1)x}2=2\cos k_{\mathrm{av}}x\,\sin\dfrac{\Delta k}2x$。`,R`(7.21)：$q=k-k_{\mathrm{av}}$ とおくと、位相は $kx-\omega_kt\approx(k_{\mathrm{av}}x-\bar\omega t)+q(x-v_gt)$。`,R`$\dfrac1\pi\displaystyle\int_{-\Delta k/2}^{\Delta k/2}\cos(\alpha+q\xi)\,dq$ で $\alpha=k_{\mathrm{av}}x-\bar\omega t$、$\xi=x-v_gt$。$\cos(\alpha+q\xi)=\cos\alpha\cos q\xi-\sin\alpha\sin q\xi$ の第2項は $q$ の奇関数なので消える。`,R`残りは $\dfrac{\cos\alpha}\pi\cdot\dfrac{2\sin(\Delta k\,\xi/2)}\xi$ で、(7.21) になる。`],
 deps:['vw-fourier-transform','vw-group'],src:[['資料','第10回 PDF p.14–19（教科書 pp.143–147、式(7.17)–(7.22)）']]},
{id:'vw-pulse',s:'vw',c:7,k:'定理',t:'パルスと時間のフーリエ変換：ΔtΔω = 2π',sh:'パルス',
 g:'波束を1点で見るとある時間だけ振動するパルス。持続時間 Δt = Δx/v_g、振動数の幅 Δω = v_gΔk なので ΔtΔω = 2π。',
 sym:[['ck',R`\Delta t,\ \Delta\omega`,'持続時間・振動数の幅'],['cf',R`A(\omega),\ B(\omega)`,'時間のフーリエ変換']],
 body:R`**パルス**：波束を $x=0$ で見ると、ある時間だけ振動し、その前後は止まっている（時間的なパルス）。逆に $x=0$ を発生源とみて、ある時間だけ振動させるとパルスが $x>0$ へ飛んでいく（図7.11）。

(7.21) で $x=0$ とすると

$$u(0,t)=\frac2\pi\frac{\sin\frac{\Delta k}2(v_gt)}{v_gt}\cos\bar\omega t\qquad(7.24)$$

（(7.24) の符号は $\sin$ と分母の両方が $-$ になって打ち消している。）$\sin\frac{\Delta k}{2}v_gt$ が初めて0になる時刻から、パルスの持続時間は

$$\Delta t=\frac{2\pi}{v_g\Delta k}=\frac{\Delta x}{v_g}\qquad(7.25),(7.26)$$

幅 $\Delta x$ の波束が速さ $v_g$ で通り過ぎる時間。振動数の幅は

$$\Delta\omega=\omega_{k_2}-\omega_{k_1}\approx\frac{d\omega}{dk}(k_2-k_1)=v_g\Delta k\qquad(7.27)$$

$$\Delta t\,\Delta\omega=2\pi\qquad(7.28)$$

時間と振動数の不確定性関係。短いパルスほど多くの振動数を含む。

**時間のフーリエ変換**：(7.14) で $x\to t$、$k\to\omega$（式(7.29)）と置き換えると

$$f(t)=\frac1\pi\int_0^\infty\bigl[A(\omega)\cos\omega t+B(\omega)\sin\omega t\bigr]d\omega$$

$$A(\omega)=\int_{-\infty}^{\infty}f(t)\cos\omega t\,dt\qquad B(\omega)=\int_{-\infty}^{\infty}f(t)\sin\omega t\,dt\qquad(7.30)$$

**例題7.3（矩形パルス）**：$|t|\le a/2$ で $f=b$（時間幅 $a$ だけ一定の信号）。[[vw-fourier-transform]] の例題7.2と同じ計算で

$$A(\omega)=\frac{2b\sin(\omega a/2)}{\omega},\qquad B(\omega)=0,\qquad \Delta\omega=\frac{2\pi}{a}$$

$\Delta t=a$ として $\Delta t\Delta\omega=2\pi$。

::cite 出典：振動・波動論 第10回 PDF p.20–23（教科書 pp.148–151、式(7.24)–(7.30)、図7.11、例題7.3）。`,
 deps:['vw-wavepacket'],src:[['資料','第10回 PDF p.20–23（教科書 pp.148–151、式(7.24)–(7.30)、例題7.3）']]},
{id:'vw-complex-ft',s:'vw',c:7,k:'定理',t:'e^{ikx} を使ったフーリエ変換と 2π の置き場所',sh:'複素フーリエ変換',
 g:'G(k) = ∫f e^{−ikx} dx、f = (1/2π)∫G e^{ikx} dk。G(k) = A(k) − iB(k)。時間の変換では指数の符号を逆にとる。',
 sym:[['cf',R`G(k)`,'複素フーリエ変換'],['cf',R`G(\omega)`,'時間の複素フーリエ変換']],
 body:R`**定義**：オイラーの関係式 $e^{ikx}=\cos kx+i\sin kx$（式(7.31)）を使う。

$$\begin{aligned}G(k)&=\int_{-\infty}^{+\infty}f(x)e^{-ikx}dx=\int f(\cos kx-i\sin kx)\,dx\\&=A(k)-iB(k)\quad(7.32)\end{aligned}$$

$G(-k)=A(k)+iB(k)$ なので（$A$ は偶関数、$B$ は奇関数）

$$A(k)=\frac12[G(k)+G(-k)],\qquad B(k)=\frac i2[G(k)-G(-k)]\qquad(7.34)$$

**逆変換**：(7.14) に (7.34) を入れて $\cos kx=\frac{e^{ikx}+e^{-ikx}}{2}$、$\sin kx=\frac{e^{ikx}-e^{-ikx}}{2i}$ を使うと

$$\begin{aligned}f(x)&=\frac1\pi\int_0^\infty\Bigl\{\frac12[G(k)+G(-k)]\cos kx\\&\qquad+\frac i2[G(k)-G(-k)]\sin kx\Bigr\}dk\\&=\frac1{2\pi}\int_0^\infty\bigl[G(k)e^{ikx}+G(-k)e^{-ikx}\bigr]dk\\&=\frac{1}{2\pi}\int_{-\infty}^{+\infty}G(k)e^{ikx}dk\end{aligned}$$

最後は第2項で $k\to-k$ と置き換えて積分範囲をつないだ。まとめると

$$f(x)=\frac1{2\pi}\int_{-\infty}^{+\infty}G(k)e^{ikx}dk,\qquad G(k)=\int_{-\infty}^{+\infty}f(x)e^{-ikx}dx\qquad(7.36)$$

**時間の関数**：

$$f(t)=\frac1{2\pi}\int_{-\infty}^{+\infty}G(\omega)e^{-i\omega t}d\omega,\qquad G(\omega)=\int_{-\infty}^{+\infty}f(t)e^{i\omega t}dt\qquad(7.37)$$

**指数の符号が (7.36) と逆** であることに注意。進行波 $e^{i(kx-\omega t)}$ の形に合わせるため。

**補足（$2\pi$ の置き場所）**：この講義では $2\pi$ を逆変換の側に $1/2\pi$ として置く。量子力学などでは両側に $1/\sqrt{2\pi}$ ずつ置く流儀もある。どちらを使っているかを確かめてから式を比べること。

**よく使う性質**（本サイトによる補足、(7.36) の約束で）：

- 平行移動：$f(x-x_0)$ の変換は $e^{-ikx_0}G(k)$。位相が変わるだけで、$|G(k)|$ は変わらない。
- 微分：$f'(x)$ の変換は $ik\,G(k)$。微分方程式が $k$ の代数の式に変わる。
- 波を掛ける：$f(x)e^{ik_0x}$ の変換は $G(k-k_0)$。中心の波数がずれる（変調）。
- 広さの反比例：$f(ax)$（$a>0$）の変換は $\frac1aG\left(\frac ka\right)$。横に縮めると、$k$ 空間では広がる。

::cite 出典：振動・波動論 第10回 PDF p.24–25（教科書 pp.151–152、式(7.31)–(7.37)）。$2\pi$ の流儀の注意は本サイトでの補足。`,
 proof:[R`平行移動：$\displaystyle\int f(x-x_0)e^{-ikx}dx$ で $x'=x-x_0$ とおくと $e^{-ikx_0}\displaystyle\int f(x')e^{-ikx'}dx'$。`,R`微分：部分積分で $\displaystyle\int f'e^{-ikx}dx=\left[fe^{-ikx}\right]_{-\infty}^\infty+ik\int fe^{-ikx}dx$。$f$ が遠くで0なら境界の項は消える。`,R`変調：$\displaystyle\int f(x)e^{-i(k-k_0)x}dx=G(k-k_0)$。`,R`拡大縮小：$x'=ax$ とおくと $dx=dx'/a$、$e^{-ikx}=e^{-i(k/a)x'}$。`],
 deps:['vw-fourier-transform'],src:[['資料','第10回 PDF p.24–25（教科書 pp.151–152、式(7.31)–(7.37)）']]},
{id:'vw-ex7-1',s:'vw',c:7,k:'演習',t:'演習 第7章[1]：直交関係 (7.8) の証明',sh:'演習7[1] 直交関係',
 g:'積を和に直す。(k ± k′)L は 2π の整数倍なので、端点で sin が0になる。',
 sym:[],
 body:R`**問題**（第9回 p.22、教科書 p.153）：直交関係 (7.8) を証明せよ（$k=2\pi n/L$、$k'=2\pi n'/L$）。

**解答の扱い**：授業の解答例（第10回 p.12）に沿った。`,
 proof:[R`$k=k'\ne0$：$\dfrac2L\displaystyle\int_0^L\cos^2kx\,dx=\dfrac2L\int_0^L\dfrac{1+\cos2kx}{2}dx=\dfrac1L\left[L+\dfrac{\sin2kL}{2k}\right]=1$。$\sin^2$ も同様に1。`,R`$k\ne k'$：$\dfrac2L\displaystyle\int_0^L\cos k'x\cos kx\,dx=\dfrac1L\left[\dfrac{\sin(k'+k)L}{k'+k}+\dfrac{\sin(k'-k)L}{k'-k}\right]=0$。$\sin\sin$ も同様。`,R`$(k\pm k')L=2\pi(n\pm n')$ なので $\sin$ は0。`,R`$k=0$：$\dfrac1L\int_0^L1\,dx=1$、$\dfrac1L\int_0^L0\,dx=0$。$k\ne0$：$\dfrac1L\int_0^L\cos kx\,dx=\dfrac{\sin kL}{kL}=0$、$\sin$ も $\frac{1-\cos kL}{kL}=0$。`],
 deps:['vw-fourier-periodic'],src:[['資料','第9回 PDF p.22（教科書 p.153、演習[1]）'],['解答','第10回 PDF p.12（授業の解答例）']]},
{id:'vw-ex7-2',s:'vw',c:7,k:'演習',t:'演習 第7章[2]：係数の公式 (7.7) の証明',sh:'演習7[2] 係数の公式',
 g:'f の展開式を代入し、(7.8) と ∫sin k′x cos kx dx = 0 を使うと、目的の項だけが残る。',
 sym:[],
 body:R`**問題**（第9回 p.22、教科書 p.153）：(7.8) を用いて、フーリエ級数の係数を $f(x)$ から求める式 (7.7) を証明せよ。

**解答の扱い**：授業の解答例（第10回 p.13）に沿った。`,
 proof:[R`追加で $\dfrac2L\displaystyle\int_0^L\sin k'x\cos kx\,dx=0$（すべての $k,k'$）を使う。積和公式で $\sin(k'+k)x+\sin(k'-k)x$ になり、1周期の積分は0。`,R`$\dfrac1L\displaystyle\int_0^Lf\,dx=\dfrac1L\sum_{k'}\int_0^L(A_{k'}\cos k'x+B_{k'}\sin k'x)\,dx=A_0$（$k'=0$ の $\cos$ だけが残る）。`,R`$\dfrac2L\displaystyle\int_0^Lf\cos kx\,dx=\sum_{k'}\dfrac2L\int_0^L(A_{k'}\cos k'x+B_{k'}\sin k'x)\cos kx\,dx=A_k$。`,R`$\dfrac2L\displaystyle\int_0^Lf\sin kx\,dx=B_k$（同様）。`,R`注意：和と積分の順序を入れ替えている（滑らかな $f$ では許される）。`],
 deps:['vw-ex7-1'],src:[['資料','第9回 PDF p.22（教科書 p.153、演習[2]）'],['解答','第10回 PDF p.13（授業の解答例）']]},
{id:'vw-ex7-4',s:'vw',c:7,k:'演習',t:'演習 第7章[4]：ガウス関数のフーリエ変換',sh:'演習7[4] ガウス関数',
 g:'f = e^{−x²/2a²} は偶関数なので B = 0。A(k) = G(k) = √(2π) a e^{−a²k²/2}。ガウス関数はフーリエ変換してもガウス関数。',
 sym:[['ck',R`a`,'ガウス関数の幅']],
 body:R`**問題**（第10回 p.26、教科書 p.153）：$f(x)=e^{-x^2/(2a^2)}$ のフーリエ変換 $A(k)$、$B(k)$ を求めよ。また $G(k)$ を求めよ。

**解答の扱い**：配布資料の中に授業の解答例は見当たらなかった（第10回が最終回）。下は本サイトでの自作解答。

**考え方**：$G(k)$ を先に計算すると、指数の肩を平方完成するだけで済む。`,
 proof:[R`$f$ は偶関数、$\sin kx$ は奇関数なので $B(k)=\int f\sin kx\,dx=0$。よって $G(k)=A(k)-iB(k)=A(k)$。`,R`$G(k)=\displaystyle\int_{-\infty}^{\infty}e^{-\frac{x^2}{2a^2}-ikx}dx$。肩を平方完成：$-\dfrac{x^2}{2a^2}-ikx=-\dfrac{(x+ika^2)^2}{2a^2}-\dfrac{a^2k^2}{2}$。`,R`ガウス積分 $\displaystyle\int_{-\infty}^{\infty}e^{-\frac{y^2}{2a^2}}dy=\sqrt{2\pi}\,a$ を使う（積分路を実軸に戻してよい）。`,R`$A(k)=G(k)=\sqrt{2\pi}\,a\,e^{-a^2k^2/2}$。`,R`検算：$k=0$ で $A(0)=\int f\,dx=\sqrt{2\pi}a$（面積）と一致。逆変換 $\frac1{2\pi}\int G e^{ikx}dk=\frac{\sqrt{2\pi}a}{2\pi}\cdot\frac{\sqrt{2\pi}}{a}e^{-x^2/2a^2}=f$ で元に戻る。`,R`よくあるミス：$\int e^{-x^2/2a^2}dx$ を $\sqrt\pi a$ とする（$\sqrt{\pi}$ は $e^{-x^2}$ の場合）。`],
 deps:['vw-complex-ft'],src:[['資料','第10回 PDF p.26（教科書 p.153、演習[4]）。解答例なし（本サイト自作）']]},
{id:'vw-ex7-5',s:'vw',c:7,k:'演習',t:'演習 第7章[5]：ガウス関数の広がりと不確定性関係',sh:'演習7[5] 不確定性',
 g:'f の幅 Δx = a に対して A(k) の幅は Δk = 1/a。積は a によらない定数。数値（1 か 2π か）は幅の測り方による。',
 sym:[],
 body:R`**問題**（第10回 p.26、教科書 p.153）：前問の $f(x)$ の $x$ 空間での広がりは $a$ 程度なので $\Delta x=a$。同じ考え方で $A(k)$ の $k$ 空間での広がりを求めよ。この結果、$\Delta x\Delta k=2\pi$ という不確定性関係が成り立つことを示せ。

**解答の扱い**：授業の解答例は見当たらなかった。下は本サイトでの自作解答。問題文は $2\pi$ を示すよう求めているが、「同じ考え方」をそのまま当てはめると積は1になる。$2\pi$ との違いは幅の定義によるもので、本サイトではこの点を注記する。`,
 proof:[R`$f=e^{-x^2/(2a^2)}$ の幅 $a$ は「$f$ が最大値の $e^{-1/2}$ 倍になる $x$」。`,R`$A(k)\propto e^{-a^2k^2/2}=e^{-k^2/(2(1/a)^2)}$ なので、同じ測り方で $\Delta k=1/a$。`,R`$\Delta x\Delta k=a\cdot\dfrac1a=1$。$a$ によらない定数になり、$a$ を大きく（$x$ で広く）すると $k$ で狭くなる。これが不確定性関係の中身。`,R`$2\pi$ について：例題7.2 の矩形では「中心から最初の0まで」で幅を測ったので $\Delta x\Delta k=2\pi$ だった。ガウス関数には0になる点がないので、同じ数値にはならない。教科書の (7.16) の $2\pi$ は大きさの目安（オーダー）として読むのがよい。`,R`補足：標準偏差で幅を定義すると（$|f|^2$ を分布とみなす量子力学の流儀）、ガウス関数は $\Delta x\Delta k=1/2$ で、これが最小値（[[thm-xp]]）。`],
 deps:['vw-ex7-4','vw-fourier-transform'],src:[['資料','第10回 PDF p.26（教科書 p.153、演習[5]）。解答例なし（本サイト自作、幅の定義について注記）']]},
{id:'vw-q7',s:'vw',c:7,k:'演習',t:'確認問題 第7章：フーリエ変換と波束',sh:'確認問題 第7章',
 g:'指数関数のフーリエ変換、短いパルスの波長の幅、変換の性質の利用。',
 sym:[],
 body:R`本サイトで作った確認問題（資料にはない）。

**(1)** $f(x)=e^{-a|x|}$（$a>0$）のフーリエ変換 $G(k)$ を求めよ。どんな形の関数か。

**(2)** 長さ 100 fs（$1.0\times10^{-13}$ s）、中心波長 800 nm の光パルスがある。$\Delta t\,\Delta\omega=2\pi$ を使って、振動数の幅 $\Delta\nu$ と波長の幅を見積もれ。空間での長さはいくらか。

**(3)** 幅 $a$、高さ $b$ の矩形の中心を $x_0$ に動かすと、$G(k)$ はどう変わるか。$|G(k)|$ はどうか。

**(4)** 分散のない波では波束の形が変わらないことを、(7.18) を使わずに [[vw-dalembert]] から説明せよ。`,
 proof:[R`(1) 偶関数なので $G(k)=2\displaystyle\int_0^\infty e^{-ax}\cos kx\,dx=\frac{2a}{a^2+k^2}$。共鳴の曲線と同じローレンツ型（[[vw-lorentz]]）。`,R`半値になるのは $k=\pm a$。$f$ の広がり $\frac1a$ と反比例している。時間とともに指数関数で減衰する振動のスペクトルがローレンツ型になるのも、同じ計算による。`,R`(2) $\Delta\nu=\frac{\Delta\omega}{2\pi}=\frac1{\Delta t}=1.0\times10^{13}$ Hz。$\nu=c/\lambda$ から $\Delta\lambda\approx\frac{\lambda^2}c\Delta\nu=\frac{(8.0\times10^{-7})^2}{3.0\times10^8}\times10^{13}=2.1\times10^{-8}$ m $=21$ nm。`,R`空間での長さは $c\,\Delta t=3.0\times10^{-5}$ m $=30$ µm。短いパルスは単色にはできない。`,R`(3) $G(k)=e^{-ikx_0}\dfrac{2b\sin(ka/2)}k$。大きさ $|G(k)|$ は変わらず、位相だけが変わる。位置の情報は位相に入っている。`,R`(4) 右向きの波の一般形は $f(x-vt)$ なので、どんな形の波束でも、そのまま平行移動する。`],
 deps:['vw-fourier-transform','vw-pulse','vw-complex-ft','vw-wavepacket'],src:[['本サイト','自作の確認問題と解答']]}
);
