/* 構造化学　第12章 8 水素分子イオン（8 項目） */
NODES.push(
{id:'sc-h2p-ham',s:'sc',c:12,k:'定義',t:'水素分子イオンとボルン–オッペンハイマー近似',sh:'水素分子イオン',
 g:'電子1個・核2個の H₂⁺ が最も単純な分子。核は重いので止まっているとみなし（ボルン–オッペンハイマー近似）、核間距離 R を定数として電子だけの方程式を考える。',
 sym:[['cv',R`r_A,r_B`,'核 A・B から電子までの距離'],['ck',R`R`,'核間距離（定数とみなす）'],['cf',R`\hat H`,'ハミルトニアン']],
 body:R`H₂⁺ のハミルトニアンは

$$\cf{\hat H}=-\frac{\hbar^2}{2m}\nabla^2-\frac{e^2}{4\pi\epsilon_0\cv{r_A}}-\frac{e^2}{4\pi\epsilon_0\cv{r_B}}+\frac{e^2}{4\pi\epsilon_0\ck R}$$

各項は電子の運動エネルギー、核 A・核 B と電子の引力、核どうしの反発（正）。核は電子よりずっと重いので動かないと近似すると（**ボルン–オッペンハイマー近似**、電子と核の運動の分離）、$R$ は定数になり厳密に解ける。ただしこの解き方は電子1個の分子にしか使えないので、以降はさまざまな分子に使える近似法（[[sc-lcao]]、[[sc-variation]]）を学ぶ。2個以上の電子がある分子は、原子と同じく電子間反発のため解析的に解けない（[[sc-many-ham]]）。`,
 deps:['sc-h-ham','sc-many-ham'],src:[['資料','8.1 配布資料 p.151–152（図8.1）']]},
{id:'sc-lcao',s:'sc',c:12,k:'定義',t:'分子軌道の LCAO 近似',sh:'LCAO 近似',
 g:'分子軌道を、各原子の原子軌道の線形結合 ψ = c_A φ_A + c_B φ_B で近似する。',
 sym:[['ce',R`\psi`,'分子軌道'],['cf',R`\phi_A,\phi_B`,'原子 A・B の原子軌道'],['ck',R`c_A,c_B`,'係数']],
 body:R`分子の電子は2つの核を包むように分布するはずで、その波動関数を **分子軌道** と呼ぶ。

核間距離がとても大きいとき、電子が核 A の近くにいれば核 B は無視でき、波動関数は水素原子の軌道 $\phi_A$ になる。B の近くなら $\phi_B$。実際の分子はその中間だと考えると

$$\ce{\psi}=\ck{c_A}\cf{\phi_A}+\ck{c_B}\cf{\phi_B}$$

と近似できる。これを **LCAO（Linear Combination of Atomic Orbitals）近似** という。係数の決め方は [[sc-variation]]。`,
 deps:['sc-h2p-ham','sc-h-qn'],src:[['資料','8.2 配布資料 p.152']]},
{id:'sc-variation',s:'sc',c:12,k:'定理',t:'変分原理',sh:'変分原理',
 g:'どんな試行関数でハミルトニアンの期待値を計算しても、真の基底状態エネルギー E₀ より下にはならない。だから期待値が最小になるように関数を選べばよい。',
 sym:[['cv',R`\chi`,'試行関数'],['ck',R`E_0\le E_1\le\cdots`,'エネルギー固有値'],['cf',R`\phi_n`,'固有関数'],['ce',R`E[\chi]`,'試行関数のエネルギー']],
 body:R`固有関数 $\phi_0,\phi_1,\dots$（規格直交、[[sc-eigen]]）で任意の規格化された関数を展開する：$\chi=\sum a_n\phi_n$、$\sum|a_n|^2=1$。$\hat H\phi_n=E_n\phi_n$ を使うと

$$\ce{E[\chi]}=\int\chi^*\hat H\chi\,d\tau=\sum_n|a_n|^2\ck{E_n}\ \ge\ \ck{E_0}$$

等号は $a_0=1$、ほかがすべて0、つまり $\chi=\phi_0$ のときだけ。$\chi$ が真の基底状態に近いほど $|a_0|^2$ が1に近づき、$E$ は $E_0$ に近づく。

**変分原理**：任意の関数で計算したハミルトニアンの期待値は、真の基底状態に一致するときに最小値 $E_0$ を取る。

規格化されていない試行関数では $E=\int\chi^*\hat H\chi\,d\tau\big/\int\chi^*\chi\,d\tau$ を最小にする。得られるのは試行関数の範囲内での最適解で、厳密解とは限らない。固有関数で展開できることは、量子論の講義の [[thm-completeness]] にあたる。`,
 proof:[R`$\chi=\sum a_n\phi_n$ に $\hat H$ を作用させると $\sum a_nE_n\phi_n$。`,R`左から $\chi^*$ を掛けて積分し、規格直交性で交差項を消すと $\sum|a_n|^2E_n$。`,R`$E_n\ge E_0$ と $\sum|a_n|^2=1$ から $\sum|a_n|^2E_n\ge E_0$。`],
 deps:['sc-eigen','sc-expect','thm-completeness'],src:[['資料','8.3 配布資料 p.152–154']]},
{id:'sc-secular',s:'sc',c:12,k:'定理',t:'永年方程式と H₂⁺ のエネルギー',sh:'永年方程式',
 g:'LCAO のエネルギーを係数で微分して0とおくと連立方程式になり、自明でない解がある条件（行列式 = 0）から E = (α+β)/(1+S) と (α−β)/(1−S) が出る。',
 sym:[['ck',R`\alpha,\beta,S`,'クーロン積分・共鳴積分・重なり積分'],['ck',R`c_A,c_B`,'係数'],['ce',R`E_1,E_2`,'2つのエネルギー']],
 body:R`$\psi=c_A\phi_A+c_B\phi_B$ を [[sc-variation]] の式に入れ、積分をまとめる。A と B は同じ水素原子なので

$$H_{AA}=H_{BB}=\ck\alpha,\qquad H_{AB}=H_{BA}=\ck\beta,\qquad \int\phi_A^*\phi_B\,d\tau=\ck S$$

$E$ が最小になる条件 $\partial E/\partial c_A^*=\partial E/\partial c_B^*=0$ から

$$\begin{pmatrix}E-\alpha & ES-\beta\\ ES-\beta & E-\alpha\end{pmatrix}\begin{pmatrix}c_A\\ c_B\end{pmatrix}=\begin{pmatrix}0\\0\end{pmatrix}$$

行列に逆行列があると $c_A=c_B=0$ しか解がない。意味のある解をもつ条件は行列式が0（**永年方程式**）：

$$\begin{vmatrix}E-\alpha & ES-\beta\\ ES-\beta & E-\alpha\end{vmatrix}=0\quad\Longrightarrow\quad \ce{E_1}=\frac{\alpha+\beta}{1+S},\qquad \ce{E_2}=\frac{\alpha-\beta}{1-S}$$

量子論の講義の言葉でいえば、$\phi_A$ と $\phi_B$ が張る2次元の部分空間の中でハミルトニアンの固有値を求めていることにあたる（ただし $\phi_A,\phi_B$ は直交していないので $S$ が入る）。各積分の中身は [[sc-integrals]]。`,
 proof:[R`分子 $\int\psi^*\hat H\psi$ と分母 $\int\psi^*\psi$ を展開し、$\alpha,\beta,S$ で書く。`,R`$(c_A^*c_A+c_B^*c_B)E+(c_A^*c_B+c_B^*c_A)ES=(\dots)\alpha+(\dots)\beta$ を $c_A^*$ で微分し、$\partial E/\partial c_A^*=0$ を使う。`,R`$c_A(E-\alpha)+c_B(ES-\beta)=0$、同様に $c_B$ についても。`,R`行列式 $(1-S^2)E^2-2(\alpha-\beta S)E+(\alpha^2-\beta^2)=0$ を解く。`],
 deps:['sc-lcao','sc-variation'],src:[['資料','8.4.1 配布資料 p.155–157']]},
{id:'sc-integrals',s:'sc',c:12,k:'定義',t:'重なり積分・クーロン積分・共鳴積分',sh:'S, α, β の意味',
 g:'S は2つの 1s 軌道の重なり具合、α は片方の原子にいる電子のエネルギー（＋核間反発）、β は重なり部分の電子がもたらすエネルギー。β ≈ αS と見積もれる。',
 sym:[['ck',R`S,\alpha,\beta`,'重なり・クーロン・共鳴積分'],['ck',R`E_{1s},R`,'水素 1s のエネルギー・核間距離'],['cf',R`\phi_A,\phi_B`,'水素の 1s 軌道']],
 body:R`原子軌道には水素の 1s を使う（$R$ が大きいとき分子軌道は 1s に一致するので）：$\phi_A=\frac{1}{\sqrt\pi}a_0^{-3/2}e^{-r_A/a_0}$、$\phi_B$ も同様。

- **重なり積分** $\ck S=\int\phi_A^*\phi_B\,d\tau$：$R=0$ で1、$R$ が大きいと0。
- **クーロン積分**

$$\ck\alpha=\int\phi_A^*\hat H\phi_A\,d\tau=E_{1s}-\frac{1}{4\pi\epsilon_0}\int\frac{e^2|\phi_A|^2}{r_B}d\tau+\frac{e^2}{4\pi\epsilon_0R}$$

第1項は水素原子のエネルギー、第2項は「A の電子と核 B の引力」、第3項は核間反発。$R$ が小さいと大きな正、大きいと $E_{1s}$ に近づく。

- **共鳴積分**

$$\ck\beta=\int\phi_B^*\hat H\phi_A\,d\tau=E_{1s}S-\frac{1}{4\pi\epsilon_0}\int\frac{e^2\phi_B^*\phi_A}{r_B}d\tau+\frac{e^2}{4\pi\epsilon_0R}S$$

第2項は「2つの軌道の重なり部分にいる電子と核 B の引力」。$\beta$ は $R\approx0.08$ nm で極小をとり（本サイトで計算した値）、その後0に近づく。

第2項の $r_B$ を定数とみなす粗い近似では $\beta\approx\alpha S$。$S$ が1に近い領域ではよく合う。

**積分を実行した結果**（本サイトによる補足）：$\rho=R/a_0$、$E_h=\dfrac{e^2}{4\pi\epsilon_0a_0}=27.2$ eV とすると

$$S=e^{-\rho}\left(1+\rho+\frac{\rho^2}3\right),\qquad \alpha=E_{1s}+E_h\,e^{-2\rho}\left(1+\frac1\rho\right)$$

$$\beta=E_{1s}S+E_h\left[\frac S\rho-(1+\rho)e^{-\rho}\right]$$

平衡核間距離 $R=0.132$ nm（$\rho=2.49$）では $S=0.460$、$\alpha=-13.35$ eV、$\beta=-9.10$ eV。$\alpha S=-6.14$ eV と比べて $\beta$ のほうが低く、$\delta=\beta-\alpha S=-2.96$ eV。この差が結合をつくる。`,
 deps:['sc-secular','sc-h-s'],src:[['資料','8.4.2–8.4.5 配布資料 p.157–162（図8.2–8.6）']]},
{id:'sc-bonding',s:'sc',c:12,k:'定理',t:'結合性軌道と反結合性軌道',sh:'結合性・反結合性軌道',
 g:'φA + φB（同位相）はエネルギー E₁ が R = 0.132 nm で極小になり結合をつくる。φA − φB（逆位相）は核の間に節があり、近づくほど不安定で結合しない。',
 sym:[['ce',R`\psi_1,\psi_2`,'結合性・反結合性軌道'],['ck',R`S,\alpha,\beta`,'重なり・クーロン・共鳴積分'],['cf',R`\phi_A,\phi_B`,'原子軌道']],
 body:R`$E_1$ を連立方程式に戻すと $c_A=c_B$、$E_2$ では $c_B=-c_A$。規格化すると

$$\ce{\psi_1}=\frac{\cf{\phi_A}+\cf{\phi_B}}{\sqrt{2(1+\ck S)}}\quad\Big(E_1=\frac{\alpha+\beta}{1+S}\Big),\qquad \ce{\psi_2}=\frac{\phi_A-\phi_B}{\sqrt{2(1-S)}}\quad\Big(E_2=\frac{\alpha-\beta}{1-S}\Big)$$

$R\to\infty$ では両方とも水素原子の $E_{1s}$。近づけると $E_2$ は単調に上がり、離れ離れが最も安定なので結合しない。$E_1$ は下がり、$R=0.132$ nm で最小。近づきすぎると核間反発で急に上がる。**近づくとエネルギーが下がること** が分子をつくる原動力。

::fig h2p

**図の読み方**：右端（$R$ が大きい）では $E_1,E_2$ とも水素原子の $E_{1s}=-13.6$ eV に収束する（解離極限：水素原子＋陽子）。$E_2$ は $R$ を縮めると単調に上がるだけで極小がない（結合しない）。$E_1$ は $R=0.132$ nm で極小（約 $-15.4$ eV、解離極限より約 1.8 eV 低い）をもち、これが **この近似での** H₂⁺ の平衡核間距離。厳密に解いた値は $R=0.106$ nm、約 $-16.4$ eV（解離極限より約 2.8 eV 低い）で、1s 軌道2つだけの LCAO は結合を実際より長く弱く見積もる。真の値より低くならないのは変分原理（[[sc-variation]]）のとおり。極小より短距離側で $E_1$ が急上昇するのは核どうしのクーロン反発 $e^2/4\pi\varepsilon_0R$ が効くため。

::cite 出典：『構造化学2026 配布資料』PDF p.162–163（§8.4.6、図8.7、脚注12–13）。極小の深さ（約 −15.4 eV）は図から読める値と、本サイトの再計算値。厳密解の値は資料になく、本サイトで追加。

$\psi_1$（**結合性軌道**）では2つの軌道が同位相で強め合い、核の間にも電子がいて核間反発を和らげる。$\psi_2$（**反結合性軌道**）は逆位相で核の間に節があり、そこに電子がいない。核間領域の電子は結合の形成に **貢献している**（電子–核の引力なども効くので、これだけが原因とは言い切れない）。`,
 proof:[R`$E_1$ を代入した式から $(\beta-\alpha S)c_A+(\alpha S-\beta)c_B=0$、よって $c_A=c_B=c$。`,R`規格化 $|c|^2(2+2S)=1$ から $c=1/\sqrt{2(1+S)}$。`,R`$E_2$ についても同様に $c_B=-c_A$、$c=1/\sqrt{2(1-S)}$。`],
 deps:['sc-secular','sc-integrals'],src:[['資料','8.4.6–8.5 配布資料 p.162–166（図8.7–8.8、表8.1）']]},
{id:'sc-mo-diagram',s:'sc',c:12,k:'概念',t:'エネルギーダイアグラム',sh:'エネルギーダイアグラム',
 g:'左右に原子軌道、中央に分子軌道を横線で描く。反結合性軌道が上がる量 |Δ*| は、結合性軌道が下がる量 |Δ| より大きい。',
 sym:[['ce',R`\Delta,\ \Delta^*`,'結合性の安定化・反結合性の不安定化'],['ck',R`\delta,S`,'β − αS のずれ・重なり積分'],['ck',R`E_{1s}`,'水素 1s のエネルギー']],
 body:R`原子軌道 $\phi_A,\phi_B$ を左右に同じ高さの横線で描き、その間に分子軌道 $\psi_1$（下）と $\psi_2$（上）を描いて、どの原子軌道からできたかを点線で結ぶ。電子は矢印で書き込む。

$\beta=\alpha S+\ck\delta$ と書き直すと

$$E_1=\alpha+\frac{\delta}{1+S},\qquad E_2=\alpha-\frac{\delta}{1-S}$$

平衡核間距離（$R\approx0.132$ nm）付近では $\alpha\approx E_{1s}$、$\delta<0$ なので

$$E_1\approx E_{1s}+\ce\Delta,\quad E_2\approx E_{1s}-\ce{\Delta^*},\qquad \Delta=\frac{\delta}{1+S},\ \Delta^*=\frac{\delta}{1-S}$$

ここでの $\Delta,\Delta^*$ は $\delta$ と同じく **負の数** で、$E_1$ は $|\Delta|$ だけ下がり、$E_2$ は $|\Delta^*|$ だけ上がる。

$0\le S\le1$ より $|\Delta|\le|\Delta^*|$：**反結合性軌道の不安定化のほうが、結合性軌道の安定化より大きい**。H₂⁺ では電子が $\psi_1$ に入るので、水素原子＋陽子に分かれるより分子のほうが安定。`,
 proof:[R`$\beta=\alpha S+\delta$ を入れると $E_1=\dfrac{\alpha+\alpha S+\delta}{1+S}=\alpha+\dfrac\delta{1+S}$。`,R`$E_2=\dfrac{\alpha-\alpha S-\delta}{1-S}=\alpha-\dfrac\delta{1-S}$。`,R`$R=0.132$ nm の数値（[[sc-integrals]]）を入れると $\Delta=-2.96/1.460=-2.02$ eV、$\Delta^*=-2.96/0.540=-5.47$ eV。$E_1=-15.4$ eV、$E_2=-7.9$ eV。`,R`$|\Delta^*|$ は $|\Delta|$ の約2.7倍。差のもとは $S$ で、$S=0$ なら等しくなる。`],
 deps:['sc-bonding'],src:[['資料','8.6 配布資料 p.165–168（図8.9–8.10）']]},
{id:'sc-q12',s:'sc',c:12,k:'演習',t:'確認問題 8：変分法と分子軌道',sh:'確認問題 8',
 g:'変分原理の計算練習、永年方程式の解き方、結合性軌道の電子密度。',
 sym:[],
 body:R`本サイトで作った確認問題（資料にはない）。

**(1)** 幅 $L$ の箱の基底状態を、試行関数 $\chi=x(L-x)$ で近似する。エネルギーを求め、厳密な値と比べよ。

**(2)** $S=0$ とみなして、$\alpha=-13$ eV、$\beta=-3$ eV の永年方程式を解き、エネルギーと規格化した係数を求めよ。

**(3)** 核の中点で、$\psi_1$ と $\psi_2$ の電子密度はそれぞれいくらか。$\phi_A$ と $\phi_B$ の中点での値を $\phi_0$ とする。別々の原子に電子が半分ずついる場合の密度 $\frac12(\phi_A^2+\phi_B^2)$ と比べよ。`,
 proof:[R`(1) $\int_0^L\chi^2dx=\dfrac{L^5}{30}$。$\hat H\chi=-\dfrac{\hbar^2}{2m}(-2)=\dfrac{\hbar^2}m$ なので $\int\chi\hat H\chi\,dx=\dfrac{\hbar^2}m\cdot\dfrac{L^3}6$。$E=\dfrac{5\hbar^2}{mL^2}$。`,R`厳密な値は $\dfrac{h^2}{8mL^2}=\dfrac{\pi^2\hbar^2}{2mL^2}=4.935\dfrac{\hbar^2}{mL^2}$。試行関数のほうが1.3%高い。変分原理のとおり、下回ることはない。`,R`(2) $(E-\alpha)^2=\beta^2$ から $E=\alpha\pm\beta$、つまり $-16$ eV と $-10$ eV。係数は $c_A=c_B=\frac1{\sqrt2}$（低いほう）と $c_A=-c_B=\frac1{\sqrt2}$。$\beta$ が負なので、$\alpha+\beta$ のほうが低い。`,R`(3) $\psi_1^2=\dfrac{(2\phi_0)^2}{2(1+S)}=\dfrac{2\phi_0^2}{1+S}$、$\psi_2^2=0$。別々の場合は $\phi_0^2$。$S<1$ なので $\psi_1$ では増え、$\psi_2$ では節になって0になる。`],
 deps:['sc-variation','sc-secular','sc-bonding'],src:[['本サイト','自作の確認問題と解答']]}
);
