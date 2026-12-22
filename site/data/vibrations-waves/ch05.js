/* 振動・波動論　第5章 5 減衰振動と強制振動（14 項目） */
NODES.push(
{id:'vw-damped',s:'vw',c:5,k:'定理',t:'減衰振動：抵抗の大きさで3通り',sh:'減衰振動',
 g:'速度に比例する抵抗があると x = e^{pt} で p² + γp + ω₀² = 0。γ/2 < ω₀ なら振動しながら減衰、γ/2 > ω₀ なら振動せずに減衰（過減衰）、等しければ臨界減衰。',
 sym:[['ck',R`\gamma=\Gamma/m`,'抵抗の強さ'],['ck',R`\omega_0=\sqrt{k/m}`,'抵抗がないときの角振動数'],['ce',R`\tilde\omega=\sqrt{\omega_0^2-\gamma^2/4}`,'減衰振動の角振動数']],
 body:R`**運動方程式**：ばねの力と、速度に比例する抵抗力 $-\Gamma\dot x$。

$$m\frac{d^2x}{dt^2}=-kx-\Gamma\frac{dx}{dt}\ \ (5.1)\qquad\Rightarrow\qquad \frac{d^2x}{dt^2}+\ck\gamma\frac{dx}{dt}+\ck{\omega_0}^2x=0\ \ (5.2)$$

**解を仮定**：$x=e^{pt}$（式(5.3)）。代入して共通の $e^{pt}$ を消すと

$$p^2+\gamma p+\omega_0^2=0\ \ (5.5)\qquad p=-\frac\gamma2\pm\sqrt{\frac{\gamma^2}{4}-\omega_0^2}\ \ (5.6)$$

2つの解 $p_1,p_2$ で一般解 $x=C_1e^{p_1t}+C_2e^{p_2t}$（式(5.7)）。

**(1) 抵抗なし（$\gamma=0$）**：$p=\pm i\omega_0$。オイラーの公式 $e^{i\theta}=\cos\theta+i\sin\theta$（式(5.8)）から

$$\begin{aligned}x&=C_1e^{i\omega_0t}+C_2e^{-i\omega_0t}\\&=(C_1+C_2)\cos\omega_0t+i(C_1-C_2)\sin\omega_0t\quad(5.9)\end{aligned}$$

$x$ は実数なので $A_1=C_1+C_2$、$A_2=i(C_1-C_2)$ は実数（$C_1,C_2$ は互いに共役な複素数）。[[vw-superpos]] の (1.17) と同じ解。

**(2) 抵抗が小さい（$\gamma/2<\omega_0$）**：$p=-\gamma/2\pm i\tilde\omega$、$\tilde\omega=\sqrt{\omega_0^2-\gamma^2/4}$（式(5.10)）。

$$x(t)=A\,e^{-\frac\gamma2t}\cos(\tilde\omega t+\phi)\qquad(5.11)$$

振幅 $Ae^{-\gamma t/2}$ が指数関数的に小さくなる **減衰振動**。角振動数 $\tilde\omega$ は $\omega_0$ より小さい。

**(3) 抵抗が大きい（$\gamma/2>\omega_0$）**：$p_1,p_2$ はどちらも負の実数。$q_i=-p_i$ として

$$x=C_1e^{-q_1t}+C_2e^{-q_2t}\qquad(5.12)$$

振動せずに減衰する **過減衰**。

**(境界) 臨界減衰（$\gamma/2=\omega_0$）**：重解 $p=-\gamma/2$ で、一般解は $x=(C_1+C_2t)e^{-\gamma t/2}$（[[vw-ex5-1]]）。

::fig vw-damped

**例題5.1（初期位置 $x_0$、初速度0）**：(5.11) に当てはめると $x_0=A\cos\phi$、$0=-\frac\gamma2A\cos\phi-\tilde\omega A\sin\phi$。

$$x(t)=x_0e^{-\frac\gamma2t}\left(\cos\tilde\omega t+\frac{\gamma}{2\tilde\omega}\sin\tilde\omega t\right)$$

$\gamma/2\to\omega_0$ の極限では $\tilde\omega\to0$、$\sin\tilde\omega t\approx\tilde\omega t$ から $x=x_0e^{-\omega_0t}(1+\omega_0t)$（臨界減衰の形）。

::cite 出典：振動・波動論 第6回 PDF p.13–18（教科書 pp.84–88、式(5.1)–(5.12)、図5.2、例題5.1）。図は本サイトで計算して作成。`,
 proof:[R`$x=e^{pt}$ を入れると $\dot x=pe^{pt}$、$\ddot x=p^2e^{pt}$。(5.2) は $(p^2+\gamma p+\omega_0^2)e^{pt}=0$ で、$e^{pt}\ne0$ なので2次方程式になる。`,R`抵抗が小さいとき：$x=e^{-\gamma t/2}(C_1e^{i\tilde\omega t}+C_2e^{-i\tilde\omega t})$。(1) と同じように実数の形に直すと $e^{-\gamma t/2}(a\cos\tilde\omega t+b\sin\tilde\omega t)=Ae^{-\gamma t/2}\cos(\tilde\omega t+\phi)$。`,R`抵抗が大きいとき：$\sqrt{\gamma^2/4-\omega_0^2}<\gamma/2$ なので $p_1,p_2$ はどちらも負。0に近いほうの指数がゆっくり減り、長い時間の後を支配する。`,R`重解のとき：$x=c(t)e^{-\gamma t/2}$ とおいて (5.2) に入れると $\ddot c=0$ が残り、$c=C_1+C_2t$。`,R`例題5.1 の検算：$\dot x=-x_0e^{-\gamma t/2}\left(\tilde\omega+\dfrac{\gamma^2}{4\tilde\omega}\right)\sin\tilde\omega t$ となり、$t=0$ で確かに0。`],
 deps:['vw-sho'],src:[['資料','第6回 PDF p.13–18（教科書 pp.84–88、式(5.1)–(5.12)、例題5.1）']]},
{id:'vw-damped-energy',s:'vw',c:5,k:'定理',t:'エネルギーの散逸と LRC 回路',sh:'エネルギーの散逸',
 g:'抵抗が小さいとき、力学的エネルギーは E ≈ ½kA²e^{−γt} と指数関数的に減る。失われた分は熱になる。LRC 回路も同じ方程式に従う。',
 sym:[['cf',R`E(t)`,'力学的エネルギー'],['ck',R`R`,'電気抵抗']],
 body:R`**エネルギーの散逸**：抵抗力を通して力学的エネルギーが熱となって系から失われる。

$E=\frac12m\dot x^2+\frac12kx^2$ に (5.11) を代入すると

$$\begin{aligned}E=\ &\frac12m\Bigl[-\frac\gamma2Ae^{-\frac\gamma2t}\cos(\tilde\omega t+\phi)\\&\quad-\tilde\omega Ae^{-\frac\gamma2t}\sin(\tilde\omega t+\phi)\Bigr]^2\\&+\frac12k\Bigl[Ae^{-\frac\gamma2t}\cos(\tilde\omega t+\phi)\Bigr]^2\end{aligned}$$

**仮定**：$\gamma\ll\omega_0$。括弧の中の第1項は第2項より十分小さく、$\tilde\omega\approx\omega_0$。$m\omega_0^2=k$ を使うと

$$\begin{aligned}E(t)&\approx\frac12kA^2e^{-\gamma t}\bigl[\sin^2(\omega_0t+\phi)+\cos^2(\omega_0t+\phi)\bigr]\\&=\frac12kA^2e^{-\gamma t}\quad(5.13)\end{aligned}$$

振幅は $e^{-\gamma t/2}$、エネルギーは振幅の2乗なので $e^{-\gamma t}$。

**例題5.2（抵抗のある LC 回路）**：コンデンサーの電圧 $Q/C$ が、コイルの電圧 $L\,dI/dt$ と抵抗の電圧降下 $RI$ の和に等しい。

$$L\frac{dI}{dt}+RI=\frac QC\ \ (5.14)\qquad I=-\frac{dQ}{dt}\ \Rightarrow\ L\frac{d^2Q}{dt^2}+R\frac{dQ}{dt}+\frac1CQ=0\ \ (5.15)$$

(5.1) と同じ形で、$R$ が抵抗係数 $\Gamma$ に対応する。抵抗の中で電子が格子に散乱され、運動エネルギーが格子振動（熱）に移る。

::cite 出典：振動・波動論 第6回 PDF p.19–21（教科書 pp.89–90、式(5.13)–(5.15)、例題5.2）。`,
 deps:['vw-damped','vw-pendulum-lc'],src:[['資料','第6回 PDF p.19–21（教科書 pp.89–90、式(5.13)–(5.15)、例題5.2）']]},
{id:'vw-forced',s:'vw',c:5,k:'定理',t:'強制振動：特解＋斉次解、複素数で解く',sh:'強制振動',
 g:'外力 f₀cos ωt の下での解は「特解＋外力のない一般解」。e^{iωt} に置き換えて解くと C = f₀/(ω₀² − ω² + iγω)。時間が経つと特解だけが残る。',
 sym:[['ck',R`f(t)=F(t)/m`,'質量あたりの外力'],['ck',R`\omega`,'外力の角振動数'],['ce',R`C`,'複素振幅']],
 body:R`**運動方程式**：

$$m\ddot x=-kx-\Gamma\dot x+F(t)\ \ (5.16)\qquad \ddot x+\gamma\dot x+\omega_0^2x=f(t)\ \ (5.17)$$

$x$ を含まない項 $f(t)$ がある方程式を **非斉次微分方程式** という。

**解き方**：(a) どんな方法でもよいので (5.17) を満たす解（**特解**）$X_0(t)$ を1つ見つける。(b) $f=0$ とした斉次方程式の一般解 $x_0(t)$（[[vw-damped]]）を求める。(c) $x(t)=X_0(t)+x_0(t)$。

**特解（複素数の方法）**：外力 $f_0\cos\omega t$ を $f_0e^{i\omega t}$ に置き換えた

$$\ddot X+\gamma\dot X+\omega_0^2X=f_0e^{i\omega t}\qquad(5.20)$$

を解く。係数が実数なので、両辺の実部をとれば $\mathrm{Re}\,X$ が元の方程式を満たす（式(5.21)）。$X=Ce^{i\omega t}$ を代入すると

$$(-\omega^2+i\gamma\omega+\omega_0^2)C=f_0\ \ (5.25)\qquad C=\frac{f_0}{\omega_0^2-\omega^2+i\gamma\omega}\ \ (5.26)$$

$$X_0(t)=\mathrm{Re}\left[\frac{f_0}{\omega_0^2-\omega^2+i\gamma\omega}e^{i\omega t}\right]\qquad(5.27)$$

**定常状態**：$x_0(t)$ は（減衰でも過減衰でも）時間とともに小さくなるが、$X_0(t)$ は小さくならない。十分時間が経つと特解だけが残り、系は **外力と同じ振動数** で振動する。

**例**：交流電源を含む LC 回路（図5.6）。外力は交流電圧。

**補足（なぜ複素数を使うか）**：$\cos$ と $\sin$ が混ざる計算が、$e^{i\omega t}$ なら微分が $i\omega$ を掛けるだけになり、1本の代数方程式で済む。

::cite 出典：振動・波動論 第6回 PDF p.22–25（教科書 pp.90–94、式(5.16)–(5.27)、図5.5–5.6）。`,
 deps:['vw-damped'],src:[['資料','第6回 PDF p.22–25（教科書 pp.90–94、式(5.16)–(5.27)）']]},
{id:'vw-resonance',s:'vw',c:5,k:'定理',t:'共鳴：振幅・位相・エネルギー吸収',sh:'共鳴',
 g:'振幅 f₀χ(ω) は ω ≈ ω₀ で最大（共鳴）。外力と同位相の弾性振幅 A はエネルギーを吸収せず、π/2 遅れた吸収振幅 B だけが仕事率 P = ½mωf₀B に寄与する。',
 sym:[['ck',R`A,\ B`,'弾性振幅・吸収振幅'],['cf',R`\chi(\omega)`,'感受率'],['cf',R`P(\omega)`,'平均の仕事率']],
 body:R`**直感**：ブランコを押すとき、押すタイミング（外力の周期）をブランコの固有振動に合わせると振幅が大きくなる。外れるとうまく揺れない。

**振幅と位相**：$C=A-iB$ とおくと $X_0=\mathrm{Re}[(A-iB)(\cos\omega t+i\sin\omega t)]=A\cos\omega t+B\sin\omega t$。

$$A=\mathrm{Re}\,C=\frac{f_0(\omega_0^2-\omega^2)}{(\omega_0^2-\omega^2)^2+\gamma^2\omega^2}$$

$$B=-\mathrm{Im}\,C=\frac{f_0\gamma\omega}{(\omega_0^2-\omega^2)^2+\gamma^2\omega^2}\qquad(5.30)$$

$A$ を **弾性振幅**、$B$ を **吸収振幅** という。合成すると $X_0=\sqrt{A^2+B^2}\cos(\omega t+\phi_0)$、$\cos\phi_0=\frac{A}{\sqrt{A^2+B^2}}$、$\sin\phi_0=-\frac{B}{\sqrt{A^2+B^2}}$。

$$\sqrt{A^2+B^2}=f_0\chi(\omega),\qquad \chi(\omega)=\frac{1}{\sqrt{(\omega_0^2-\omega^2)^2+\gamma^2\omega^2}}$$

$\chi$ を **感受率**（外力にどれだけよく応答するか）という。$\omega=\omega_0$ 付近で最大になり（**共鳴**）、$\omega=\omega_0$ では $\chi=1/(\gamma\omega_0)$。（振幅が最大になるのは正確には $\omega=\sqrt{\omega_0^2-\gamma^2/2}$ で、$\gamma\ll\omega_0$ なら $\omega_0$ とほぼ同じ。下の $P(\omega)$ はちょうど $\omega_0$ で最大。本サイトによる補足。）抵抗が小さいほど共鳴の振幅は大きい。

::fig vw-resonance

**エネルギーの吸収**：$A\cos\omega t$ は外力と同位相、$B\sin\omega t=B\cos(\omega t-\pi/2)$ は $\pi/2$ 遅れている。外力が微小時間にする仕事は $mf(t)\,\frac{dx}{dt}\Delta t$。1周期で平均すると

$$\begin{aligned}P(\omega)&=\frac1T\int_0^Tmf_0\cos\omega t\,(-A\omega\sin\omega t+B\omega\cos\omega t)\,dt\\&=\frac12m\omega f_0B\quad(5.36)\end{aligned}$$

$\cos\omega t\sin\omega t$ の平均は0、$\cos^2$ の平均は $1/2$ なので、$B$ の項だけが残る。

$$P(\omega)=\frac12\frac{m\gamma\omega^2f_0^2}{(\omega_0^2-\omega^2)^2+\gamma^2\omega^2}\qquad(5.37)$$

**例題5.3（熱になるエネルギー）**：抵抗力 $m\gamma\dot x$ が単位時間にする仕事の平均は $\frac1T\int_0^Tm\gamma\dot x^2dt=\frac12m\gamma\omega^2(A^2+B^2)$ で、(5.37) と一致する。外力が入れたエネルギーはすべて熱として出ていく（定常状態）。

**電子レンジ**（教科書の話題）：マイクロ波の周波数 2450 MHz は水分子の固有振動数（$10^{13}$ Hz 程度）とは一致しない。周波数は、電磁波の作りやすさや食品の加熱しやすさなどから決まっている。

::cite 出典：振動・波動論 第6回 PDF p.26–32（教科書 pp.94–99、式(5.30)–(5.37)、図5.7–5.9、例題5.3）。図は本サイトで計算して作成。`,
 proof:[R`$C$ の分母を実数にする：$\dfrac{f_0}{D+i\gamma\omega}=\dfrac{f_0(D-i\gamma\omega)}{D^2+\gamma^2\omega^2}$（$D=\omega_0^2-\omega^2$）。$C=A-iB$ と見比べて (5.30)。`,R`大きさ：$\sqrt{A^2+B^2}=|C|=\dfrac{f_0}{\sqrt{D^2+\gamma^2\omega^2}}$。`,R`振幅が最大になる位置：分母の2乗 $(\omega_0^2-\omega^2)^2+\gamma^2\omega^2$ を $\omega^2$ で微分して0とおくと $-2(\omega_0^2-\omega^2)+\gamma^2=0$、$\omega^2=\omega_0^2-\dfrac{\gamma^2}2$。$\gamma>\sqrt2\,\omega_0$ では極大がなくなり、振幅は $\omega=0$ から単調に減る。`,R`位相の遅れ：$\tan\delta=\dfrac BA=\dfrac{\gamma\omega}{\omega_0^2-\omega^2}$。$\omega\ll\omega_0$ で $\delta\approx0$（外力と一緒に動く）、$\omega=\omega_0$ で $\dfrac\pi2$、$\omega\gg\omega_0$ で $\pi$ に近づく（外力と逆向きに動く）。`,R`$P(\omega)$ が最大になる位置：$P\propto\dfrac{\omega^2}{D^2+\gamma^2\omega^2}=\dfrac1{D^2/\omega^2+\gamma^2}$。$D=0$、つまりちょうど $\omega=\omega_0$ で最大。`],
 deps:['vw-forced'],src:[['資料','第6回 PDF p.26–32（教科書 pp.94–99、式(5.30)–(5.37)、例題5.3）']]},
{id:'vw-lorentz',s:'vw',c:5,k:'定理',t:'共鳴の鋭さ：ローレンツ型、半値幅と Q 値',sh:'半値幅と Q 値',
 g:'ω₀ の近くで P(ω) ≈ (1/8)mγf₀²/(Δω² + γ²/4)（ローレンツ型）。最大値 mf₀²/(2γ)、半値全幅は γ。',
 sym:[['ck',R`\Delta\omega=\omega-\omega_0`,'共鳴からのずれ'],['ck',R`\gamma`,'半値全幅'],['ck',R`Q`,'Q 値']],
 body:R`**仮定**：$\omega=\omega_0+\Delta\omega$、$|\Delta\omega|\ll\omega_0$（共鳴のすぐ近く）、$\gamma\ll\omega_0$。

$\omega_0^2-\omega^2=-(2\omega_0+\Delta\omega)\Delta\omega\approx-2\omega_0\Delta\omega$、$\omega^2\approx\omega_0^2$ とすると

$$P(\omega)\approx\frac12\frac{m\gamma f_0^2\omega_0^2}{4\omega_0^2\Delta\omega^2+\gamma^2\omega_0^2}=\frac18\frac{m\gamma f_0^2}{\Delta\omega^2+\gamma^2/4}$$

$f(x)=\dfrac{C}{x^2+a^2}$ の形を **ローレンツ型** という（図5.10）。

- 最大値（$\Delta\omega=0$）：$\dfrac{mf_0^2}{2\gamma}$
- $\Delta\omega=\pm\gamma/2$ で最大値の半分。最大値の半分以上になる幅（**半値全幅**）は $\gamma$。

抵抗が小さいほど、共鳴のピークは高く鋭い。

**Q 値**：スライドでは「半値幅の逆数」と書かれている。物理で一般に使う定義は無次元の $Q=\omega_0/\gamma$（共鳴角振動数 ÷ 半値全幅）で、こちらは「$\omega_0$ を単位にした半値幅の逆数」。$Q$ が大きいほど鋭い共鳴で、自由振動のエネルギーが $1/e$ になるまでに振動する回数（[[vw-damped-energy]] の $e^{-\gamma t}$）の $2\pi$ 倍にあたる。（定義の書き方の違いについての注記は本サイトによる。）

**共鳴の振幅と Q 値**（本サイトによる補足）：$\omega=\omega_0$ での振幅は $\dfrac{f_0}{\gamma\omega_0}$、ゆっくり押したとき（$\omega\to0$）の振幅は $\dfrac{f_0}{\omega_0^2}$。比はちょうど $\dfrac{\omega_0}\gamma=Q$ になる。つまり $Q$ は「共鳴で振幅が何倍になるか」も表す。また、エネルギーが $\frac1e$ になる時間 $\tau=\frac1\gamma$ と共鳴の幅 $\Delta\omega=\gamma$ の積は $\tau\,\Delta\omega=1$ で、長く続く振動ほど振動数がはっきり決まる。これは時間と振動数の不確定性関係（[[vw-pulse]]）と同じ内容である。

::cite 出典：振動・波動論 第6回 PDF p.33（教科書 p.100、図5.10）。Q 値の一般的な定義との対応は本サイトでの補足。`,
 deps:['vw-resonance'],src:[['資料','第6回 PDF p.33（教科書 p.100）']]},
{id:'vw-forced-general',s:'vw',c:5,k:'定理',t:'一般の外力：振動数ごとの特解を足す',sh:'一般の外力',
 g:'外力が複数の振動数の和なら、特解も各振動数の特解の和。1つの振動数の答えが分かれば、どんな周期的な外力にも使える。',
 sym:[['ck',R`f_n,\ \omega_n`,'各成分の大きさと角振動数']],
 body:R`外力が2つの振動数の和 $f(t)=f_1\cos\omega_1t+f_2\cos\omega_2t$（式(5.40)）なら、$f_1\cos\omega_1t$ に対する特解 $X_1$ と $f_2\cos\omega_2t$ に対する特解 $X_2$ の和 $X=X_1+X_2$ が特解になる（方程式が線形なので重ね合わせが使える、[[vw-superpos]]）。

$$f(t)=\sum_{n=1}^{\infty}f_n\cos\omega_nt$$

に対しても同じ。周期的な外力はフーリエ級数（[[vw-fourier-series]]）で振動数ごとに分けられるので、1つの振動数に対する答え（[[vw-resonance]]）が分かれば十分。

**教科書のコラム（ブランコをこぐ）**：乗っている人が自分でブランコをこぐ場合、人がブランコに加える力は作用反作用で打ち消し合うので、外力にあたるものはない。人は重心を上げ下げして振り子の長さを周期的に変えている。このように系の性質（ここでは長さ）を時間的に変えて揺らすことを **パラメータ励振** という（本サイトでの要約。原文は教科書 p.102）。

::cite 出典：振動・波動論 第7回 PDF p.15–16（教科書 pp.101–102、式(5.40)）。`,
 deps:['vw-forced','vw-fourier-series'],src:[['資料','第7回 PDF p.15–16（教科書 pp.101–102、式(5.40)）']]},
{id:'vw-forced-2dof',s:'vw',c:5,k:'定理',t:'多自由度の強制振動とクッション効果',sh:'多自由度の強制振動',
 g:'2自由度では基準座標ごとに強制振動を解いて足す。速い外力では揺すっていないおもりはついてこない（クッション効果）。鎖ではバンドの外の振動数は奥へ伝わらず空間的に減衰する。',
 sym:[['cv',R`X,\ Y`,'基準座標'],['ck',R`\omega_1,\ \omega_2`,'モードの角振動数'],['ck',R`\omega_p`,'プラズマ振動数']],
 body:R`**系**：[[vw-coupled]] の2つのおもりに抵抗をつけ、右のおもり $x_2$ にだけ外力 $F_0\cos\omega t$ を加える（図5.11）。

$$\begin{aligned}m\ddot x_1&=-(k+k')x_1+k'x_2-\Gamma\dot x_1\\m\ddot x_2&=k'x_1-(k+k')x_2-\Gamma\dot x_2+F_0\cos\omega t\end{aligned}\qquad(5.42)$$

（第7回 p.17 の2本目は「$-k'x_1+(k+k')x_2$」と印刷されているが、ばねの力の向きから正しくは $+k'x_1-(k+k')x_2$。直後の (5.45) は正しい符号に対応しているので、本サイトでは上の形で書いた。）

**基準座標** $X=(x_1+x_2)/2$、$Y=(x_1-x_2)/2$（式(5.44)）で分けると、外力は $X$ に $+\frac12F_0$、$Y$ に $-\frac12F_0$ の形で入る。

$$m\ddot X=-kX-\Gamma\dot X+\tfrac12F_0\cos\omega t,\qquad m\ddot Y=-(k+2k')Y-\Gamma\dot Y-\tfrac12F_0\cos\omega t\qquad(5.45)$$

抵抗を無視すると（$f_0=F_0/m$）

$$X_0=\frac{\frac12f_0}{\omega_1^2-\omega^2}\cos\omega t,\qquad Y_0=\frac{-\frac12f_0}{\omega_2^2-\omega^2}\cos\omega t\qquad(5.46)$$

$$x_1=\frac{f_0}{2}\left(\frac1{\omega_1^2-\omega^2}-\frac1{\omega_2^2-\omega^2}\right)\cos\omega t,\qquad x_2=\frac{f_0}{2}\left(\frac1{\omega_1^2-\omega^2}+\frac1{\omega_2^2-\omega^2}\right)\cos\omega t\qquad(5.48)$$

**クッション効果**：振幅の比は

$$\frac{x_1}{x_2}=\frac{\omega_2^2-\omega_1^2}{\omega_1^2+\omega_2^2-2\omega^2}\qquad(5.49)$$

$\omega$ が大きいと分母が大きくなり比は0に近づく。揺すっている2番目のおもりはついてくるが、1番目は速い振動についていけない。

**N 自由度**：鎖の固有振動数の最大値はほぼ $2\sqrt{k/M}$（[[vw-chain-dispersion]]）。それより速い外力で端のおもりを揺らすと、反対側へ行くほど振幅が小さくなる（**空間的に減衰する振動**）。振り子をつないだ鎖ではバンドの外（速すぎても遅すぎても）で同じことが起こる（図5.13–5.14）。

**金属光沢**：金属中の自由電子はプラズマ振動数 $\omega_p$（$\omega_p^2=ne^2/(\varepsilon_0m)$）で集団振動する。電磁波の振動数が $\omega_p$ より小さいと、電子がすばやく動いて遮蔽するので中に入れず反射される。$n=10^{22}$–$10^{23}\ \mathrm{cm^{-3}}$ で $\omega_p\approx(5.7$–$18)\times10^{15}\ \mathrm{s^{-1}}$、可視光は $(2.5$–$5)\times10^{15}\ \mathrm{s^{-1}}$ なので反射される（金属光沢）。X 線は入っていける。電離層での電波の反射も同じ仕組み（[[vw-dispersion]]）。

::cite 出典：振動・波動論 第7回 PDF p.17–23（教科書 pp.102–108、式(5.42)–(5.50)、図5.11–5.14）。p.23 の電離層の画像と外部リンクは転載していない。`,
 proof:[R`(5.42) を足して2で割ると $X$ の式、引いて2で割ると $Y$ の式になる。外力は2本目だけにあるので、足すと $+\frac12F_0$、引くと $-\frac12F_0$。`,R`比 (5.49)：$x_1$ の括弧は $\dfrac{\omega_2^2-\omega_1^2}{(\omega_1^2-\omega^2)(\omega_2^2-\omega^2)}$、$x_2$ の括弧は $\dfrac{\omega_1^2+\omega_2^2-2\omega^2}{(\omega_1^2-\omega^2)(\omega_2^2-\omega^2)}$。割ると分母が消える。`,R`鎖で空間的に減衰する理由（本サイトによる補足）：$\omega^2=\dfrac{4k}M\sin^2\dfrac p2$ の右辺は、$p$ が実数なら $\dfrac{4k}M$ を超えない。$\omega$ がそれより大きいときは $p=\pi+i\kappa$ とおくと $\sin\dfrac p2=\cosh\dfrac\kappa2$ で、$\omega=2\sqrt{\dfrac kM}\cosh\dfrac\kappa2$ と解ける。`,R`このとき変位は $(-1)^ne^{-\kappa n}$ に比例する。隣どうしが逆向きに動きながら、$n$ とともに指数関数的に小さくなる。$\omega$ が大きいほど $\kappa$ が大きく、すぐに減衰する。`],
 deps:['vw-normal-coord','vw-resonance','vw-chain-dispersion'],src:[['資料','第7回 PDF p.17–23（教科書 pp.102–108、式(5.42)–(5.50)）']]},
{id:'vw-friction',s:'vw',c:5,k:'補足',t:'発展：摩擦・タイヤ・ゴムのヒステリシス（講師の研究紹介）',sh:'摩擦と振動（発展）',
 g:'講義の最後に、ゴムの摩擦や変形で振動エネルギーが熱に変わる例として、講師の研究が紹介された。教科書の範囲外。',
 sym:[],
 body:R`第7回 p.24–28 は、摩擦、タイヤ、ゴムの変形の遅れ（ヒステリシス）についての研究紹介で、教科書 小形『振動・波動』の章立てには含まれない。

本サイトでは、[[vw-resonance]] の「吸収振幅 $B$（外力から $\pi/2$ 遅れた成分）だけがエネルギーを吸収する」という考え方が、変形が力より遅れる材料でエネルギーが熱になる仕組みと同じ形をしている、という位置づけだけを記す。スライドの図・写真・データは転載しない。

::cite 出典：振動・波動論 第7回 PDF p.24–28（研究紹介、教科書の範囲外）。内容の詳細は原資料を参照。`,
 deps:['vw-resonance'],src:[['資料','第7回 PDF p.24–28（研究紹介、教科書外）']]},
{id:'vw-ex5-1',s:'vw',c:5,k:'演習',t:'演習 第5章[1]：初速度 v₀ で動き出す減衰振動（3通り）',sh:'演習5[1] 3通りの減衰',
 g:'x(0) = 0、ẋ(0) = v₀。減衰振動 (v₀/ω̃)e^{−γt/2} sin ω̃t、臨界 v₀ t e^{−γt/2}、過減衰 v₀(e^{p₁t} − e^{p₂t})/(p₁ − p₂)。',
 sym:[],
 body:R`**問題**（第6回 p.34、教科書 p.108）：抵抗のあるおもりが $x(0)=0$ から初速度 $v_0$ で動き出す。(1) $\omega_0>\gamma/2$、(2) $\omega_0=\gamma/2$、(3) $\omega_0<\gamma/2$ の場合を求めて図示せよ。

**解答の扱い**：授業の解答例（第7回 p.12）に沿った。(3) は解答例の表し方（$e^{-p_it}$）と本文 (5.12)（$e^{p_it}$、$p_i<0$）で記号の向きが混ざっているので、本サイトでは (5.6) の $p_1,p_2$（どちらも負）で書いた。授業の解答例では図は省略されているので、図は本サイトで作成した（[[vw-damped]] の図）。`,
 proof:[R`(1) $x=Ae^{-\gamma t/2}\cos(\tilde\omega t+\phi)$。$x(0)=A\cos\phi=0$ → $\phi=\pi/2$。$\dot x(0)=-\tilde\omega A\sin\phi=v_0$ → $A=-v_0/\tilde\omega$。よって $x=\dfrac{v_0}{\tilde\omega}e^{-\gamma t/2}\sin\tilde\omega t$。`,R`(2) 重解 $p=-\gamma/2$。一般解 $x=(C_1+C_2t)e^{-\gamma t/2}$。$x(0)=C_1=0$、$\dot x(0)=C_2=v_0$。よって $x=v_0t\,e^{-\gamma t/2}$。`,R`(3) $x=C_1e^{p_1t}+C_2e^{p_2t}$。$C_1+C_2=0$、$p_1C_1+p_2C_2=v_0$ → $C_1=\dfrac{v_0}{p_1-p_2}$。よって $x=\dfrac{v_0}{p_1-p_2}\bigl(e^{p_1t}-e^{p_2t}\bigr)$。`,R`検算：(1) で $\tilde\omega\to0$ とすると $\sin\tilde\omega t/\tilde\omega\to t$ で (2) に一致。(3) で $p_1\to p_2$ としても (2) に一致。`,R`よくあるミス：重解の場合に $te^{pt}$ の項を忘れ、未知定数が1つ足りなくなる。`],
 deps:['vw-damped'],src:[['資料','第6回 PDF p.34（教科書 p.108、演習[1]）'],['解答','第7回 PDF p.12（授業の解答例）']]},
{id:'vw-ex5-6',s:'vw',c:5,k:'演習',t:'演習 第5章[6]：ばねの端を揺らす強制振動',sh:'演習5[6] ばねで揺らす',
 g:'端の位置 a cos ωt のばねがつくと ẍ + γẋ + 2ω₀²x = aω₀² cos ωt。特解は Re[aω₀² e^{iωt}/(2ω₀² − ω² + iγω)]。',
 sym:[],
 body:R`**問題**（第6回 p.34、教科書 p.108）：図5.1 のおもりの右側にもう1本ばね定数 $k$ のばねをつけ、その右端を角振動数 $\omega$、振幅 $a$ で振動させる。運動方程式と特解を求めよ。

**解答の扱い**：授業の解答例（第7回 p.13）に沿った。`,
 proof:[R`右端の位置を $a\cos\omega t$ とすると、新しいばねの伸びは $a\cos\omega t-x$。$m\ddot x=-\Gamma\dot x-kx+k(a\cos\omega t-x)$。`,R`$\gamma=\Gamma/m$、$\omega_0^2=k/m$ で割ると $\ddot x+\gamma\dot x+2\omega_0^2x=a\omega_0^2\cos\omega t$。`,R`[[vw-forced]] の結果で $\omega_0^2\to2\omega_0^2$、$f_0\to a\omega_0^2$ とすると $X_0=\mathrm{Re}\left[\dfrac{a\omega_0^2}{2\omega_0^2-\omega^2+i\gamma\omega}e^{i\omega t}\right]$。`,R`検算：$\omega\to0$（ゆっくり動かす）では $X_0\to a/2$。2本のばねの中点でつり合う位置と一致。`],
 deps:['vw-forced'],src:[['資料','第6回 PDF p.34（教科書 p.108、演習[6]）'],['解答','第7回 PDF p.13（授業の解答例）']]},
{id:'vw-ex5-7',s:'vw',c:5,k:'演習',t:'演習 第5章[7]：静止から始まる強制振動（γ → 0）',sh:'演習5[7] γ→0',
 g:'x(0) = 0、ẋ(0) = 0 から始めると x = f₀(cos ωt − cos ω₀t)/(ω₀² − ω²)。',
 sym:[],
 body:R`**問題**（第6回 p.34、教科書 p.108）：振動数 $\omega$ の外力が加えられた振動子の一般解 (5.28) で、初期条件 $x(0)=0$、$v(0)=0$ とし、$\gamma\to0$ の極限での解を求めよ。

**解答の扱い**：授業の解答例（第7回 p.14、第8回 p.8）に沿った。`,
 proof:[R`$\gamma\to0$ で一般解は $x=A\cos(\omega_0t+\phi)+\dfrac{f_0}{\omega_0^2-\omega^2}\cos\omega t$（斉次解＋特解）。`,R`$\dot x(0)=-\omega_0A\sin\phi=0$ → $\phi=0$。$x(0)=A+\dfrac{f_0}{\omega_0^2-\omega^2}=0$ → $A=-\dfrac{f_0}{\omega_0^2-\omega^2}$。`,R`$x(t)=\dfrac{f_0}{\omega_0^2-\omega^2}\bigl(\cos\omega t-\cos\omega_0t\bigr)$。`,R`よくあるミス：特解だけで初期条件を満たそうとする。初期条件は斉次解の定数で合わせる。`],
 deps:['vw-forced'],src:[['資料','第6回 PDF p.34（教科書 p.108、演習[7]）'],['解答','第7回 PDF p.14、第8回 PDF p.8（授業の解答例）']]},
{id:'vw-ex5-8',s:'vw',c:5,k:'演習',t:'演習 第5章[8]：共鳴近くで振幅が時間に比例して増える',sh:'演習5[8] 振幅の増大',
 g:'前問の解を積に直すと、ω ≈ ω₀ では振幅 ≈ f₀t/(ω₀ + ω) が時間とともに増える。授業の解答例の係数 1/2 は2倍の取り違えと考えられる。',
 sym:[],
 body:R`**問題**（第7回 p.34、教科書 p.108）：前問 [7] で $\omega$ が $\omega_0$ に近い場合には、振幅が時間的にどんどん増加する解になることを示せ。

**解答の扱い**：授業の解答例（第8回 p.8）の方針に沿った。ただし授業の解答例では振幅が $\dfrac12\dfrac{f_0}{\omega_0+\omega}t$ とされているが、和積の公式の係数2が落ちていると考えられ、本サイトの計算では $\dfrac{f_0}{\omega_0+\omega}t$ になる（下の検算を参照）。授業の解答例そのものは書き換えず、ここに注記する。`,
 proof:[R`$\cos\omega t-\cos\omega_0t=2\sin\dfrac{\omega_0+\omega}2t\,\sin\dfrac{\omega_0-\omega}2t$（係数2に注意）。`,R`$\omega\approx\omega_0$ で $\sin\dfrac{\omega_0-\omega}2t\approx\dfrac{\omega_0-\omega}2t$（$t$ があまり大きくない間）。`,R`$x\approx\dfrac{f_0}{(\omega_0-\omega)(\omega_0+\omega)}\cdot2\cdot\dfrac{\omega_0-\omega}{2}t\,\sin\dfrac{\omega_0+\omega}2t=\dfrac{f_0}{\omega_0+\omega}\,t\,\sin\dfrac{\omega_0+\omega}2t$。振幅 $\dfrac{f_0t}{\omega_0+\omega}$ は時間に比例して増える。`,R`検算：$\omega=\omega_0$ ちょうどの方程式 $\ddot x+\omega_0^2x=f_0\cos\omega_0t$ の特解は $x=\dfrac{f_0}{2\omega_0}t\sin\omega_0t$（代入して確かめられる）。上の結果で $\omega\to\omega_0$ とすると振幅 $\dfrac{f_0t}{2\omega_0}$ で一致する。授業の解答例の係数では $\dfrac{f_0t}{4\omega_0}$ になり一致しない。`,R`補足：実際には小さな抵抗 $\gamma$ があるので、振幅は無限には増えず $f_0/(\gamma\omega_0)$（[[vw-resonance]]）程度で止まる。`],
 deps:['vw-ex5-7','vw-beat'],src:[['資料','第7回 PDF p.34（教科書 p.108、演習[8]）'],['解答','第8回 PDF p.8（授業の解答例。係数について本サイトで注記）']]},
{id:'vw-ex5-10',s:'vw',c:5,k:'演習',t:'演習 第5章[10]：2自由度の強制振動の数値',sh:'演習5[10] 数値',
 g:'ω₁ = 1 s⁻¹、ω₂ = √3 s⁻¹、ω = 4 s⁻¹、f₀ = 1 m/s²。|x₁| ≈ 0.0051 m、|x₂| ≈ 0.072 m、比 ≈ −0.071。符号は授業の解答例と逆になった。',
 sym:[],
 body:R`**問題**（第7回 p.34、教科書 p.108）：図5.11 の2自由度の系で $k=k'=0.1$ N/m、$m=100$ g。0.1 N、角振動数 $\omega=4\ \mathrm{s^{-1}}$ の外力を加えたときの $x_1$ と $x_2$ の振幅と、その比を求めよ。

**解答の扱い**：授業の解答例（第8回 p.9）は $A_1=-0.0051$ m、$A_2=0.072$ m、比 $-0.07$。本サイトで (5.48) に代入し直すと、大きさと比は一致するが $A_1,A_2$ の符号がどちらも逆（$A_1=+0.0051$、$A_2=-0.072$）になった。$\omega$ が両方の固有振動数より大きいので、$x_2$ は外力と逆位相（$A_2<0$）になるのが自然。授業の解答例は書き換えず、ここに注記する。`,
 proof:[R`$\omega_1=\sqrt{k/m}=\sqrt{0.1/0.1}=1\ \mathrm{s^{-1}}$、$\omega_2=\sqrt{(k+2k')/m}=\sqrt3\ \mathrm{s^{-1}}$、$f_0=F_0/m=1\ \mathrm{m/s^2}$。`,R`$\dfrac1{\omega_1^2-\omega^2}=\dfrac1{1-16}=-0.0667$、$\dfrac1{\omega_2^2-\omega^2}=\dfrac1{3-16}=-0.0769$。`,R`$A_1=\dfrac12(-0.0667+0.0769)=+0.0051$ m、$A_2=\dfrac12(-0.0667-0.0769)=-0.072$ m。`,R`比 $A_1/A_2=-0.071$。(5.49) で検算：$\dfrac{3-1}{1+3-2\times16}=\dfrac{2}{-28}=-0.071$。`,R`読み方：$x_1$ は $x_2$ の約7%しか揺れず、向きが逆（クッション効果）。`],
 deps:['vw-forced-2dof'],src:[['資料','第7回 PDF p.34（教科書 p.108、演習[10]）'],['解答','第8回 PDF p.9（授業の解答例。符号について本サイトで注記）']]},
{id:'vw-q5',s:'vw',c:5,k:'演習',t:'確認問題 第5章：減衰振動と共鳴',sh:'確認問題 第5章',
 g:'数値を入れて減衰の種類、Q 値、共鳴の振幅、吸収される仕事率を求める。',
 sym:[],
 body:R`本サイトで作った確認問題（資料にはない）。$m=0.20$ kg、$k=20$ N/m、$\Gamma=0.40$ kg/s の振動子について答えよ。

**(1)** $\omega_0$、$\gamma$ を求め、減衰の種類を判定せよ。振動する場合は角振動数も求めよ。

**(2)** エネルギーが $\frac1e$ になる時間と、$Q$ 値を求めよ。

**(3)** 臨界減衰にするには $\Gamma$ をいくらにすればよいか。

**(4)** 振幅 $F_0=1.0$ N の外力を角振動数 $\omega_0$ で加え続ける。定常状態の振幅、外力からの位相の遅れ、外力がする仕事の平均（仕事率）を求めよ。

**(5)** 外力を加え始めた直後は、定常状態の解だけでは表せない。なぜか。`,
 proof:[R`(1) $\omega_0=\sqrt{20/0.20}=10\ \mathrm{s^{-1}}$、$\gamma=\Gamma/m=2.0\ \mathrm{s^{-1}}$。$\gamma/2=1.0<10$ なので減衰振動。$\tilde\omega=\sqrt{100-1}=9.95\ \mathrm{s^{-1}}$。`,R`(2) $1/\gamma=0.50$ s。$Q=\omega_0/\gamma=5$。`,R`(3) $\gamma=2\omega_0=20\ \mathrm{s^{-1}}$、$\Gamma=m\gamma=4.0$ kg/s。`,R`(4) $f_0=F_0/m=5.0\ \mathrm{m/s^2}$。振幅は $\frac{f_0}{\gamma\omega_0}=0.25$ m。同じ大きさの力で静かに引いたときの伸び $F_0/k=0.050$ m の $Q=5$ 倍。位相の遅れは $\frac\pi2$。`,R`仕事率は $P=\frac{mf_0^2}{2\gamma}=\frac{0.20\times25}{2\times2.0}=1.25$ W。`,R`(5) 初期条件に合わせるには斉次方程式の解（減衰振動）を足す必要がある。その部分は $e^{-\gamma t/2}$ で消えていき、$t\gg2/\gamma=1$ s で定常状態になる。`],
 deps:['vw-damped','vw-damped-energy','vw-resonance','vw-lorentz'],src:[['本サイト','自作の確認問題と解答']]}
);
