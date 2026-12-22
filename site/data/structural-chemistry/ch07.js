/* 構造化学　第7章 4 量子化学を学ぶ準備（4 項目） */
NODES.push(
{id:'sc-eigen',s:'sc',c:7,k:'定義',t:'固有値・固有関数と規格直交性',sh:'固有関数の規格直交性',
 g:'演算子を作用させると定数倍になる関数が固有関数。固有値の異なる固有関数は直交し、規格化と合わせて ∫ψm*ψn dτ = δmn。',
 sym:[['cf',R`\hat A`,'演算子'],['cv',R`\psi_n`,'固有関数'],['ck',R`a_n`,'固有値（測定値）']],
 body:R`$$\cf{\hat A}\cv{\psi_n}=\ck{a_n}\cv{\psi_n}$$

を満たす $\psi_n$ と $a_n$ を固有関数・固有値という。$\hat A$ が物理量 $A$ に対応するなら、測定で得られる値は $a_n$。固有値の異なる固有関数は自動的に直交し、固有値が等しいものどうしは直交するように選べる。規格化も合わせると

$$\int\cv{\psi_m}^*\cv{\psi_n}\,d\tau=\delta_{m,n}\qquad(\text{規格直交性})$$

と書ける。1つの固有値に独立な固有関数が2つ以上あることを**縮重**（縮退）という。

量子論の講義の正規直交基底（[[def-onb]]）と、エルミート演算子の固有ベクトルの直交性（[[thm-1]]）を関数で書いたもの。

**直交させる方法**（縮重しているとき）：同じ固有値をもつ $\psi_1,\psi_2$ が直交していなくても、$\psi_2'=\psi_2-\left(\int\psi_1^*\psi_2\,d\tau\right)\psi_1$ とすれば $\psi_1$ と直交し、固有値も変わらない（$\psi_1$ は規格化されているとする）。これをグラム–シュミットの方法という。`,
 proof:[R`$\hat A$ がエルミート（[[sc-expect]]）で、$\hat A\psi_m=a_m\psi_m$、$\hat A\psi_n=a_n\psi_n$ とする。`,R`$\displaystyle\int\psi_m^*\hat A\psi_n\,d\tau=a_n\int\psi_m^*\psi_n\,d\tau$。`,R`エルミートの条件から、左辺は $\displaystyle\left(\int\psi_n^*\hat A\psi_m\,d\tau\right)^*=a_m^*\int\psi_m^*\psi_n\,d\tau$ とも書ける。`,R`$m=n$ とすると $a_n=a_n^*$（固有値は実数）。`,R`$m\ne n$ では $(a_n-a_m)\displaystyle\int\psi_m^*\psi_n\,d\tau=0$。固有値が違えば積分は0、つまり直交する。`],
 deps:['sc-tise','sc-born'],same:['def-onb','thm-1'],src:[['資料','4.1–4.2 配布資料 p.68–69']]},
{id:'sc-separable',s:'sc',c:7,k:'定理',t:'変数分離できる系の固有値と固有関数',sh:'変数分離できる系',
 g:'ハミルトニアンが独立な部分の和なら、固有関数は積、エネルギーは和になる。',
 sym:[['cf',R`\hat H_1,\hat H_2`,'独立な部分のハミルトニアン'],['cv',R`\psi_1,\psi_2`,'各部分の固有関数'],['ck',R`E_1,E_2`,'各部分の固有値']],
 body:R`$\cf{\hat H}=\cf{\hat H_1}(\mathbf r_1)+\cf{\hat H_2}(\mathbf r_2)$ で、$\hat H_i\psi_i=E_i\psi_i$ なら

$$\psi=\cv{\psi_1(\mathbf r_1)}\cv{\psi_2(\mathbf r_2)},\qquad E=\ck{E_1}+\ck{E_2}$$

$\hat H_i$ は $\psi_i$ にだけ作用するので $\hat H\psi=(E_1+E_2)\psi$。逆にハミルトニアンが分離できないと、波動関数を得るのは一般に難しい。[[sc-sepvar]] の量子版で、3次元の箱 [[sc-box3d]] や回転子 [[sc-rot3d]] で使う。`,
 proof:[R`$\hat H_1$ は $\mathbf r_1$ だけに作用するので $\hat H_1(\psi_1\psi_2)=(\hat H_1\psi_1)\psi_2=E_1\psi_1\psi_2$。`,R`同じように $\hat H_2(\psi_1\psi_2)=\psi_1(\hat H_2\psi_2)=E_2\psi_1\psi_2$。`,R`足すと $\hat H(\psi_1\psi_2)=(E_1+E_2)\psi_1\psi_2$。`,R`確率も積になる：$|\psi|^2=|\psi_1|^2|\psi_2|^2$。2つの部分は互いに無関係（独立）である。`],
 deps:['sc-eigen','sc-sepvar'],src:[['資料','4.3 配布資料 p.69–70']]},
{id:'sc-expect',s:'sc',c:7,k:'定義',t:'期待値とエルミート演算子',sh:'期待値',
 g:'状態 ψ での物理量 A の期待値は ∫ψ* Â ψ dτ。観測できる量の演算子はエルミートで、固有値は実数。',
 sym:[['cf',R`\hat A`,'エルミート演算子'],['cv',R`\psi`,'状態'],['ce',R`\langle A\rangle`,'期待値']],
 body:R`$$\ce{\langle A\rangle}=\int\cv\psi^*\,\cf{\hat A}\,\cv\psi\,d\tau$$

固有関数 $\psi_n$ の状態では $\langle A\rangle=a_n$。観測可能な量の演算子は**エルミート**

$$\int\psi_n^*\hat A\psi_m\,d\tau=\left(\int\psi_m^*\hat A\psi_n\,d\tau\right)^*$$

で、ここから $a_n^*=a_n$（固有値は実数）が出る。

**例**：調和振動子の基底状態 [[sc-ho]] では $\langle x\rangle=0$、$\langle x^2\rangle=1/2\beta$、$\langle p_x\rangle=0$、$\langle p_x^2\rangle=\hbar^2\beta/2$。$\langle x\rangle^2\ne\langle x^2\rangle$ に注意。

量子論の講義の観測量と期待値（[[ax-4]]）、随伴・エルミート（[[def-adjoint]]）にあたる。

**固有関数でない状態では**：$\psi=\sum c_n\psi_n$ と展開すると $\langle A\rangle=\sum|c_n|^2a_n$。1回の測定で出るのは固有値 $a_n$ のどれか1つで、その確率が $|c_n|^2$ である。期待値は、同じ状態をたくさん用意して測った平均で、1回の測定値としては出てこない値になることもある。`,
 proof:[R`運動量演算子がエルミートであること：$\displaystyle\int\psi_n^*(-i\hbar\psi_m')dx=-i\hbar\left[\psi_n^*\psi_m\right]_{-\infty}^\infty+i\hbar\int\psi_n^{*\prime}\psi_m\,dx=\left(\int\psi_m^*(-i\hbar\psi_n')dx\right)^*$。波動関数は遠くで0なので、境界の項は消える。`,R`$\langle x\rangle=\sqrt{\dfrac\beta\pi}\displaystyle\int xe^{-\beta x^2}dx=0$（奇関数の積分）。`,R`$\langle x^2\rangle=\sqrt{\dfrac\beta\pi}\cdot\dfrac1{2\beta}\sqrt{\dfrac\pi\beta}=\dfrac1{2\beta}$。`,R`$\psi_0'=-\beta x\psi_0$ なので $\langle p\rangle=i\hbar\beta\displaystyle\int x\psi_0^2dx=0$。`,R`$\psi_0''=(\beta^2x^2-\beta)\psi_0$ から $\langle p^2\rangle=-\hbar^2(\beta^2\langle x^2\rangle-\beta)=-\hbar^2\left(\dfrac\beta2-\beta\right)=\dfrac{\hbar^2\beta}2$。`,R`検算：$\dfrac{\langle p^2\rangle}{2\mu}+\dfrac12k\langle x^2\rangle=\dfrac{\hbar^2\beta}{4\mu}+\dfrac k{4\beta}=\dfrac{\hbar\omega}4+\dfrac{\hbar\omega}4=\dfrac{\hbar\omega}2=E_0$。`],
 deps:['sc-eigen','sc-ho'],same:['ax-4','def-adjoint'],src:[['資料','4.4 配布資料 p.70–72']]},
{id:'sc-uncert',s:'sc',c:7,k:'定理',t:'不確定性原理と交換関係',sh:'不確定性原理',
 g:'演算子が交換しない物理量は同時に正確には決まらない。位置と運動量では Δq Δp ≥ ℏ/2。井戸の中の1つの n の状態で決まるのはエネルギーで、運動量は ±nπℏ/L の重ね合わせ。',
 sym:[['cf',R`\hat A,\hat B,\ [\hat A,\hat B]`,'演算子・交換関係'],['ce',R`\sigma_A,\sigma_B`,'ばらつき（標準偏差）'],['ck',R`\hbar`,'定数']],
 body:R`ばらつきは $\sigma_A=\sqrt{\langle A^2\rangle-\langle A\rangle^2}$。調和振動子の基底状態 [[sc-expect]] では $\sigma_x\sigma_p=\hbar/2$ になる。一般に

$$\ce{\sigma_A}\ce{\sigma_B}\ \ge\ \frac{\left|\int\psi^*[\cf{\hat A},\cf{\hat B}]\psi\,d\tau\right|}{2},\qquad [\hat x,\hat p_x]=i\ck\hbar\ \Rightarrow\ \Delta q\,\Delta p\ge\frac{\ck\hbar}{2}$$

$[\hat A,\hat B]=0$（可換）なら両方を同時に厳密に決められる。

**井戸の中の粒子で確かめる（訂正）**：[[sc-box1d]] の1つの $n$ の状態で厳密に決まっているのは **エネルギー** であって、運動量ではない。固有関数（式(3.22)）$\psi_n=\sqrt{2/L}\,\sin(n\pi x/L)$ に運動量演算子 $\hat p_x=-i\hbar\,d/dx$ を作用させると

$$\hat p_x\psi_n=-i\hbar\frac{n\pi}{L}\sqrt{\frac2L}\cos\frac{n\pi x}{L}\ \ne\ (\text{定数})\times\psi_n$$

正弦波が余弦波に変わり、元の関数に比例しないので、$\psi_n$ は運動量の固有関数ではない。一方、もう一度作用させると元に戻る。

$$\hat p_x^2\psi_n=\left(\frac{n\pi\hbar}{L}\right)^2\psi_n,\qquad \hat H\psi_n=\frac{\hat p_x^2}{2m}\psi_n=E_n\psi_n$$

つまり決まっているのは $p^2$（したがって $E_n$）で、向き（符号）は決まらない。オイラーの式で $\sin kx=(e^{ikx}-e^{-ikx})/2i$（$k=n\pi/L$）と書けば、$+\hbar k$ と $-\hbar k$ の進行波が同じ重みで重なった定在波であることが分かる。実際 $\langle p\rangle=0$、$\langle p^2\rangle=(n\pi\hbar/L)^2$ なので $\sigma_p=n\pi\hbar/L\ne0$。さらに波動関数は井戸の外で0に切れているので、厳密には運動量の値は $\pm n\pi\hbar/L$ の2点だけではなく、それぞれのまわりに幅（およそ $h/L$）をもって広がる。$n$ が大きければ2つの山に分かれて見えるが、$n=1$ では2つが重なり、$p=0$ を中心とする1つの山になる。

**位置の分布もこれと整合する**：$|\psi_n|^2=(2/L)\sin^2(n\pi x/L)$ は井戸全体に広がる。$\langle x\rangle=L/2$、$\sigma_x^2=L^2\left(\frac1{12}-\frac1{2n^2\pi^2}\right)$ で、位置が「全く分からない」わけではなく、井戸の幅程度にぼやけている。積をとると

$$\sigma_x\sigma_p=\hbar\sqrt{\frac{n^2\pi^2}{12}-\frac12}\ \ge\ 0.567\hbar\ >\ \frac{\hbar}{2}$$

で、どの $n$ でも不確定性関係を満たす（$n$ が大きいほど $\sigma_p$ が増えて積も大きい）。

**異なる $n$ を重ね合わせると**（資料の図4.1(b)、$n=32,36,40,44,48$ の和）：波が一部で強め合い、位置の広がり $\sigma_x$ が小さくなる。そのかわり $|p|$（エネルギー）の値にも幅が出て、運動量の分布が広がる。この状態はもうエネルギーの固有状態でもない。

::cite 出典：『構造化学2026 配布資料』PDF p.77–78（§4.5、式(4.14)、図4.1）、固有関数は PDF p.42 の式(3.22)。資料 p.77 には「運動量 p が厳密に決まっているとすれば…単一の量子数 n で表される」という説明があるが、上のとおり単一の $n$ で確定するのはエネルギー（と $p^2$）なので、本サイトでは訂正して記述した。$\sigma_x$、$\sigma_p$ の式は本サイトでの計算。

量子論の講義の [[thm-4]]（ケナード–ワイル–ロバートソン）と [[thm-xp]] と同じ内容。証明の道具が違う（こちらは実数 $\lambda$ の2次式の非負性）。`,
 proof:[R`$\hat\sigma_A=\hat A-\langle A\rangle$ とし、任意の実数 $\lambda$ で $\int|(\lambda\hat\sigma_A+i\hat\sigma_B)\psi|^2d\tau\ge0$。`,R`展開すると $\lambda^2\langle\sigma_A^2\rangle+\lambda\langle C\rangle+\langle\sigma_B^2\rangle\ge0$、$\hat C=i[\hat\sigma_A,\hat\sigma_B]$。`,R`すべての $\lambda$ で成り立つ条件（判別式）から $\sigma_A^2\sigma_B^2\ge\langle C\rangle^2/4$。`,R`$[\hat\sigma_A,\hat\sigma_B]=[\hat A,\hat B]$ を使えば完成。`],
 deps:['sc-expect','sc-box1d'],same:['thm-4','thm-xp'],src:[['資料','4.5 配布資料 p.73–78（式(4.14)–(4.18)、図4.1）']]},
{id:'sc-q7',s:'sc',c:7,k:'演習',t:'確認問題 4：期待値と交換関係',sh:'確認問題 4',
 g:'重ね合わせ状態の期待値、箱の中の ⟨x²⟩、交換子の計算。',
 sym:[],
 body:R`本サイトで作った確認問題（資料にはない）。

**(1)** 箱の中の粒子が $\psi=\frac1{\sqrt5}(\psi_1+2\psi_2)$ の状態にある。エネルギーを測ったときに出る値と確率、期待値を $E_1$ で表せ。

**(2)** 箱の中の $\psi_n$ について $\langle x\rangle=\frac L2$、$\langle x^2\rangle=L^2\left(\frac13-\frac1{2n^2\pi^2}\right)$ を示せ。

**(3)** $[\hat x,\hat p_x]$、$[\hat y,\hat p_x]$、$[\hat x,\hat H]$（$\hat H=\hat p_x^2/2m+U(x)$）を求めよ。

**(4)** エネルギーと位置は同時に正確に決められるか。`,
 proof:[R`(1) $E_1$ が確率 $\frac15$、$E_2=4E_1$ が確率 $\frac45$。$\langle E\rangle=\frac{1+16}5E_1=3.4E_1$。3.4$E_1$ という値が1回の測定で出ることはない。`,R`(2) $\langle x\rangle=\frac2L\int_0^Lx\sin^2\frac{n\pi x}Ldx=\frac1L\int_0^Lx\left(1-\cos\frac{2n\pi x}L\right)dx=\frac L2$（$\cos$ の項は部分積分で0）。`,R`$\langle x^2\rangle=\frac1L\int_0^Lx^2\left(1-\cos\frac{2n\pi x}L\right)dx=\frac{L^2}3-\frac1L\cdot2L\left(\frac L{2n\pi}\right)^2=L^2\left(\frac13-\frac1{2n^2\pi^2}\right)$。`,R`(3) $[\hat x,\hat p_x]=i\hbar$。$[\hat y,\hat p_x]=0$（別の座標）。$[\hat x,\hat H]=\frac1{2m}[\hat x,\hat p_x^2]=\frac{i\hbar}m\hat p_x$（$U(x)$ は $\hat x$ と可換）。`,R`(4) $[\hat x,\hat H]\ne0$ なので、一般には同時に決まらない。箱の $\psi_n$ はエネルギーが決まっているが、位置は広がっている。`],
 deps:['sc-expect','sc-uncert'],src:[['本サイト','自作の確認問題と解答']]}
);
