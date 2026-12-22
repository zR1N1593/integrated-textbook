/* 構造化学　第5章 3.6 2原子分子の振動（4 項目） */
NODES.push(
{id:'sc-reduced',s:'sc',c:5,k:'定理',t:'2原子の振動と換算質量',sh:'換算質量',
 g:'ばねでつながった2原子の重心は等速運動し、原子間距離の伸び縮みは質量 μ の1つの質点の単振動として書ける。',
 sym:[['ck',R`m_1,m_2,k`,'原子の質量・ばね定数'],['ce',R`\mu`,'換算質量'],['cv',R`x`,'ばねの伸び']],
 body:R`2原子それぞれの運動方程式を足すと重心の加速度は0（重心は等速運動）。差をとり、ばねの伸び $x=z_2-z_1-r_e$ を使うと

$$\ce\mu\frac{d^2\cv x}{dt^2}=-\ck k\cv x,\qquad \ce\mu=\left(\frac1{\ck{m_1}}+\frac1{\ck{m_2}}\right)^{-1}=\frac{m_1m_2}{m_1+m_2}$$

解は角振動数 $\omega=\sqrt{k/\mu}$ の単振動 $x(t)=X\cos(\omega t-\phi)$。分子の振動は換算質量 $\mu$ の質点の単振動に置き換えられる。回転（[[sc-rot2d]]）でも同じ $\mu$ が現れる。`,
 proof:[R`ばねの伸びを $x=z_2-z_1-r_e$ とすると、$m_1\ddot z_1=+kx$、$m_2\ddot z_2=-kx$（伸びていれば互いに引き寄せられる）。`,R`足すと $m_1\ddot z_1+m_2\ddot z_2=0$。重心 $Z=\dfrac{m_1z_1+m_2z_2}{m_1+m_2}$ について $\ddot Z=0$、つまり等速運動。`,R`差をとると $\ddot x=\ddot z_2-\ddot z_1=-\dfrac{kx}{m_2}-\dfrac{kx}{m_1}=-k\left(\dfrac1{m_1}+\dfrac1{m_2}\right)x=-\dfrac k\mu x$。`,R`極端な場合：$m_2\gg m_1$ なら $\mu\approx m_1$（重いほうは動かない）。$m_1=m_2=m$ なら $\mu=m/2$。`],
 src:[['資料','3.6.1 配布資料 p.46–49（図3.11–3.12）']]},
{id:'sc-ho',s:'sc',c:5,k:'定理',t:'1次元調和振動子',sh:'調和振動子',
 g:'ばねのポテンシャル ½kx² ではエネルギーが ℏω(v + ½) と等間隔に並ぶ。最低でも ℏω/2 のゼロ点エネルギーがある。',
 sym:[['cv',R`x,\ \xi`,'変位・無次元座標'],['ck',R`k,\mu,\omega,\beta`,'ばね定数・換算質量・角振動数・定数'],['cf',R`H(\xi)`,'エルミート多項式'],['ce',R`E_v,\ \psi_0`,'エネルギー・基底状態の波動関数']],
 body:R`$$-\frac{\hbar^2}{2\ck\mu}\frac{d^2\cv\psi}{dx^2}+\frac12\ck k\cv x^2\cv\psi=E\cv\psi$$

$\ck\beta=\sqrt{k\mu}/\hbar$、$\cv\xi=\sqrt\beta\,x$、$\psi=e^{-\xi^2/2}\cf{H(\xi)}$ と置くと、エルミートの微分方程式 $H''-2\xi H'+(\epsilon-1)H=0$ になる。級数解が発散しないためには級数が途中で切れる必要があり、$\epsilon=2v+1$。

$$\ce{E_v}=\hbar\ck\omega\left(v+\tfrac12\right),\quad \ck\omega=\sqrt{\ck k/\ck\mu},\qquad \ce{\psi_0(x)}=\left(\frac{\ck\beta}{\pi}\right)^{1/4}e^{-\ck\beta \cv x^2/2}\quad(v=0,1,2,\dots)$$

準位の間隔はいつも $\hbar\omega$。$v$ が大きいほど存在確率は転回点付近で大きくなり、古典的な振動子の分布に近づく。

**規格化された波動関数の一般形**（資料の式(3.42)）

$$\ce{\psi_v(x)}=\left[\left(\frac{\ck\beta}{\pi}\right)^{1/2}\frac{1}{v!\,2^v}\right]^{1/2}e^{-\ck\beta \cv x^2/2}\,\cf{H_v}(\sqrt{\ck\beta}\,\cv x),\qquad \ck\beta=\frac{\sqrt{\ck k\ck\mu}}{\hbar}$$

エルミート多項式は $H_0=1$、$H_1=2\xi$、$H_2=4\xi^2-2$、$H_3=8\xi^3-12\xi$、…。$v=0,1,2$ を代入すると

$$\psi_0=\left(\frac{\beta}{\pi}\right)^{1/4}e^{-\beta x^2/2}\qquad \psi_1=\left(\frac{\beta}{\pi}\right)^{1/4}\sqrt2\,\sqrt\beta\,x\,e^{-\beta x^2/2}\qquad \psi_2=\left(\frac{\beta}{\pi}\right)^{1/4}\frac{2\beta x^2-1}{\sqrt2}\,e^{-\beta x^2/2}$$

$\psi_1$ は資料の式(3.41) $\sqrt{1/2}\,(\beta/\pi)^{1/4}(2\sqrt\beta x)e^{-\beta x^2/2}$ と同じもの。$\psi_2$ は $H_2$ を一般形に入れて本サイトで整理した（係数 $[1/(2!\,2^2)]^{1/2}=1/\sqrt8$）。

**偶奇性**：$H_v(-\xi)=(-1)^vH_v(\xi)$ でガウス関数は偶関数なので $\psi_v(-x)=(-1)^v\psi_v(x)$。$\psi_0,\psi_2$ は偶関数、$\psi_1$ は奇関数。節の数は $v$ 個。

**規格化を積分で確かめる**。ガウス積分（全区間）

$$\int_{-\infty}^{\infty}e^{-\beta x^2}dx=\sqrt{\frac{\pi}{\beta}}\qquad \int_{-\infty}^{\infty}x^2e^{-\beta x^2}dx=\frac{1}{2\beta}\sqrt{\frac{\pi}{\beta}}\qquad \int_{-\infty}^{\infty}x^4e^{-\beta x^2}dx=\frac{3}{4\beta^2}\sqrt{\frac{\pi}{\beta}}$$

（前の2つは資料の半区間の公式 $\int_0^\infty e^{-\alpha^2x^2}dx=\sqrt\pi/2\alpha$、$\int_0^\infty x^2e^{-\alpha x^2}dx=\frac14\sqrt{\pi/\alpha^3}$ を2倍したもの。3つ目は資料にはなく、本サイトで追加）を使うと

$$\int|\psi_0|^2dx=\sqrt{\frac{\beta}{\pi}}\sqrt{\frac{\pi}{\beta}}=1\qquad \int|\psi_1|^2dx=\sqrt{\frac{\beta}{\pi}}\cdot2\beta\cdot\frac{1}{2\beta}\sqrt{\frac{\pi}{\beta}}=1$$

$$\begin{aligned}\int|\psi_2|^2dx&=\frac12\sqrt{\frac{\beta}{\pi}}\int(4\beta^2x^4-4\beta x^2+1)e^{-\beta x^2}dx\\&=\frac12(3-2+1)=1\end{aligned}$$

**直交性を積分で確かめる**。$\psi_0\psi_1$、$\psi_1\psi_2$ は奇関数なので、対称な区間で積分すると0。偶関数どうしの $\psi_0\psi_2$ は計算が要る。

$$\begin{aligned}\int\psi_0\psi_2\,dx&=\frac{1}{\sqrt2}\sqrt{\frac{\beta}{\pi}}\int(2\beta x^2-1)e^{-\beta x^2}dx\\&=\frac{1}{\sqrt2}\sqrt{\frac{\beta}{\pi}}\left(2\beta\cdot\frac{1}{2\beta}-1\right)\sqrt{\frac{\pi}{\beta}}=0\end{aligned}$$

異なる固有値をもつ固有関数は直交する、という一般論（[[sc-eigen]]）の具体例になっている。

**演習II との対応**：『演習問題 II』の演習1・2 はここ（一般形・$v=0,1,2$・偶奇性・規格化・直交性）を参照。演習問題 II の本文は手元になく未照合なので、対応は依頼時の指定による。

::cite 出典：『構造化学2026 配布資料』PDF p.54（§3.6.3、式(3.40)(3.41)と積分公式）、PDF p.55（式(3.42)、エルミート多項式 $H_0$〜$H_5$、§3.6.4）、PDF p.56（図3.14、式(3.43)）。$\psi_2$ の具体形、$x^4$ の積分、規格化・直交性の計算は本サイトで追加。`,
 proof:[R`級数 $H=\sum a_j\xi^j$ を代入し、各次数の係数を0とおくと漸化式 $a_{n+2}=-\frac{\epsilon-1-2n}{(n+2)(n+1)}a_n$。`,'無限級数のままだと発散して規格化できない。',R`級数が切れる条件 $\epsilon=2v+1$ から $E=\epsilon k/2\beta=\hbar\omega(v+\frac12)$。`],
 deps:['sc-tise','sc-reduced','sc-born'],src:[['資料','3.6.2–3.6.4 配布資料 p.49–56（式(3.40)–(3.43)、図3.13–3.14）']]},
{id:'sc-tunnel',s:'sc',c:5,k:'概念',t:'転回点の外側とトンネル効果',sh:'トンネル効果',
 g:'量子の粒子はエネルギーが足りない領域にもしみ出す。v=0 の振動子は約16%の確率で古典的な転回点の外にいる。',
 sym:[['cf',R`U`,'ポテンシャル'],['ck',R`E,\mu`,'エネルギー・質量'],['cv',R`x`,'位置']],
 body:R`古典的な振動子は転回点 $x=\pm X$（$\frac12kX^2=E$）より外には出ない。$v=0$ の波動関数で外側の確率を計算すると

$$P=1-\int_{-X}^{X}|\psi_0|^2dx=1-\mathrm{erf}(1)\approx0.16$$

$\cf U>\ck E$ の領域では解が振動せず、指数的に減衰する。

$$\psi\propto\exp\!\left(-\sqrt{\frac{2\ck\mu(\cf U-\ck E)}{\hbar^2}}\ \cv x\right)$$

高さと幅が有限の壁なら、波動関数は壁の中で減衰しながら反対側に抜ける（**トンネル効果**）。化学反応 $AX+B\to A+XB$ では、活性化エネルギー以下でも反応が進みうる。移動する原子が軽い（水素など）ほど、$U-E$ が小さいほど、壁が薄いほど起こりやすい。`,
 proof:[R`$v=0$ の転回点は $\dfrac12kX^2=\dfrac12\hbar\omega$ から $X^2=\dfrac{\hbar\omega}k=\dfrac\hbar{\sqrt{k\mu}}=\dfrac1\beta$。`,R`$\displaystyle\int_{-X}^X|\psi_0|^2dx=\sqrt{\frac\beta\pi}\int_{-1/\sqrt\beta}^{1/\sqrt\beta}e^{-\beta x^2}dx=\frac2{\sqrt\pi}\int_0^1e^{-\xi^2}d\xi=\mathrm{erf}(1)=0.843$。外側は 0.157。ばね定数にも質量にもよらない。`,R`壁の中（$U$ 一定）では $\psi''=\dfrac{2\mu(U-E)}{\hbar^2}\psi$ で右辺の係数が正なので、解は $e^{\pm\kappa x}$、$\kappa=\sqrt{2\mu(U-E)}/\hbar$。奥へ進むほど小さくなる $e^{-\kappa x}$ が主になる。`,R`厚さ $a$ の壁を抜ける確率は、壁が十分厚ければおよそ $e^{-2\kappa a}$（$|\psi|^2$ の比）。$\kappa\propto\sqrt\mu$ なので、軽い粒子ほど抜けやすい（この見積もりは本サイトによる補足）。`],
 deps:['sc-ho'],src:[['資料','3.6.4 配布資料 p.55–59（図3.15–3.18）']]},
{id:'sc-q5',s:'sc',c:5,k:'演習',t:'確認問題 3.6：2原子分子の振動',sh:'確認問題 3.6',
 g:'HCl の振動数と赤外吸収の波長、同位体での変化、調和振動子の確率分布。',
 sym:[],
 body:R`本サイトで作った確認問題（資料にはない）。

**(1)** $^1\mathrm H^{35}\mathrm{Cl}$ の換算質量は $1.627\times10^{-27}$ kg、ばね定数は 516 N/m である。角振動数、ゼロ点エネルギー、$v=0\to1$ の遷移で吸収する光の波長を求めよ。

**(2)** H を D（重水素）に替えると、ばね定数は変わらず換算質量が $3.162\times10^{-27}$ kg になる。振動数は何倍になるか。

**(3)** $\psi_1$（$v=1$）で存在確率密度が最大になる位置を求め、古典的な転回点と比べよ。`,
 proof:[R`(1) $\omega=\sqrt{516/1.627\times10^{-27}}=5.63\times10^{14}\ \mathrm{s^{-1}}$。$\hbar\omega=5.94\times10^{-20}$ J、ゼロ点エネルギーは半分の $2.97\times10^{-20}$ J。$\lambda=\dfrac{2\pi c}\omega=3.34\times10^{-6}$ m $=3.34$ µm（赤外）。`,R`(2) $\omega\propto\mu^{-1/2}$ なので $\sqrt{1.627/3.162}=0.717$ 倍。重い同位体ほどゆっくり振動し、ゼロ点エネルギーも低い。`,R`(3) $|\psi_1|^2\propto x^2e^{-\beta x^2}$。微分して0とおくと $2x-2\beta x^3=0$、$x=\pm1/\sqrt\beta$。転回点は $\frac12kX^2=\frac32\hbar\omega$ から $X=\pm\sqrt{3/\beta}$。最大の位置は転回点より内側にある。`],
 deps:['sc-reduced','sc-ho'],src:[['本サイト','自作の確認問題と解答']]}
);
