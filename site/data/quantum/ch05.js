/* 量子論　第5章 3.3 時間発展（4 項目） */
NODES.push(
{id:'def-unitary',s:'qm',c:5,k:'定義',t:'時間発展演算子はユニタリ',sh:'時間発展はユニタリ',
 g:'規格化を保ち、連続で、つなげられる時間発展 U(t,t₀) はユニタリ演算子でなければならない。',
 sym:[['cf',R`U(t,t_0)`,'時間発展演算子'],['cv',R`\kt{\psi(t)}`,'時刻 t の状態']],
 body:R`閉じた系の時間発展を線形演算子で $\cv{\kt{\psi(t)}}=\cf{U(t,t_0)}\cv{\kt{\psi(t_0)}}$ と表す。要請は次の3つ。

$$\cf{U}^\dagger\cf{U}=\mathbb 1\ (\text{規格化の保存}),\qquad \lim_{t\to t_0}\cf{U(t,t_0)}=\mathbb 1\ (\text{連続性}),\qquad \cf{U(t_2,t_1)}\cf{U(t_1,t_0)}=\cf{U(t_2,t_0)}$$

3つ目から $U(t_0,t)U(t,t_0)=\mathbb 1$ で可逆、1つ目と合わせて $\cf{U}$ は**ユニタリ**。混合状態（密度演算子 $\rho$）を含む枠組みでは、時間発展は一般に CPTP 写像（量子チャネル）で表される。閉じた系なら混合状態でもユニタリな $\rho\mapsto U\rho U^\dagger$ のままで、ユニタリでなくなるのは環境と相互作用する**開いた系**の場合（この区別は本サイトによる補足）。`,
 proof:[R`どんな規格化された $\kt\psi$ でも $\br\psi U^\dagger U\kt\psi=1$ が必要。$X=U^\dagger U-\mathbb 1$ はエルミートで、すべての $\kt\psi$ について $\br\psi X\kt\psi=0$。`,R`$X$ の固有状態を $\kt\psi$ に選ぶと、固有値がすべて0だと分かる。スペクトル定理から $X=0$、つまり $U^\dagger U=\mathbb 1$。`,R`合成の規則で $t_2=t_0$ とすると $U(t_0,t)U(t,t_0)=U(t_0,t_0)=\mathbb 1$。時刻の役割を入れ替えた式と合わせて $U$ は逆演算子 $U(t_0,t)$ をもつ。`,R`$U^\dagger U=\mathbb 1$ の右から $U^{-1}$ を掛けると $U^\dagger=U^{-1}$。よって $UU^\dagger=\mathbb 1$ も成り立ち、ユニタリ。`],
 deps:['ax-1'],src:[['資料','3.3.1 講義ノート p.40–41']]},
{id:'thm-schrod',s:'qm',c:5,k:'定理',t:'シュレーディンガー方程式',sh:'シュレーディンガー方程式',
 g:'微小時間の発展 1 − iHΔt/ℏ から、iℏ d|ψ⟩/dt = H|ψ⟩ が出る。H はエネルギー（ハミルトニアン）。',
 sym:[['cf',R`H,\Omega,U`,'ハミルトニアン・生成子・時間発展'],['cv',R`\kt{\psi(t)}`,'状態'],['ck',R`\hbar`,'換算プランク定数']],
 body:R`微小時間の発展を $\cf{U(t+\Delta t,t)}=\mathbb 1-i\cf{\Omega}\Delta t+O(\Delta t^2)$ とおくと、ユニタリ性から $\cf{\Omega}^\dagger=\cf{\Omega}$（エルミート）。次元 $[\mathrm{s}^{-1}]$ を合わせるため $\cf{\Omega}=\cf{H}/\ck\hbar$ と書き、$\cf{H}$ を古典力学との類推で系のエネルギー＝**ハミルトニアン**と呼ぶ。$\Delta t\to0$ で

$$i\ck{\hbar}\frac{d}{dt}\cv{\kt{\psi(t)}}=\cf{H}\cv{\kt{\psi(t)}}$$

状態そのものは決定論的に決まる。確率的なのは、その状態を測定したときの結果（[[ax-2]]）。`,
 proof:[R`$U=\mathbb 1-i\Omega\Delta t+O(\Delta t^2)$ から $U^\dagger=\mathbb 1+i\Omega^\dagger\Delta t+O(\Delta t^2)$。`,R`$U^\dagger U=\mathbb 1+i(\Omega^\dagger-\Omega)\Delta t+O(\Delta t^2)=\mathbb 1$ から $\Omega^\dagger=\Omega$。`,R`$\kt{\psi(t+\Delta t)}=U(t+\Delta t,t)\kt{\psi(t)}=\kt{\psi(t)}-\frac i\hbar H\Delta t\kt{\psi(t)}+O(\Delta t^2)$。`,R`$\dfrac{\kt{\psi(t+\Delta t)}-\kt{\psi(t)}}{\Delta t}=-\dfrac i\hbar H\kt{\psi(t)}+O(\Delta t)$。$\Delta t\to0$ とし、両辺に $i\hbar$ を掛ける。`],
 deps:['def-unitary','def-adjoint'],src:[['資料','3.3.1 講義ノート p.41–42']]},
{id:'ax-5',s:'qm',c:5,k:'公理',t:'公理5　時間発展',sh:'公理5 時間発展',
 g:'状態が変わるのは2通りだけ：シュレーディンガー方程式による決定論的・線形な変化か、測定による確率的・非線形な変化。',
 sym:[['cf',R`U,\Pi_i`,'時間発展・射影'],['cv',R`\kt{\psi}`,'状態']],
 body:R`**公理5**　量子状態の時間発展は、シュレーディンガー方程式に従う**決定論的なユニタリダイナミクス**（[[thm-schrod]]）か、ボルン則に従う測定による**確率的な非線形ダイナミクス**（[[ax-3]]）のいずれかで生じる。

測定による変化

$$\cv{\kt{\psi}}\mapsto\frac{\cf{\Pi_i}\cv{\kt{\psi}}}{\|\cf{\Pi_i}\cv{\kt{\psi}}\|}$$

は $\kt\psi$ について線形でないので、線形演算子 $U$ の枠には入らない。大域位相は無意味なので、$\mathbb C^d$ の時間発展は行列式1の特殊ユニタリ群 $\mathrm{SU}(d)$ の元で足りる。`,
 deps:['thm-schrod','ax-3'],src:[['資料','3.3.1 講義ノート p.42–43']]},
{id:'thm-solution',s:'qm',c:5,k:'定理',t:'シュレーディンガー方程式の解',sh:'方程式の解',
 g:'H が時間によらなければ、各エネルギー固有状態に位相 e^{−iE_i t/ℏ} がつくだけ。',
 sym:[['cf',R`H,U`,'ハミルトニアン・時間発展'],['ck',R`E_i,c_i`,'エネルギー固有値・係数'],['cv',R`\kt{E_i}`,'エネルギー固有状態']],
 body:R`$\cf{H}$ が時間によらないとき、スペクトル分解 $\cf{H}=\sum_i\ck{E_i}\kt{E_i}\br{E_i}$（[[thm-spectral]]）を使って

$$\cf{U(t,t_0)}=e^{-i\cf{H}(t-t_0)/\ck\hbar}=\sum_i e^{-i\ck{E_i}(t-t_0)/\ck\hbar}\,\cv{\kt{E_i}}\cv{\br{E_i}}$$

$\kt{\psi(t_0)}=\sum_i\ck{c_i}(t_0)\kt{E_i}$ と展開すれば、係数は位相が回るだけ：

$$\ck{c_i}(t)=e^{-i\ck{E_i}(t-t_0)/\ck\hbar}\,\ck{c_i}(t_0)$$

$\cf{H}$ が時間に依存するときの形式解は**ダイソン級数**。異なる時刻の $H$ が可換なら $U=\exp\!\left(-\tfrac{i}{\hbar}\int_{t_0}^t H(t')dt'\right)$ に簡単化される。`,
 proof:[R`$\kt{\psi(t)}=\sum_ic_i(t)\kt{E_i}$ をシュレーディンガー方程式に入れると $i\hbar\sum_i\dot c_i\kt{E_i}=\sum_iE_ic_i\kt{E_i}$。`,R`左から $\br{E_j}$ を掛けると、係数ごとの式 $i\hbar\dot c_j=E_jc_j$ に分かれる。`,R`解は $c_j(t)=e^{-iE_j(t-t_0)/\hbar}c_j(t_0)$。`,R`演算子でまとめると $U=\sum_ie^{-iE_i(t-t_0)/\hbar}\kt{E_i}\br{E_i}$。これはスペクトル分解で定義した $e^{-iH(t-t_0)/\hbar}$ そのもの。`],
 deps:['thm-schrod','thm-spectral'],src:[['資料','3.3.2 講義ノート p.43–44']]},
{id:'ex-stationary',s:'qm',c:5,k:'例',t:'定常状態と、2つのエネルギー準位の重ね合わせ',sh:'定常状態と重ね合わせ',
 g:'エネルギー固有状態では何を測っても確率が時間変化しない。2つの準位を重ねると、期待値が振動数 (E₂−E₁)/h で振動する。',
 sym:[['ck',R`E_1,E_2`,'エネルギー固有値'],['cv',R`\kt{E_1},\kt{E_2}`,'エネルギー固有状態'],['cf',R`A`,'観測量'],['ce',R`\omega_{21}`,'振動の角振動数']],
 body:R`**定常状態**：初めの状態が1つの固有状態 $\cv{\kt{E_1}}$ なら、$\kt{\psi(t)}=e^{-i\ck{E_1}t/\hbar}\cv{\kt{E_1}}$。変わるのは大域位相だけなので、どんな観測量の確率も期待値も時間によらない。だからエネルギー固有状態を **定常状態** と呼ぶ。

**重ね合わせ**：$\kt{\psi(0)}=\frac1{\sqrt2}(\cv{\kt{E_1}}+\cv{\kt{E_2}})$ なら、2つの係数の位相が違う速さで回る。

$$\kt{\psi(t)}=\frac1{\sqrt2}\left(e^{-i\ck{E_1}t/\hbar}\cv{\kt{E_1}}+e^{-i\ck{E_2}t/\hbar}\cv{\kt{E_2}}\right)$$

観測量 $\cf A$ の成分を $A_{jk}=\br{E_j}\cf A\kt{E_k}$ とし、簡単のため $A_{12}$ を実数とすると

$$\langle\cf A\rangle(t)=\frac{A_{11}+A_{22}}2+A_{12}\cos\ce{\omega_{21}}t,\qquad \ce{\omega_{21}}=\frac{\ck{E_2}-\ck{E_1}}\hbar$$

振動数 $(E_2-E_1)/h$ は、ボーアの振動数条件 $h\nu=E_2-E_1$（[[sc-bohr]]）と同じ値である。一方、エネルギーの確率 $|c_1|^2=|c_2|^2=\frac12$ は時間が経っても変わらない。

この例は本サイトによる補足。`,
 proof:[R`$\langle A\rangle=\sum_{j,k}c_j^*c_kA_{jk}$ に $c_j=\frac1{\sqrt2}e^{-iE_jt/\hbar}$ を入れる。`,R`$j=k$ の項は位相が打ち消し合い、$\frac12(A_{11}+A_{22})$。`,R`$j\ne k$ の項は $\frac12\left(A_{12}e^{-i\omega_{21}t}+A_{21}e^{+i\omega_{21}t}\right)$。$A$ はエルミートなので $A_{21}=A_{12}^*=A_{12}$、和は $A_{12}\cos\omega_{21}t$。`],
 deps:['thm-solution','ax-4'],same:['sc-tise'],src:[['本サイト','シュレーディンガー方程式の解の具体例として追加']]},
{id:'qm-q5',s:'qm',c:5,k:'演習',t:'確認問題 3.3：時間発展',sh:'確認問題 3.3',
 g:'ユニタリ性の確認と、エネルギー固有状態への展開による時間発展の計算。',
 sym:[],
 body:R`本サイトで作った確認問題（資料にはない）。

**(1)** $U=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ がユニタリであることを確かめ、$U\kt0$、$U\kt1$ を求めよ。

**(2)** $H$ がエルミートのとき、$U=e^{-iHt/\hbar}$ がユニタリであることをスペクトル分解で示せ。

**(3)** $H=E_0\kt0\br0+E_1\kt1\br1$（$E_1>E_0$）で $\kt{\psi(0)}=\kt+$ とする。時刻 $t$ に $S_x$ を測って $+\frac\hbar2$ を得る確率を求め、初めて0になる時刻を答えよ。

**(4)** 測定による変化 $\kt\psi\mapsto\Pi\kt\psi/\|\Pi\kt\psi\|$ がユニタリでないことを、$\Pi=\kt0\br0$ の例で説明せよ。`,
 proof:[R`(1) $U^\dagger=U$ で $U^2=\frac12\begin{pmatrix}2&0\\0&2\end{pmatrix}=\mathbb 1$。$U\kt0=\kt+$、$U\kt1=\kt-$（アダマール変換と呼ばれる）。`,R`(2) $U=\sum_ie^{-iE_it/\hbar}\kt{E_i}\br{E_i}$、$U^\dagger=\sum_ie^{+iE_it/\hbar}\kt{E_i}\br{E_i}$（$E_i$ が実数なので）。積は $\sum_i\kt{E_i}\br{E_i}=\mathbb 1$。`,R`(3) $\kt{\psi(t)}\propto\frac1{\sqrt2}(\kt0+e^{-i\omega t}\kt1)$、$\omega=(E_1-E_0)/\hbar$。$\left|\ip+{\psi(t)}\right|^2=\left|\frac{1+e^{-i\omega t}}2\right|^2=\cos^2\frac{\omega t}2$。0になるのは $t=\frac\pi\omega=\frac{\pi\hbar}{E_1-E_0}$。`,R`(4) $\kt0$ も $\kt+$ も、結果0の後は同じ $\kt0$ になる。異なる状態が同じ状態に移るので、元に戻す演算子（逆）がない。ユニタリなら必ず逆がある。`],
 deps:['thm-solution','ax-5'],src:[['本サイト','自作の確認問題と解答']]}
);
