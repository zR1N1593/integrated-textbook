/* 構造化学　第10章 6 水素原子（10 項目） */
NODES.push(
{id:'sc-h-ham',s:'sc',c:10,k:'定義',t:'水素原子のハミルトニアンと変数分離',sh:'水素原子の方程式',
 g:'陽子は止まっているとみなし、電子の運動エネルギーとクーロン引力だけで方程式を立てる。角度部分は剛体回転子と同じ形になる。',
 sym:[['cf',R`\hat H,\ \nabla^2`,'ハミルトニアン・ラプラシアン'],['ck',R`m,e,\epsilon_0`,'電子の質量・電荷・真空の誘電率'],['cv',R`r,\theta,\phi`,'電子の位置（極座標）'],['ce',R`f(r),\ g(\theta,\phi)`,'動径部分・角度部分']],
 body:R`水素原子のエネルギーは「陽子と電子の運動エネルギー」と「クーロン力のポテンシャル」の和。陽子は電子の約1840倍重いので、陽子は原点に止まっていると近似すると

$$\cf{\hat H}=-\frac{\hbar^2}{2\ck m}\cf{\nabla^2}-\frac{\ck e^2}{4\pi\ck{\epsilon_0}\cv r}$$

ラプラシアンを [[sc-polar]] の極座標で書き、両辺に $2\ck m\cv r^2$ を掛けて $\psi=\ce{f(r)}\,\ce{g(\theta,\phi)}$ とおくと、$r$ だけの部分と角度だけの部分に分かれる（[[sc-separable]]）。分離定数を $C$ とすると、角度部分は

$$-\hbar^2\left[\frac{1}{\sin\theta}\frac{\partial}{\partial\theta}\left(\sin\theta\frac{\partial}{\partial\theta}\right)+\frac{1}{\sin^2\theta}\frac{\partial^2}{\partial\phi^2}\right]g=C\,g$$

これは3次元の剛体回転子 [[sc-rot3d]] と同じ方程式なので、解は球面調和関数 $Y_{l,m}$、定数は $C=\hbar^2l(l+1)$（$l=0,1,2,\dots$、$|m|\le l$）。残る動径部分は [[sc-h-radial]] で解く。`,
 proof:[R`ラプラシアンを極座標で書いた方程式の両辺に $2mr^2$ を掛け、右辺を左辺に移す。`,R`$\psi=f(r)g(\theta,\phi)$ を代入し、$fg$ で割る。`,R`$r$ だけの項と $(\theta,\phi)$ だけの項の和が常に0なので、それぞれ $-C$ と $C$ に等しい。`,R`角度の式は回転子の式と同一なので $C=\hbar^2l(l+1)$、$g=Y_{l,m}$。`],
 deps:['sc-polar','sc-rot3d','sc-separable','sc-tise'],src:[['資料','6.1–6.2.2 配布資料 p.103–105']]},
{id:'sc-h-radial',s:'sc',c:10,k:'定理',t:'動径方程式の解とエネルギー準位',sh:'水素原子のエネルギー',
 g:'動径方程式はラゲールの微分方程式になり、級数が途中で切れる条件から主量子数 n が生まれる。エネルギーは n だけで決まり、ボーアの結果と一致する。',
 sym:[['cv',R`r,\ \rho`,'距離・無次元化した距離'],['ck',R`n,l,a_0`,'主量子数・方位量子数・ボーア半径'],['cf',R`L^{2l+1}_{n+l}`,'ラゲールの陪多項式'],['ce',R`R_{n,l}(r),\ E_n`,'動径波動関数・エネルギー']],
 body:R`$C=\hbar^2l(l+1)$ を入れた動径方程式は

$$\frac{d^2f}{dr^2}+\frac{2}{r}\frac{df}{dr}-\left[\frac{l(l+1)}{r^2}-\frac{2m}{\hbar^2}\left(\frac{e^2}{4\pi\epsilon_0 r}+E\right)\right]f=0$$

$\rho=2\kappa r$、$\kappa^2=-2mE/\hbar^2$、$\lambda=e^2m/(4\pi\epsilon_0\kappa\hbar^2)$ とおき、$S(\rho)=\rho^l e^{-\rho/2}L(\rho)$ と書くと **ラゲールの微分方程式**

$$\rho L''+(2l+2-\rho)L'+(\lambda-l-1)L=0$$

になる。[[sc-ho]] のエルミート方程式と同じく、級数 $\sum a_j\rho^j$ が有限で切れないと波動関数が発散する。切れる条件は $\lambda\ge l+1$ の整数、つまり $\lambda=\ck n=1,2,3,\dots$ で $\ck l\le \ck n-1$。このとき $\kappa=1/(na_0)$ となり

$$\ce{R_{n,l}(r)}=C_{n,l}\,\cv r^{\ck l}e^{-r/n\ck{a_0}}\,\cf{L^{2l+1}_{n+l}}\!\left(\frac{2r}{na_0}\right),\qquad \ce{E_n}=-\frac{\hbar^2}{2ma_0^2}\frac{1}{\ck n^2}=-\frac{me^4}{8\epsilon_0^2h^2n^2}$$

例：$R_{1,0}=2a_0^{-3/2}e^{-r/a_0}$、$R_{2,0}=\frac{1}{\sqrt8}a_0^{-3/2}(2-r/a_0)e^{-r/2a_0}$。エネルギーは [[sc-bohr]] の古典モデル＋量子仮説の答えと完全に一致し、$n\to\infty$ で0に近づく（準位の間隔は上ほど狭い）。

**動径波動関数の式**（$x=r/a_0$ とおき、共通の $a_0^{-3/2}$ を省いて書く）：

- $R_{1,0}=2e^{-x}$
- $R_{2,0}=\dfrac1{\sqrt8}(2-x)e^{-x/2}$
- $R_{2,1}=\dfrac1{\sqrt{24}}x\,e^{-x/2}$
- $R_{3,0}=\dfrac2{81\sqrt3}(27-18x+2x^2)e^{-x/3}$
- $R_{3,1}=\dfrac4{81\sqrt6}(6x-x^2)e^{-x/3}$
- $R_{3,2}=\dfrac4{81\sqrt{30}}x^2e^{-x/3}$

形の特徴は3つある。指数部分は $n$ だけで決まり、原点の近くでは $r^l$ に比例し（$l\ge1$ なら核の位置で0）、多項式が0になるところが動径方向の節になる。`,
 proof:[R`$\rho=2\kappa r$ で変数を変え、係数を $\kappa,\lambda$ でまとめる。`,R`$S=\rho^le^{-\rho/2}L$ を代入して整理するとラゲール方程式になる。`,R`$L=\sum a_j\rho^j$ を入れると $a_{j+1}=\frac{(l+1-\lambda)+j}{(j+1)(j+2+2l)}a_j$。`,R`級数が切れる条件 $\lambda-l-1=0,1,2,\dots$ から $\lambda=n$ は自然数、$l\le n-1$。`,R`$\kappa=1/(na_0)$ を $E=-\hbar^2\kappa^2/2m$ に入れると $E_n$。`],
 deps:['sc-h-ham','sc-ho','sc-bohr'],src:[['資料','6.2.3 配布資料 p.105–113（表6.1）']]},
{id:'sc-h-qn',s:'sc',c:10,k:'定義',t:'水素原子の波動関数と3つの量子数',sh:'量子数と軌道名',
 g:'波動関数は (n, l, m) の3つで決まり、それを「軌道」と呼ぶ。名前は n と l だけで付け（1s, 2p…）、同じ n の軌道は n² 個が同じエネルギー。',
 sym:[['ck',R`n,l,m`,'主量子数・方位量子数・磁気量子数'],['ce',R`\psi_{n,l,m}`,'水素原子の波動関数（軌道）'],['cf',R`R_{n,l},\ Y_{l,m}`,'動径部分・角度部分']],
 body:R`動径部分と角度部分を掛けたものが水素原子の波動関数：

$$\ce{\psi_{n,l,m}}(r,\theta,\phi)=\cf{R_{n,l}}(r)\,\cf{Y_{l,m}}(\theta,\phi)$$

- **主量子数** $\ck n=1,2,3,\dots$（エネルギーを決める）
- **方位量子数** $\ck l=0,1,\dots,n-1$（角運動量の大きさ。[[sc-l3d]]）
- **磁気量子数** $\ck m=-l,\dots,0,\dots,l$（角運動量の $z$ 成分）

古典論のように電子の通り道は描けないので、電子を見出す確率密度を与える波動関数そのものを **軌道** と呼ぶ。名前は $n$ の数字に、$l=0,1,2,3$ を s, p, d, f として付け、$m$ は区別しない（例：$(2,1,-1)$ は 2p）。エネルギーは $n$ だけで決まるので、同じ $n$ の軌道は $n^2$ 個が縮重する（$n=2$：2s と 2p×3 の4個）。

$|\psi|^2$ は確率そのものではなく確率密度で、微小体積 $r^2\sin\theta\,dr\,d\theta\,d\phi$ を掛けて初めて確率になる（[[sc-born]]）。`,
 deps:['sc-h-radial','sc-h-ham','sc-l3d','sc-born'],src:[['資料','6.3 配布資料 p.113–116（表6.2、表6.3、図6.1）']]},
{id:'sc-h-s',s:'sc',c:10,k:'例',t:'s 軌道：球対称と動径方向の節',sh:'s 軌道',
 g:'s 軌道は角度によらない球対称。2s は1つ、3s は2つの球面の節をもち、n が大きいほど遠くまで広がる。',
 sym:[['cv',R`r`,'核からの距離'],['ck',R`a_0`,'ボーア半径'],['ce',R`\psi_{1s},\psi_{2s},\psi_{3s}`,'s 軌道の波動関数']],
 body:R`$l=0$ では $Y_{0,0}$ が定数なので、s 軌道は $n$ によらず **球対称**。

$$\ce{\psi_{1s}}=\frac{1}{\sqrt\pi}\left(\frac{1}{a_0}\right)^{3/2}e^{-r/a_0},\qquad \ce{\psi_{2s}}=\frac{1}{\sqrt{32\pi}}\left(\frac{1}{a_0}\right)^{3/2}\left(2-\frac{\cv r}{\ck{a_0}}\right)e^{-r/2a_0}$$

どれも原点で最大になり外へ指数関数的に減るが、2s は $r=2a_0$ で、3s は $r/a_0=(9\pm\sqrt{27})/2$ で0になり、前後で符号が変わる（**節**）。$n$ が大きいほど減衰がゆるく、空間的に大きく広がる。`,
 proof:[R`$\psi_{1s}=R_{1,0}Y_{0,0}=2a_0^{-3/2}e^{-r/a_0}\cdot\dfrac1{\sqrt{4\pi}}=\dfrac1{\sqrt\pi}a_0^{-3/2}e^{-r/a_0}$。`,R`規格化の確認：$\displaystyle\int|\psi_{1s}|^2d\tau=\frac{4\pi}{\pi a_0^3}\int_0^\infty r^2e^{-2r/a_0}dr=\frac4{a_0^3}\cdot\frac{2!}{(2/a_0)^3}=1$。`,R`2s の節：$2-r/a_0=0$ から $r=2a_0$。`,R`3s の節：$27-18x+2x^2=0$ から $x=\dfrac{18\pm\sqrt{324-216}}4=\dfrac{9\pm\sqrt{27}}2$、つまり $r=1.90a_0$ と $7.10a_0$。`],
 deps:['sc-h-qn'],src:[['資料','6.4.1 配布資料 p.117–119（図6.2–6.5）']]},
{id:'sc-h-p',s:'sc',c:10,k:'例',t:'p 軌道：実関数にする線形結合',sh:'p 軌道',
 g:'m = 0 の 2p は z 方向の亜鈴型（2pz）。m = ±1 は複素数を含むが、足し引きすると x, y 方向の同じ形（2px, 2py）になる。',
 sym:[['cv',R`x,y,z`,'デカルト座標'],['ce',R`\psi_{2p_x},\psi_{2p_y},\psi_{2p_z}`,'実数の p 軌道'],['ck',R`a,b`,'線形結合の係数']],
 body:R`$m=0$ の 2p は $\phi$ を含まず $z$ 軸まわりに対称で、$z=r\cos\theta$ を使うと

$$\ce{\psi_{2p_z}}=\frac{1}{\sqrt{32\pi}}\left(\frac{1}{a_0}\right)^{5/2}e^{-r/2a_0}\cdot \cv z$$

$xy$ 面が節面の亜鈴型で、$z>0$ と $z<0$ で符号が逆。$m=\pm1$ は $e^{\pm i\phi}$ を含むので、そのままでは実数の形が描けない。

**同じエネルギーの固有関数の線形結合は、また同じエネルギーの固有関数**：$\hat H\psi_1=E\psi_1,\ \hat H\psi_2=E\psi_2$ なら $\hat H(\ck a\psi_1+\ck b\psi_2)=E(a\psi_1+b\psi_2)$。そこで

$$\ce{\psi_{2p_x}}=-\tfrac{1}{\sqrt2}(\psi_{m=+1}-\psi_{m=-1})\propto \cv x\,e^{-r/2a_0},\qquad \ce{\psi_{2p_y}}=\tfrac{i}{\sqrt2}(\psi_{m=+1}+\psi_{m=-1})\propto \cv y\,e^{-r/2a_0}$$

とすると虚数が消え、2pz と同じ形で向きだけ $x,y$ に変わった軌道になる。3p も同じ形だが、動径部分 $(6-r/a_0)$ のため $r=6a_0$ にも球面の節が加わり、2p より大きく広がる。`,
 proof:[R`$Y_{1,1}-Y_{1,-1}=-\sqrt{\dfrac3{8\pi}}\sin\theta\,(e^{i\phi}+e^{-i\phi})=-\sqrt{\dfrac3{2\pi}}\sin\theta\cos\phi$。$-\dfrac1{\sqrt2}$ を掛けると $\sqrt{\dfrac3{4\pi}}\sin\theta\cos\phi=\sqrt{\dfrac3{4\pi}}\dfrac xr$。`,R`$Y_{1,1}+Y_{1,-1}=-\sqrt{\dfrac3{8\pi}}\sin\theta\,(e^{i\phi}-e^{-i\phi})=-2i\sqrt{\dfrac3{8\pi}}\sin\theta\sin\phi$。$\dfrac i{\sqrt2}$ を掛けると $\sqrt{\dfrac3{4\pi}}\dfrac yr$。`,R`$R_{2,1}=\dfrac1{\sqrt{24}}a_0^{-5/2}re^{-r/2a_0}$ を掛けると $r$ が約分され、係数は $\dfrac1{\sqrt{24}}\sqrt{\dfrac3{4\pi}}=\dfrac1{\sqrt{32\pi}}$。$\psi_{2p_x}=\dfrac1{\sqrt{32\pi}}a_0^{-5/2}x\,e^{-r/2a_0}$。`,R`$\dfrac1{\sqrt2}$ を掛けるのは規格化のため。直交する2つの規格化された関数の和と差は、長さが $\sqrt2$ 倍になる。`,R`注意：$\psi_{2p_x}$ と $\psi_{2p_y}$ は $\hat L_z$ の固有関数ではない。$m=\pm1$ を半分ずつ含むので、$2p_x$ に $m=+1$、$2p_y$ に $m=-1$ と対応させるのは誤り。`],
 deps:['sc-h-qn','sc-eigen'],src:[['資料','6.4.2–6.4.3 配布資料 p.119–125（図6.6–6.13）']]},
{id:'sc-h-d',s:'sc',c:10,k:'例',t:'3d 軌道の5つの形',sh:'3d 軌道',
 g:'3d は m = 0 の 3dz² と、線形結合で実数にした 3dzx, 3dyz, 3dxy, 3dx²−y² の5つ。',
 sym:[['cv',R`x,y,z`,'デカルト座標'],['ce',R`\psi_{3d}`,'3d 軌道']],
 body:R`$l=2$ の5つの軌道は、それぞれ式の形から名前が付く（共通因子 $e^{-r/3a_0}$）。

- $m=0$：$\psi\propto 3\cv z^2-r^2$（**3dz²**）。$\cos\theta=\pm1/\sqrt3$ の円錐面が節。
- $m=\pm1$ の線形結合：$\psi\propto zx$（**3dzx**）、$yz$（**3dyz**）
- $m=\pm2$ の線形結合：$\psi\propto x^2-y^2$（**3dx²−y²**）、$xy$（**3dxy**）

作り方は [[sc-h-p]] と同じで、$e^{\pm i\phi},e^{\pm2i\phi}$ の虚数部分を足し引きで消す。式に $y$ や $z$ が見えなくても指数部分の $r=\sqrt{x^2+y^2+z^2}$ が含むので、その方向にも減衰する。`,
 proof:[R`$m=0$：$R_{3,2}Y_{2,0}\propto r^2(3\cos^2\theta-1)e^{-r/3a_0}=(3z^2-r^2)e^{-r/3a_0}$。係数まで書くと $\psi_{3d_{z^2}}=\dfrac1{81\sqrt{6\pi}}a_0^{-7/2}(3z^2-r^2)e^{-r/3a_0}$。`,R`$m=\pm1$：$r^2\sin\theta\cos\theta\cos\phi=(r\cos\theta)(r\sin\theta\cos\phi)=zx$、$\sin\phi$ のほうは $yz$。`,R`$m=\pm2$：$r^2\sin^2\theta\cos2\phi=r^2\sin^2\theta(\cos^2\phi-\sin^2\phi)=x^2-y^2$、$r^2\sin^2\theta\sin2\phi=2xy$。`],
 deps:['sc-h-p'],src:[['資料','6.4.4 配布資料 p.125–129（図6.14–6.18）']]},
{id:'sc-h-nodes',s:'sc',c:10,k:'定理',t:'水素原子軌道の節面の数',sh:'節面の数',
 g:'動径方向の節は n − l − 1 個、角度方向の節は l 個で、合計 n − 1 個。',
 sym:[['ck',R`n,l`,'主量子数・方位量子数']],
 body:R`1s から 3d までの節面を数えると

- 動径方向（球面）：$\ck n-\ck l-1$ 個（1s:0、2s:1、2p:0、3s:2、3p:1、3d:0）
- 角度方向（平面・円錐面）：$\ck l$ 個（s:0、p:1、d:2）
- 合計：$n-1$ 個

$n$ が大きいほど軌道は広がり、節も増える。1次元の箱 [[sc-box1d]] で $\psi_n$ が $n-1$ 個の節をもつのと同じ傾向。`,
 deps:['sc-h-s','sc-h-p','sc-h-d'],src:[['資料','6.5 配布資料 p.129（表6.4）']]},
{id:'sc-h-rdf',s:'sc',c:10,k:'定義',t:'動径分布関数',sh:'動径分布関数',
 g:'核から r〜r+dr の球殻に電子がいる確率は r²|R|² dr。1s では r = a0（ボーア半径）で最大になる。',
 sym:[['ce',R`P(r)`,'動径分布関数'],['cf',R`R_{n,l}`,'動径波動関数'],['ck',R`a_0`,'ボーア半径']],
 body:R`$|\psi|^2$ は1点での確率密度なので、1s では原点で最大に見える。しかし半径 $r$ の点は球面全体に広がっているので、全角度で足し合わせる必要がある。$Y_{l,m}$ が規格化されていることから

$$\ce{P(r)}\,dr=\int_0^{2\pi}\!\!\int_0^\pi|\psi|^2r^2\sin\theta\,dr\,d\theta\,d\phi=r^2|\cf{R_{n,l}}(r)|^2dr,\qquad \int_0^\infty P\,dr=1$$

$r^2$ は球殻の面積 $4\pi r^2$ に対応する因子。1s では $P_{1s}=4r^2a_0^{-3}e^{-2r/a_0}$ で、$r=0$ では殻の体積が0なので0、外では指数減衰で0。$dP/dr=0$ から最大は $r=\ck{a_0}$ で、[[sc-bohr]] のボーア半径と一致する。角度依存のある 2pz でも同じ式 $P=r^2|R_{2,1}|^2$ になる。

::fig h1s

**図の読み方**：原点では $\psi_{1s}$ と $|\psi_{1s}|^2$ が最大（1点あたりの確率密度は核の位置で最も高い）なのに、$P_{1s}$ は0から始まる。$P$ は「半径 $r$ の薄い球殻全体」に電子がいる確率で、殻の体積 $4\pi r^2dr$ が $r\to0$ で0になるからである。$r$ が大きくなると $r^2$ は増え、$e^{-2r/a_0}$ は減る。この増加と減少がつり合う点が最大で

$$\frac{dP_{1s}}{dr}=\frac{8r}{a_0^3}\left(1-\frac{r}{a_0}\right)e^{-2r/a_0}=0\ \Rightarrow\ r=a_0$$

「最も電子を見いだしやすい距離」は、確率密度が最大の位置（原点）とは別物である。

**ほかの軌道の極大の位置**（$P(r)=r^2R_{n,l}^2$ から本サイトで計算）：

- 1s：$a_0$
- 2s：$0.76a_0$（小さい山）と $5.24a_0$　／　2p：$4a_0$
- 3s：$0.74a_0$、$4.19a_0$、$13.1a_0$　／　3p：$3a_0$、$12a_0$　／　3d：$9a_0$

極大の数は $n-l$ 個で、動径方向の節 $n-l-1$ 個の間と外側に1つずつある。$l=n-1$（1s、2p、3d）では極大が1つだけで、その位置はちょうど $n^2a_0$、つまりボーアの軌道半径と一致する。同じ $n$ で比べると、$l$ が小さい軌道ほど核の近くに小さな山をもつ。この山が、多電子原子で 2s が 2p より安定になる理由になる（[[sc-orb-energy]]）。

::cite 出典：『構造化学2026 配布資料』PDF p.130–131（§6.6.1、式(6.38)(6.39)、図6.19、$dP_{1s}/dr$ の計算）。`,
 proof:[R`1s の極大：$P\propto r^2e^{-2r/a_0}$、$\dfrac{dP}{dr}\propto\left(2r-\dfrac{2r^2}{a_0}\right)e^{-2r/a_0}=0$ から $r=a_0$。`,R`2s の極大：$rR_{2,0}\propto(2x-x^2)e^{-x/2}$ を微分して0とおくと $x^2-6x+4=0$、$x=3\pm\sqrt5=0.76,\ 5.24$。`,R`2p の極大：$rR_{2,1}\propto x^2e^{-x/2}$ から $2x-\dfrac{x^2}2=0$、$x=4$。`,R`半径 $a_0$ の球の中に 1s 電子がいる確率：$\displaystyle\int_0^{a_0}P_{1s}dr=1-5e^{-2}=0.323$。最大の位置より外側にいる確率のほうが大きい。$2a_0$ までなら $1-13e^{-4}=0.762$。`],
 deps:['sc-h-qn','sc-born'],src:[['資料','6.6.1 配布資料 p.129–132（図6.19）']]},
{id:'sc-h-bohr',s:'sc',c:10,k:'例',t:'r の期待値とボーアモデルとの比較',sh:'⟨r⟩ とボーアモデル',
 g:'s 軌道の ⟨r⟩ は 1.5 n² a0 で、ボーアの周回半径 n² a0 のちょうど1.5倍。エネルギーは完全に一致する。',
 sym:[['ce',R`\langle r\rangle`,'核と電子の平均距離'],['ck',R`a_0,n`,'ボーア半径・主量子数']],
 body:R`期待値 [[sc-expect]] を計算すると（積分公式 $\int_0^\infty x^ne^{-\alpha x}dx=n!/\alpha^{n+1}$）

$$\ce{\langle r\rangle}_{1s}=\tfrac32a_0,\quad \langle r\rangle_{2s}=6a_0,\quad \langle r\rangle_{2p_z}=5a_0,\quad \langle r\rangle_{3s}=\tfrac{27}{2}a_0$$

s 軌道では $\langle r\rangle=1.5\,\ck n^2\ck{a_0}$ で、ボーアモデルの周回半径 $n^2a_0$ の1.5倍に正確に一致。$n=1$ では $P(r)$ の最大位置も $a_0$ に一致する。一方 $n\ge2$ では節があるので、ボーアモデルとは比べにくい。

エネルギーは完全一致（[[sc-h-radial]]）するので、エネルギーと大きさの点ではボーアモデルは水素原子をよく説明する。ただし $\langle r\rangle$ は位置の決まらない電子の平均距離で、電子が半径 $\langle r\rangle$ を回っているわけではない。

**一般の式**（本サイトによる補足）：$\langle r\rangle_{n,l}=\dfrac{a_0}2\left[3n^2-l(l+1)\right]$。s 軌道（$l=0$）で $1.5n^2a_0$、2p で $5a_0$、3p で $12.5a_0$、3d で $10.5a_0$。`,
 proof:[R`角度部分は規格化されているので $\langle r\rangle=\displaystyle\int_0^\infty r\,P(r)\,dr=\int_0^\infty r^3R_{n,l}^2\,dr$。`,R`1s：$\dfrac4{a_0^3}\displaystyle\int_0^\infty r^3e^{-2r/a_0}dr=\frac4{a_0^3}\cdot3!\left(\frac{a_0}2\right)^4=\frac32a_0$。`,R`2s（$x=r/a_0$）：$\dfrac{a_0}8\displaystyle\int_0^\infty x^3(2-x)^2e^{-x}dx=\frac{a_0}8(4\cdot3!-4\cdot4!+5!)=\frac{48}8a_0=6a_0$。`,R`2p：$\dfrac{a_0}{24}\displaystyle\int_0^\infty x^5e^{-x}dx=\frac{5!}{24}a_0=5a_0$。`],
 deps:['sc-h-rdf','sc-expect','sc-bohr'],src:[['資料','6.6.2–6.7 配布資料 p.132–133（表6.5）']]},
{id:'sc-q10',s:'sc',c:10,k:'演習',t:'確認問題 6：水素原子',sh:'確認問題 6',
 g:'許される量子数、節の数、確率と期待値の計算、軌道の見分け方。',
 sym:[],
 body:R`本サイトで作った確認問題（資料にはない）。

**(1)** 次の $(n,l,m)$ のうち許されないものを選び、理由を述べよ。$(2,2,0)$、$(3,1,-1)$、$(1,0,1)$、$(4,0,0)$

**(2)** 4s、4p、4d、4f の動径方向の節と角度方向の節の数を答えよ。$n=4$ の軌道は全部でいくつあるか。

**(3)** 1s の $\left\langle\dfrac1r\right\rangle$ を求め、ポテンシャルエネルギーと運動エネルギーの期待値を eV で答えよ。

**(4)** 1s 電子が $r>a_0$ にいる確率を求めよ。

**(5)** $\psi\propto x\left(6-\dfrac r{a_0}\right)e^{-r/3a_0}$ はどの軌道か。節面をすべて挙げよ。`,
 proof:[R`(1) $(2,2,0)$ は $l\le n-1$ に、$(1,0,1)$ は $|m|\le l$ に反する。`,R`(2) 動径 $n-l-1$：3, 2, 1, 0。角度 $l$：0, 1, 2, 3。合計はどれも3。軌道の数は $1+3+5+7=16=4^2$。`,R`(3) $\left\langle\frac1r\right\rangle=\frac4{a_0^3}\int_0^\infty re^{-2r/a_0}dr=\frac1{a_0}$。$\langle U\rangle=-\dfrac{e^2}{4\pi\epsilon_0a_0}=-27.2$ eV。$\langle K\rangle=E-\langle U\rangle=-13.6+27.2=+13.6$ eV。古典モデルの $K=-E$、$U=2E$（[[sc-classical-limit]]）と同じ関係が平均値で成り立つ。`,R`(4) $1-0.323=5e^{-2}=0.677$。`,R`(5) 指数が $e^{-r/3a_0}$ なので $n=3$、$x$ に比例するので $3p_x$。節面は $yz$ 平面（$x=0$）と半径 $6a_0$ の球面の2つで、$n-1=2$ と合う。`],
 deps:['sc-h-qn','sc-h-rdf','sc-h-nodes'],src:[['本サイト','自作の確認問題と解答']]}
);
