/* 量子論　第6章 3.4 量子ビット系（4 項目） */
NODES.push(
{id:'def-bloch',s:'qm',c:6,k:'定義',t:'ブロッホ球',
 g:'量子ビットの状態は、大域位相を除くと単位球面上の1点（2つの角 θ, φ）で表せる。',
 sym:[['cv',R`\kt{\psi}`,'量子ビット状態'],['ck',R`\theta,\phi`,'球面上の角度']],
 body:R`大域位相（[[ax-1]]）を使って第1項を実数にすると、任意の量子ビット状態は

$$\cv{\kt{\psi}}=\cos\tfrac{\ck\theta}{2}\kt{0}+e^{i\ck\phi}\sin\tfrac{\ck\theta}{2}\kt{1}$$

と2つの実パラメータで書け、単位球面上の点 $(\sin\ck\theta\cos\ck\phi,\ \sin\ck\theta\sin\ck\phi,\ \cos\ck\theta)$ に対応する（**ブロッホ座標**）。

$\kt0,\kt1$ は $z$ 軸の北極・南極、$\kt\pm$ は $x$ 軸上 $(\pm1,0,0)$、$\kt{\pm y}=\tfrac1{\sqrt2}(\kt0\pm i\kt1)$ は $y$ 軸上 $(0,\pm1,0)$。`,
 proof:[R`規格化された $a\kt0+b\kt1$ に大域位相を掛けて、$a$ を0以上の実数にする。$a^2+|b|^2=1$ なので、$a=\cos\frac\theta2$、$|b|=\sin\frac\theta2$（$0\le\theta\le\pi$）と書ける。`,R`$b$ の位相を $\phi$ とすれば $b=e^{i\phi}\sin\frac\theta2$。`,R`座標の意味（本サイトによる補足）：$\langle\sigma_z\rangle=\cos^2\frac\theta2-\sin^2\frac\theta2=\cos\theta$、$\langle\sigma_x\rangle=2\,\mathrm{Re}(a^*b)=\sin\theta\cos\phi$、$\langle\sigma_y\rangle=2\,\mathrm{Im}(a^*b)=\sin\theta\sin\phi$。ブロッホ座標はパウリ行列の期待値になっている。`,R`角度が $\frac\theta2$ なのは、直交する $\kt0$ と $\kt1$ を球の反対側（$\theta=0$ と $\pi$）に置くため。`],
 deps:['def-onb','ax-1'],src:[['資料','3.4.1 講義ノート p.45（図3.3）']]},
{id:'def-pauli',s:'qm',c:6,k:'定義',t:'パウリ行列',
 g:'σx, σy, σz と恒等行列の実係数の和で、量子ビットのどんなエルミート演算子も書ける。スピンは S = (ℏ/2)σ。',
 sym:[['ce',R`\sigma_x,\sigma_y,\sigma_z`,'パウリ行列'],['ck',R`c_1,c_x,c_y,c_z`,'実係数'],['cf',R`H`,'エルミート演算子']],
 body:R`$$\ce{\sigma_x}=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad \ce{\sigma_y}=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\quad \ce{\sigma_z}=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$$

固有状態はそれぞれ $\kt\pm$、$\kt{\pm y}$、$\kt{0},\kt{1}$（固有値 $\pm1$）で、ブロッホ球の $x,y,z$ 軸に並ぶ（[[def-bloch]]）。スピン演算子は $S_{x,y,z}=\tfrac{\hbar}{2}\ce{\sigma_{x,y,z}}$。

量子ビット上の任意のエルミート演算子は

$$\cf{H}=\ck{c_1}\mathbb 1+\ck{c_x}\ce{\sigma_x}+\ck{c_y}\ce{\sigma_y}+\ck{c_z}\ce{\sigma_z},\qquad \ck{c}\in\mathbb R$$

（パウリ行列はヒルベルト–シュミット内積 $\tfrac12\mathrm{Tr}(A^\dagger B)$ について正規直交基底をなす）。

**計算でよく使う関係**（本サイトによる補足）：

$$\sigma_x^2=\sigma_y^2=\sigma_z^2=\mathbb 1,\qquad \sigma_x\sigma_y=i\sigma_z,\qquad \sigma_y\sigma_z=i\sigma_x,\qquad \sigma_z\sigma_x=i\sigma_y$$

掛ける順序を逆にすると符号が変わる（$\sigma_y\sigma_x=-i\sigma_z$）。したがって $[\sigma_x,\sigma_y]=2i\sigma_z$、スピンでは $[S_x,S_y]=i\hbar S_z$。これは軌道角運動量の交換関係 [[sc-l3d]] と同じ形である。`,
 deps:['def-bloch','def-adjoint'],src:[['資料','3.4.1 講義ノート p.45–46']]},
{id:'thm-rotation',s:'qm',c:6,k:'定理',t:'量子ビットのダイナミクスはブロッホ球の回転',sh:'ブロッホ球の回転',
 g:'時間によらない H のもとでの時間発展は、軸 n のまわりの角度 2‖c‖t/ℏ の回転。',
 sym:[['cf',R`U_\theta,\ \mathbf n\cdot\boldsymbol\sigma`,'回転演算子'],['ck',R`\theta,\ \|c\|`,'回転角・強さ'],['cv',R`\mathbf n`,'回転軸']],
 body:R`$H=c_1\mathbb 1+\mathbf c\cdot\boldsymbol\sigma$（[[def-pauli]]）で恒等部分は大域位相なので無視すると、[[thm-solution]] から

$$\cf{U(t)}=e^{-i t\|\ck c\|\,\cv{\mathbf n}\cdot\boldsymbol\sigma/\hbar},\qquad \cv{\mathbf n}=\mathbf c/\|\mathbf c\|$$

さらに

$$\cf{U_\theta}:=e^{-i\frac{\ck\theta}{2}\cv{\mathbf n}\cdot\boldsymbol\sigma}=\cos\tfrac{\ck\theta}{2}\,\mathbb 1-i\sin\tfrac{\ck\theta}{2}\,\cv{\mathbf n}\cdot\boldsymbol\sigma$$

はブロッホ球上で軸 $\cv{\mathbf n}$ まわりの角度 $\ck\theta$ の回転を表す（**演習5**）。よってダイナミクスは角度 $2\|\ck c\|t/\hbar$ の回転。`,
 proof:[R`$\mathbf n$ を単位ベクトルとする。$\sigma_j^2=\mathbb 1$ と、異なるパウリ行列が反交換すること（$\sigma_x\sigma_y+\sigma_y\sigma_x=0$ など）から、$(\mathbf n\cdot\boldsymbol\sigma)^2=(n_x^2+n_y^2+n_z^2)\mathbb 1=\mathbb 1$。`,R`指数関数を級数に展開し、偶数次と奇数次に分ける。偶数次は $(\mathbf n\cdot\boldsymbol\sigma)^{2k}=\mathbb 1$、奇数次は $\mathbf n\cdot\boldsymbol\sigma$ になるので、$e^{-i\frac\theta2\mathbf n\cdot\boldsymbol\sigma}=\cos\frac\theta2\,\mathbb 1-i\sin\frac\theta2\,\mathbf n\cdot\boldsymbol\sigma$。`,R`回転になること（$\mathbf n=\mathbf e_z$ の場合）：$U_\theta=e^{-i\theta/2}\kt0\br0+e^{i\theta/2}\kt1\br1$。$\cos\frac{\theta'}2\kt0+e^{i\phi}\sin\frac{\theta'}2\kt1$ に掛けて大域位相を落とすと、$\phi\to\phi+\theta$ になる。$z$ 軸まわりの角度 $\theta$ の回転。`,R`一般の軸：$\mathbf n$ 方向の固有状態 $\kt{\mathbf n;\pm}$ を新しい $\kt0,\kt1$ とみなせば、同じ計算で $\mathbf n$ まわりの回転になる。`],
 deps:['def-pauli','thm-solution'],src:[['資料','3.4.2 講義ノート p.46'],['課題','演習5']]},
{id:'ex-larmor',s:'qm',c:6,k:'例',t:'一様磁場中のスピン',sh:'磁場中のスピン',
 g:'z 方向の磁場をかけると、スピンはブロッホ球上で z 軸まわりに回る（|+⟩ の位相 φ が時間とともに回る）。',
 sym:[['cf',R`H,U(t)`,'ハミルトニアン・時間発展'],['ck',R`B_z,e,m_e,c`,'磁場・電子の電荷・電子質量・光速']],
 body:R`古典的な一様磁場 $\mathbf B$ とスピンの相互作用は（ノートの単位系で。$e$ は電子の電荷で、電子では $e<0$ と読む：本サイトによる補足）

$$\cf{H}=-\frac{e}{m_ec}\,\mathbf S\cdot\mathbf B=-\frac{e\hbar}{2m_ec}\left(B_x\sigma_x+B_y\sigma_y+B_z\sigma_z\right)$$

$B_x=B_y=0$ なら

$$\cf{U(t)}=e^{i\frac{e\ck{B_z}t}{2m_ec}}\kt0\br0+e^{-i\frac{e\ck{B_z}t}{2m_ec}}\kt1\br1$$

で、$z$ 軸まわりの角度 $-eB_zt/(m_ec)$ の回転（[[thm-rotation]]）。実際 $U(t)\kt{+}\propto\tfrac1{\sqrt2}\big(\kt0+e^{-ieB_zt/(m_ec)}\kt1\big)$ で、$\theta=\pi/2,\ \phi=-eB_zt/(m_ec)$ の状態になる。`,
 deps:['thm-rotation'],src:[['資料','3.4.2 講義ノート p.46–47']]},
{id:'ex-rabi',s:'qm',c:6,k:'例',t:'2準位系の振動（ラビ振動）',sh:'ラビ振動',
 g:'|0⟩ と |1⟩ を混ぜる H = (ℏΩ/2)σx のもとでは、|1⟩ にいる確率が sin²(Ωt/2) で行き来する。',
 sym:[['ck',R`\Omega`,'結合の強さ（角振動数）'],['cf',R`H`,'ハミルトニアン'],['ce',R`P_1(t)`,'状態 1 を見いだす確率']],
 body:R`$\kt0$ と $\kt1$ をつなぐ項だけのハミルトニアン

$$\cf H=\frac{\hbar\ck\Omega}2\sigma_x=\frac{\hbar\ck\Omega}2\left(\kt0\br1+\kt1\br0\right)$$

で、初め $\kt0$ にいるとする。[[thm-rotation]] で $\mathbf n=\mathbf e_x$、$\theta=\ck\Omega t$ とすると

$$\kt{\psi(t)}=\cos\frac{\ck\Omega t}2\kt0-i\sin\frac{\ck\Omega t}2\kt1,\qquad \ce{P_1(t)}=\sin^2\frac{\ck\Omega t}2$$

- $t=\pi/\ck\Omega$ で完全に $\kt1$ に移る（量子ビットの反転）。
- $t=\pi/2\ck\Omega$ で $\frac1{\sqrt2}(\kt0-i\kt1)$、つまり半々の重ね合わせになる。
- ブロッホ球では、北極から出発して $x$ 軸のまわりを回る運動。

**エネルギー固有状態で見ると**：$\cf H$ の固有状態は $\kt\pm$（固有値 $\pm\hbar\ck\Omega/2$）。$\kt0=\frac1{\sqrt2}(\kt++\kt-)$ は2つの準位の重ね合わせなので、差 $\hbar\ck\Omega$ に対応する角振動数 $\ck\Omega$ で振動する（[[ex-stationary]]）。

古典的な2つの振り子をばねでつないだときのエネルギーの行き来（[[vw-coupled-pendula]]）と数学的によく似ていて、そこでは同相・逆相のモードが $\kt\pm$ にあたる。

この例は本サイトによる補足。`,
 proof:[R`$U(t)=e^{-iHt/\hbar}=e^{-i\frac{\Omega t}2\sigma_x}=\cos\frac{\Omega t}2\mathbb 1-i\sin\frac{\Omega t}2\sigma_x$。`,R`$\sigma_x\kt0=\kt1$ なので $U\kt0=\cos\frac{\Omega t}2\kt0-i\sin\frac{\Omega t}2\kt1$。`,R`$P_1=|\ip1{\psi(t)}|^2=\sin^2\frac{\Omega t}2=\frac{1-\cos\Omega t}2$。`],
 deps:['thm-rotation','ex-stationary'],same:['vw-coupled-pendula'],src:[['本サイト','ブロッホ球の回転の具体例として追加']]},
{id:'qm-q6',s:'qm',c:6,k:'演習',t:'確認問題 3.4：ブロッホ球とパウリ行列',sh:'確認問題 3.4',
 g:'状態とブロッホ球の点の対応、パウリ行列での展開、回転の計算。',
 sym:[],
 body:R`本サイトで作った確認問題（資料にはない）。

**(1)** $\kt\psi=\frac{\sqrt3}2\kt0+\frac i2\kt1$ のブロッホ座標を求めよ。

**(2)** $H=\begin{pmatrix}3&1-i\\1+i&1\end{pmatrix}$ を $c_1\mathbb 1+c_x\sigma_x+c_y\sigma_y+c_z\sigma_z$ の形に書き、固有値を求めよ。

**(3)** $z$ 軸まわりに $\frac\pi2$ 回転させると、$\kt+$ はどの状態に移るか。

**(4)** $U_{2\pi}=-\mathbb 1$ を示せ。360度回しても元の演算子に戻らないが、物理的な状態は元に戻る。なぜか。`,
 proof:[R`(1) $\cos\frac\theta2=\frac{\sqrt3}2$ から $\theta=\frac\pi3$、$e^{i\phi}=i$ から $\phi=\frac\pi2$。座標は $(0,\ \frac{\sqrt3}2,\ \frac12)$。`,R`(2) 対角成分から $c_1+c_z=3$、$c_1-c_z=1$ で $c_1=2$、$c_z=1$。右上の成分 $c_x-ic_y=1-i$ から $c_x=c_y=1$。固有値は $c_1\pm\|\mathbf c\|=2\pm\sqrt3$。検算：トレース4、行列式 $3-2=1=(2+\sqrt3)(2-\sqrt3)$。`,R`(3) $\phi$ が0から $\frac\pi2$ になるので $\frac1{\sqrt2}(\kt0+i\kt1)=\kt{+y}$。`,R`(4) $\cos\pi=-1$、$\sin\pi=0$ から $U_{2\pi}=-\mathbb 1$。$-\kt\psi$ と $\kt\psi$ は大域位相が違うだけなので同じ状態（[[ax-1]]）。`],
 deps:['thm-rotation','def-bloch'],src:[['本サイト','自作の確認問題と解答']]}
);
