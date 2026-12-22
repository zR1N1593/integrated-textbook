/* 量子論　第8章 4 連続変数系（導入）（1 項目） */
NODES.push(
{id:'def-position',s:'qm',c:8,k:'定義',t:'位置演算子と位置状態',sh:'位置演算子',
 g:'位置 x̂ は連続な固有値 x をもつ観測量。和は積分に、クロネッカーのデルタはデルタ関数に置き換わる。',
 sym:[['cf',R`\hat x`,'位置演算子'],['cv',R`\kt{x}`,'位置状態'],['ck',R`x`,'固有値（位置の値）']],
 body:R`位置は観測量なのでエルミート（正確には自己随伴）であり、スペクトル分解（[[thm-spectral]] の無限次元版）をもつ。

$$\cf{\hat x}=\int_{-\infty}^{\infty}dx\ \ck{x}\,\cv{\kt{x}}\cv{\br{x}},\qquad \cf{\hat x}\cv{\kt{x}}=\ck{x}\cv{\kt{x}}$$

位置状態は次の意味で「正規直交基底」をなす（[[def-onb]] と [[thm-completeness]] の連続版）。

$$\ip{x}{x'}=\delta(x-x'),\qquad \int dx\,\kt{x}\br{x}=\mathbb 1$$

厳密には $\ck{x}$ はスペクトル、$\kt{x}$ はヒルベルト空間の元ではない（射影値測度）。資料はここまで（第4章の冒頭）。`,
 deps:['thm-spectral','thm-completeness'],src:[['資料','4.1 講義ノート p.49']]},
{id:'def-wavefunction',s:'qm',c:8,k:'定義',t:'波動関数：状態を位置の基底で書く',sh:'波動関数',
 g:'ψ(x) = ⟨x|ψ⟩ は、状態を位置の基底で展開したときの成分。|ψ(x)|² が位置の確率密度になる。',
 sym:[['ce',R`\psi(x),\ \tilde\psi(p)`,'位置・運動量で見た波動関数'],['cv',R`\kt\psi,\kt x,\kt p`,'状態・位置状態・運動量状態'],['ck',R`\hbar`,'換算プランク定数']],
 body:R`資料は [[def-position]] までで終わっているので、この項目は構造化学や振動・波動論につなげるための本サイトによる補足。

完全性 $\int dx\,\kt x\br x=\mathbb 1$ を挟むと

$$\cv{\kt\psi}=\int dx\ \ce{\psi(x)}\,\cv{\kt x},\qquad \ce{\psi(x)}:=\ip x\psi$$

$\psi(x)$ は、離散的な基底での係数 $c_i=\ip{e_i}\psi$（[[def-onb]]）の連続版である。

- 規格化：$\int|\psi(x)|^2dx=1$（$\sum|c_i|^2=1$ の連続版）
- 位置の確率密度：$p_x=|\psi(x)|^2$（ボルン則 [[ax-2]]）。構造化学の [[sc-born]] と同じもの
- 内積：$\ip\phi\psi=\int\phi^*(x)\psi(x)\,dx$

**運動量の基底**：運動量が $p$ に決まった状態は、位置で見ると波長 $h/p$ の波（[[sc-debroglie]]）

$$\ip xp=\frac1{\sqrt{2\pi\ck\hbar}}e^{ipx/\ck\hbar}$$

である。運動量で見た波動関数は

$$\ce{\tilde\psi(p)}=\ip p\psi=\frac1{\sqrt{2\pi\ck\hbar}}\int e^{-ipx/\ck\hbar}\,\psi(x)\,dx$$

これは $k=p/\hbar$ としたフーリエ変換（[[vw-complex-ft]]）。位置で狭い波動関数は運動量で広い、という不確定性関係 [[thm-xp]] は、フーリエ変換の幅の関係 [[vw-fourier-transform]] と同じ内容になる。`,
 proof:[R`規格化：$1=\ip\psi\psi=\int dx\,\ip\psi x\ip x\psi=\int|\psi(x)|^2dx$。`,R`$\ip xp$ の形：$\hat p=-i\hbar\,d/dx$ の固有値方程式 $-i\hbar\,\dfrac{d}{dx}\ip xp=p\ip xp$ を解くと $\ip xp=Ce^{ipx/\hbar}$。`,R`係数：$\ip p{p'}=|C|^2\int e^{i(p'-p)x/\hbar}dx=|C|^2\,2\pi\hbar\,\delta(p-p')$ が $\delta(p-p')$ になるように $C=1/\sqrt{2\pi\hbar}$。`,R`$\tilde\psi(p)=\int dx\,\ip px\ip x\psi$ に $\ip px=\ip xp^*$ を入れる。`],
 deps:['def-position','ax-2'],same:['sc-born','vw-complex-ft'],src:[['本サイト','資料の範囲外。他科目とのつながりのために追加']]},
{id:'ex-double-q',s:'qm',c:8,k:'例',t:'二重スリットの干渉縞が現れる理由・消える理由',sh:'二重スリットの説明',
 g:'重ね合わせ (ψ₁+ψ₂)/√2 の絶対値2乗には干渉項が出る。どちらを通ったか測ると、確率の平均 (P₁+P₂)/2 になって縞が消える。',
 sym:[['cv',R`\kt1,\kt2`,'スリット1・2を通った状態'],['ce',R`P(x)`,'スクリーン上の分布'],['cf',R`\psi_1,\psi_2`,'スクリーンでの波動関数']],
 body:R`[[ex-double]] の実験結果を公理から説明する（本サイトによる補足。スリット直後の状態 $\kt1$ と $\kt2$ は直交し、スクリーンまでの発展はユニタリと簡単化する）。

**測らないとき**：スリットを通った直後の状態は重ね合わせ $\frac1{\sqrt2}(\cv{\kt1}+\cv{\kt2})$。時間発展は線形なので、スクリーンでの波動関数も和 $\frac1{\sqrt2}(\cf{\psi_1}+\cf{\psi_2})$ になる。

$$\ce{P(x)}=\frac12|\cf{\psi_1}+\cf{\psi_2}|^2=\frac12\left(|\cf{\psi_1}|^2+|\cf{\psi_2}|^2\right)+\mathrm{Re}\left(\cf{\psi_1}^*\cf{\psi_2}\right)$$

最後の **干渉項** は、2つの経路の位相差によって正にも負にもなる。これが縞をつくる。

**どちらを通ったか測るとき**：$\{\kt1\br1,\kt2\br2\}$ の測定で、確率 $\frac12$ ずつで状態が $\kt1$ か $\kt2$ に変わる（[[ax-3]]）。スクリーンでの分布は、それぞれの場合の分布の平均になる。

$$\ce{P(x)}=\frac12P_1(x)+\frac12P_2(x),\qquad P_j=|\cf{\psi_j}|^2$$

干渉項はなく、縞は消える。

**違いのポイント**：測らないときは **波動関数を足してから** 2乗する。測ったときは **2乗してから（確率を）足す**。

（[[ex-double]] では $P_1+P_2$ と書いた。電子の総数で数えるか、1個あたりの確率で書くかの違いで、縞がないという中身は同じ。）`,
 proof:[R`$|\psi_1+\psi_2|^2=|\psi_1|^2+|\psi_2|^2+\psi_1^*\psi_2+\psi_1\psi_2^*$ で、最後の2項は互いに複素共役なので $2\,\mathrm{Re}(\psi_1^*\psi_2)$。`,R`縞の間隔：スクリーン上の点までの距離を $r_1,r_2$ とすると、位相差は $k(r_2-r_1)$。大きさの等しい波なら $P\propto1+\cos k(r_2-r_1)$。`,R`$r_2-r_1=n\lambda$ で最大、$(n+\frac12)\lambda$ で0。光の場合の条件 [[sc-young]] と同じ形になり、$\lambda=h/p$（[[sc-debroglie]]）を使う点だけが違う。`],
 deps:['def-wavefunction','ax-3','ex-double'],same:['sc-young'],src:[['本サイト','資料 2.1 の問いに、第3章の公理で答えたもの']]},
{id:'qm-q8',s:'qm',c:8,k:'演習',t:'確認問題 4：位置演算子と波動関数',sh:'確認問題 4',
 g:'デルタ関数の使い方と、波動関数の規格化・期待値・不確定性の計算。',
 sym:[],
 body:R`本サイトで作った確認問題（資料にはない）。

**(1)** $\ip x{x'}=\delta(x-x')$ を使って $\hat x^2\kt x=x^2\kt x$ と $\br\psi\hat x\kt\psi=\int x|\psi(x)|^2dx$ を示せ。

**(2)** $\psi(x)=N e^{-x^2/4\sigma^2}$（$\sigma>0$）を規格化し、$\Delta x$ を求めよ。

**(3)** (2) の状態で $\Delta p$ を求め、$\Delta x\Delta p$ が最小値 $\hbar/2$ になることを確かめよ。`,
 proof:[R`(1) $\hat x\kt x=x\kt x$ を2回使う。$\br\psi\hat x\kt\psi=\int dx\,x\ip\psi x\ip x\psi=\int x|\psi(x)|^2dx$。`,R`(2) $|\psi|^2=N^2e^{-x^2/2\sigma^2}$ と $\int e^{-x^2/2\sigma^2}dx=\sqrt{2\pi}\sigma$ から $N=(2\pi\sigma^2)^{-1/4}$。$\langle x\rangle=0$（奇関数）、$\langle x^2\rangle=\sigma^2$ なので $\Delta x=\sigma$。`,R`(3) $\langle p\rangle=0$。$\langle p^2\rangle=\hbar^2\int|\psi'|^2dx=\hbar^2\int\frac{x^2}{4\sigma^4}|\psi|^2dx=\frac{\hbar^2}{4\sigma^2}$。$\Delta p=\frac\hbar{2\sigma}$ で、積は $\frac\hbar2$。`,R`調和振動子の基底状態 [[sc-ho]] はこの形（$\beta=1/2\sigma^2$）なので、やはり最小値をとる（[[sc-expect]]）。`],
 deps:['def-wavefunction','thm-xp'],src:[['本サイト','自作の確認問題と解答']]}
);
