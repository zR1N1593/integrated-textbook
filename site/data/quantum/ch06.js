/* 量子論　第6章 3.4 量子ビット系（4 項目） */
NODES.push(
{id:'def-bloch',s:'qm',c:6,k:'定義',t:'ブロッホ球',
 g:'量子ビットの状態は、大域位相を除くと単位球面上の1点（2つの角 θ, φ）で表せる。',
 sym:[['cv',R`\kt{\psi}`,'量子ビット状態'],['ck',R`\theta,\phi`,'球面上の角度']],
 body:R`大域位相（[[ax-1]]）を使って第1項を実数にすると、任意の量子ビット状態は

$$\cv{\kt{\psi}}=\cos\tfrac{\ck\theta}{2}\kt{0}+e^{i\ck\phi}\sin\tfrac{\ck\theta}{2}\kt{1}$$

と2つの実パラメータで書け、単位球面上の点 $(\sin\ck\theta\cos\ck\phi,\ \sin\ck\theta\sin\ck\phi,\ \cos\ck\theta)$ に対応する（**ブロッホ座標**）。

$\kt0,\kt1$ は $z$ 軸の北極・南極、$\kt\pm$ は $x$ 軸上 $(\pm1,0,0)$、$\kt{\pm y}=\tfrac1{\sqrt2}(\kt0\pm i\kt1)$ は $y$ 軸上 $(0,\pm1,0)$。`,
 deps:['def-onb','ax-1'],src:[['資料','3.4.1 講義ノート p.45（図3.3）']]},
{id:'def-pauli',s:'qm',c:6,k:'定義',t:'パウリ行列',
 g:'σx, σy, σz と恒等行列の実係数の和で、量子ビットのどんなエルミート演算子も書ける。スピンは S = (ℏ/2)σ。',
 sym:[['ce',R`\sigma_x,\sigma_y,\sigma_z`,'パウリ行列'],['ck',R`c_1,c_x,c_y,c_z`,'実係数'],['cf',R`H`,'エルミート演算子']],
 body:R`$$\ce{\sigma_x}=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad \ce{\sigma_y}=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\quad \ce{\sigma_z}=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$$

固有状態はそれぞれ $\kt\pm$、$\kt{\pm y}$、$\kt{0},\kt{1}$（固有値 $\pm1$）で、ブロッホ球の $x,y,z$ 軸に並ぶ（[[def-bloch]]）。スピン演算子は $S_{x,y,z}=\tfrac{\hbar}{2}\ce{\sigma_{x,y,z}}$。

量子ビット上の任意のエルミート演算子は

$$\cf{H}=\ck{c_1}\mathbb 1+\ck{c_x}\ce{\sigma_x}+\ck{c_y}\ce{\sigma_y}+\ck{c_z}\ce{\sigma_z},\qquad \ck{c}\in\mathbb R$$

（パウリ行列はヒルベルト–シュミット内積 $\tfrac12\mathrm{Tr}(A^\dagger B)$ について正規直交基底をなす）。`,
 deps:['def-bloch','def-adjoint'],src:[['資料','3.4.1 講義ノート p.45–46']]},
{id:'thm-rotation',s:'qm',c:6,k:'定理',t:'量子ビットのダイナミクスはブロッホ球の回転',sh:'ブロッホ球の回転',
 g:'時間によらない H のもとでの時間発展は、軸 n のまわりの角度 2‖c‖t/ℏ の回転。',
 sym:[['cf',R`U_\theta,\ \mathbf n\cdot\boldsymbol\sigma`,'回転演算子'],['ck',R`\theta,\ \|c\|`,'回転角・強さ'],['cv',R`\mathbf n`,'回転軸']],
 body:R`$H=c_1\mathbb 1+\mathbf c\cdot\boldsymbol\sigma$（[[def-pauli]]）で恒等部分は大域位相なので無視すると、[[thm-solution]] から

$$\cf{U(t)}=e^{-i t\|\ck c\|\,\cv{\mathbf n}\cdot\boldsymbol\sigma/\hbar},\qquad \cv{\mathbf n}=\mathbf c/\|\mathbf c\|$$

さらに

$$\cf{U_\theta}:=e^{-i\frac{\ck\theta}{2}\cv{\mathbf n}\cdot\boldsymbol\sigma}=\cos\tfrac{\ck\theta}{2}\,\mathbb 1-i\sin\tfrac{\ck\theta}{2}\,\cv{\mathbf n}\cdot\boldsymbol\sigma$$

はブロッホ球上で軸 $\cv{\mathbf n}$ まわりの角度 $\ck\theta$ の回転を表す（**演習5**）。よってダイナミクスは角度 $2\|\ck c\|t/\hbar$ の回転。`,
 deps:['def-pauli','thm-solution'],src:[['資料','3.4.2 講義ノート p.46'],['課題','演習5']]},
{id:'ex-larmor',s:'qm',c:6,k:'例',t:'一様磁場中のスピン',sh:'磁場中のスピン',
 g:'z 方向の磁場をかけると、スピンはブロッホ球上で z 軸まわりに回る（|+⟩ の位相 φ が時間とともに回る）。',
 sym:[['cf',R`H,U(t)`,'ハミルトニアン・時間発展'],['ck',R`B_z,e,m_e,c`,'磁場・電子の電荷・電子質量・光速']],
 body:R`古典的な一様磁場 $\mathbf B$ とスピンの相互作用は（ノートの単位系で。$e$ は電子の電荷で、電子では $e<0$ と読む：本サイトによる補足）

$$\cf{H}=-\frac{e}{m_ec}\,\mathbf S\cdot\mathbf B=-\frac{e\hbar}{2m_ec}\left(B_x\sigma_x+B_y\sigma_y+B_z\sigma_z\right)$$

$B_x=B_y=0$ なら

$$\cf{U(t)}=e^{i\frac{e\ck{B_z}t}{2m_ec}}\kt0\br0+e^{-i\frac{e\ck{B_z}t}{2m_ec}}\kt1\br1$$

で、$z$ 軸まわりの角度 $-eB_zt/(m_ec)$ の回転（[[thm-rotation]]）。実際 $U(t)\kt{+}\propto\tfrac1{\sqrt2}\big(\kt0+e^{-ieB_zt/(m_ec)}\kt1\big)$ で、$\theta=\pi/2,\ \phi=-eB_zt/(m_ec)$ の状態になる。`,
 deps:['thm-rotation'],src:[['資料','3.4.2 講義ノート p.46–47']]}
);
