/* 振動・波動論　第3章 3 多自由度の振動（7 項目） */
NODES.push(
{id:'vw-3dof',s:'vw',c:3,k:'例',t:'自由度3の連成振動と分子振動',sh:'自由度3の連成振動',
 g:'3つのおもりと4本のばね。3×3 の行列式から3つのモードが出る。節の数が0, 1, 2 の順に振動数が高い。',
 sym:[['cv',R`x_1,x_2,x_3`,'おもりの変位'],['ck',R`k,\ M`,'ばね定数・質量'],['ck',R`A,B,C`,'各おもりの振幅']],
 body:R`**系**：質量 $M$ の3つのおもりを、ばね定数 $k$ の4本のばねで壁から壁へつなぐ。

$$\begin{aligned}M\ddot x_1&=-kx_1+k(x_2-x_1)\\M\ddot x_2&=-k(x_2-x_1)+k(x_3-x_2)\\M\ddot x_3&=-k(x_3-x_2)-kx_3\end{aligned}\qquad(3.1)$$

$x_1=A\cos(\omega t+\phi)$、$x_2=B\cos(\omega t+\phi)$、$x_3=C\cos(\omega t+\phi)$（式(3.2)）を代入すると

$$\begin{pmatrix}\omega^2-2\frac kM&\frac kM&0\\\frac kM&\omega^2-2\frac kM&\frac kM\\0&\frac kM&\omega^2-2\frac kM\end{pmatrix}\begin{pmatrix}A\\B\\C\end{pmatrix}=0\qquad(3.5)$$

自明でない解の条件（行列式 = 0、式(3.7)）は $\omega^2$ の3次方程式。解は [[vw-ex3-2]] で求める：$\omega^2=(2-\sqrt2)\frac kM,\ 2\frac kM,\ (2+\sqrt2)\frac kM$。

**3つのモードの形**（図3.2）
- モード1：3つとも同じ向き。$B_1>A_1=C_1$（真ん中が少し大きい）。
- モード2：真ん中は止まり、両端が逆向き。$A_2=-C_2$、$B_2=0$。
- モード3：順番に逆向き。$A_3=C_3>0$、$B_3<0$。

弦の横振動の節の数 0, 1, 2 に対応する（図3.3）。

**例題3.1**：モード2の基準座標 $X=x_1-x_3$ をつくる。(3.1) の1本目から3本目を引くと $x_2$ の項が消え、$M\ddot X=-2kX$。よって $\omega_2=\sqrt{2k/M}$（上の結果と一致）。

**分子振動**（教科書のコラム）：H₂O は 3 原子 × 3 座標 = 9 自由度。重心の並進3と回転3を除いた3つが分子振動のモード（変角、対称伸縮、逆対称伸縮）。構造化学の [[sc-dof]] と同じ数え方。

::cite 出典：振動・波動論 第3回 PDF p.12–17（教科書 pp.42–46、59、式(3.1)–(3.7)、図3.2–3.3、3.10–3.11、例題3.1）。`,
 deps:['vw-coupled'],same:['sc-dof'],src:[['資料','第3回 PDF p.12–17（教科書 pp.42–46、59、式(3.1)–(3.7)、例題3.1）']]},
{id:'vw-chain',s:'vw',c:3,k:'定理',t:'N 個のおもりの鎖：差分方程式とモードの量子化',sh:'N 質点の鎖',
 g:'両端を固定した N 個のおもりの鎖では、モードの形が A sin(pₘn)、pₘ = mπ/(N+1)（m = 1…N）。振動数は ωₘ = 2√(k/M) sin(pₘ/2)。',
 sym:[['cv',R`x_n(t)`,'n 番目のおもりの変位'],['ck',R`p_m`,'波数（無次元）'],['ck',R`N`,'自由度'],['ce',R`\omega_m`,'固有振動数']],
 body:R`**系**：$N$ 個のおもり（質量 $M$）を $N+1$ 本のばね（$k$）でつなぎ、両端を固定する（縦振動、図3.5）。

$$M\ddot x_n=-k(x_n-x_{n-1})+k(x_{n+1}-x_n)\quad(n=1,\dots,N),\qquad x_0=x_{N+1}=0\qquad(3.12)$$

**モードを仮定**：$x_n=A_n\cos(\omega t+\phi)$（式(3.13)）を代入すると、$A_n$ についての **差分方程式**

$$-\omega^2A_n=-\frac kM\bigl(2A_n-A_{n+1}-A_{n-1}\bigr),\qquad A_0=A_{N+1}=0\qquad(3.14),(3.15)$$

**解を仮定**：$A_n=A\sin(pn+\theta)$（式(3.16)）。加法定理 $\sin(pn+p+\theta)+\sin(pn-p+\theta)=2\cos p\,\sin(pn+\theta)$ を使うと

$$-\omega^2A_n=-\frac kM(2-2\cos p)A_n$$

$$\omega^2=\frac kM(2-2\cos p)=\frac{4k}{M}\sin^2\frac p2\qquad(3.18)$$

$$\omega=2\sqrt{\frac kM}\sin\frac p2\qquad(3.19)$$

**境界条件で $p$ が決まる**：$A_0=A\sin\theta=0$ から $\theta=0$（$\theta=\pi$ は符号を変えるだけ）。$A_{N+1}=A\sin p(N+1)=0$ から

$$p_m=\frac{m\pi}{N+1}\qquad(m=1,2,\dots,N)\qquad(3.22)$$

$m=N+1$ では全部0、$m>N+1$ は既出のモードの繰り返しになるので、**モードの数は自由度の数 $N$ に等しい**。

$$\omega_m=2\sqrt{\frac kM}\sin\frac{m\pi}{2(N+1)},\qquad A_n^{(m)}=A_m\sin\frac{m\pi n}{N+1}$$

ここで $p$ は隣のおもりとの位相差（無次元）で、弦の連続な波数（長さの逆数の次元）とは区別する（[[vw-discrete-continuum]]）。

**一般解**：

$$x_n(t)=\sum_{m=1}^{N}a_m\sin(p_mn)\cos(\omega_mt+\phi_m)\qquad(3.30)$$

未知定数 $2N$ 個は、各おもりの初期変位と初速度で決まる。

**N を増やすと**：モードの形が滑らかになり、節の数 0, 1, …, $N-1$ のモードが並ぶ（[[vw-chain-dispersion]]）。

::cite 出典：振動・波動論 第3回 PDF p.18–25（教科書 pp.47–54、式(3.11)–(3.30)、図3.5）。スライドで「固有周波数」とある $\omega_m$ は角振動数。`,
 proof:[R`加法定理の計算：$\sin(\alpha+p)+\sin(\alpha-p)=2\sin\alpha\cos p$ で $\alpha=pn+\theta$ とおくと $A_{n+1}+A_{n-1}=2\cos p\,A_n$。`,R`(3.14) に入れると $-\omega^2A_n=-\dfrac kM(2-2\cos p)A_n$。半角の公式 $1-\cos p=2\sin^2\dfrac p2$ で (3.18)。`,R`$m$ と $2(N+1)-m$ が同じモードであること：$p'=2\pi-p_m$ なので $\sin p'n=\sin(2\pi n-p_mn)=-\sin p_mn$。符号が違うだけで、振動数 $\sin\dfrac{p'}2=\sin\dfrac{p_m}2$ も同じ。`,R`$m=N+1$ では $p=\pi$、$\sin\pi n=0$ で全部のおもりが止まる。独立なモードは $m=1,\dots,N$ の $N$ 個。`],
 deps:['vw-3dof'],src:[['資料','第3回 PDF p.18–25（教科書 pp.47–54、式(3.11)–(3.30)）']]},
{id:'vw-chain-dispersion',s:'vw',c:3,k:'定義',t:'分散関係と周波数帯（バンド）',sh:'鎖の分散関係',
 g:'波数 p と振動数 ω の関係を分散関係という。鎖では ω = 2√(k/M) sin(p/2) で、上限 2√(k/M) がある。振り子をつなぐと ω が帯（バンド）に収まる。',
 sym:[['ck',R`p`,'波数'],['ce',R`\omega(p)`,'分散関係'],['ck',R`\omega_0=\sqrt{g/l}`,'振り子1つの角振動数']],
 body:R`**定義**：$p$ と $\omega$ の関係を **分散関係** という。$N$ 個の鎖では

$$\omega_m=2\sqrt{\frac kM}\sin\frac{p_m}{2},\qquad p_m=\frac{m\pi}{N+1}\quad(m=1,\dots,N)$$

点はとびとびだが、$N$ を大きくすると連続な曲線に近づく。モードの形 $A_n^{(m)}=A_m\sin p_mn$ も連続な $\sin$ 関数に近づき、$p_m$ は **波数** と呼ばれる。

::fig vw-chain

**読み方**：$p$ が小さい（波長が長い）ところでは $\sin(p/2)\approx p/2$ なので $\omega\approx\sqrt{k/M}\,p$（比例、[[vw-string-modes]] の $\omega=vp$ につながる）。$p\to\pi$ で $\omega$ は最大値 $2\sqrt{k/M}$ に近づく。これより速い外力では波が奥まで伝わらない（[[vw-forced-2dof]]）。

**例題3.2（振り子をばねでつないだ鎖）**：各おもりに振り子の復元力 $-(Mg/l)x_n$ が加わる。

$$M\ddot x_n=-\frac{Mg}{l}x_n-k(x_n-x_{n-1})+k(x_{n+1}-x_n)$$

同じ手順で

$$\omega^2=\omega_0^2+\frac{4k}{M}\sin^2\frac{p_m}{2},\qquad \omega_0=\sqrt{\frac gl},\qquad p_m=\frac{m\pi}{N+1}$$

$\omega$ は $\omega_0$ から $\sqrt{\omega_0^2+4k/M}$ までの **周波数帯（バンド）** に収まる。連続体にすると分散のある波（[[vw-dispersion]]）になる。

::cite 出典：振動・波動論 第3回 PDF p.26–27（教科書 pp.54–55、図3.6、例題3.2）。図は本サイトで計算して作成。`,
 deps:['vw-chain'],src:[['資料','第3回 PDF p.26–27（教科書 pp.54–55、図3.6、例題3.2）']]},
{id:'vw-eigen',s:'vw',c:3,k:'補足',t:'補足：モードは行列の固有ベクトル',sh:'固有値問題としてのモード',
 g:'運動方程式を行列で書くと、モードを探すことは固有値問題を解くことになる。モードどうしは直交し、初期値は内積で各モードに振り分けられる。',
 sym:[['cv',R`\boldsymbol x`,'変位を並べたベクトル'],['cf',R`K`,'ばねの強さを並べた対称行列'],['ce',R`\boldsymbol e_m,\ \omega_m^2`,'固有ベクトル（モードの形）・固有値']],
 body:R`本サイトによる補足。自由度が2でも $N$ でも、やっていることは同じである。

**行列で書く**：変位を $\cv{\boldsymbol x}=(x_1,\dots,x_N)$ と並べると、質量がすべて $M$ の系の運動方程式は

$$M\ddot{\boldsymbol x}=-\cf K\boldsymbol x$$

自由度3の [[vw-3dof]] では

$$K=k\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}$$

作用反作用のために、$K$ は必ず **対称行列** になる。

**固有値問題**：$\boldsymbol x=\boldsymbol e\cos(\omega t+\phi)$ を代入すると

$$\cf K\ce{\boldsymbol e}=M\ce{\omega^2}\boldsymbol e$$

つまり、モードの形は $K$ の固有ベクトル、$M\omega^2$ は固有値である。「行列式が0」という条件は、固有値を求める方程式そのものになっている。

**直交性**：対称行列の、異なる固有値に属する固有ベクトルは直交する。長さを1にそろえると $\boldsymbol e_m\cdot\boldsymbol e_{m'}=\delta_{mm'}$ で、正規直交基底（[[def-onb]]）になる。自由度3では

$$\boldsymbol e_1=\tfrac12(1,\sqrt2,1),\qquad \boldsymbol e_2=\tfrac1{\sqrt2}(1,0,-1),\qquad \boldsymbol e_3=\tfrac12(1,-\sqrt2,1)$$

**初期値問題**：初速度が0なら、内積で各モードの分け前を取り出し、それぞれを単振動させて足せばよい。

$$\boldsymbol x(t)=\sum_m\bigl(\boldsymbol e_m\cdot\boldsymbol x(0)\bigr)\,\boldsymbol e_m\cos\omega_mt$$

弦で $\sin p_mx$ を掛けて積分した操作（[[vw-string-ivp]]）は、この内積の連続版である。量子論で状態をエネルギー固有状態に展開して時間発展させる手順（[[thm-solution]]）も、同じ構造をもつ。

**質量が違うとき**：$M_n$ がおもりごとに違えば、$y_n=\sqrt{M_n}\,x_n$ と変数を変えると、係数の行列がまた対称になり、同じ議論ができる。`,
 proof:[R`直交性：$K\boldsymbol e_m=\lambda_m\boldsymbol e_m$、$K\boldsymbol e_{m'}=\lambda_{m'}\boldsymbol e_{m'}$ とする。$K$ は対称なので $\boldsymbol e_{m'}\cdot(K\boldsymbol e_m)=(K\boldsymbol e_{m'})\cdot\boldsymbol e_m$。`,R`左辺は $\lambda_m\,\boldsymbol e_{m'}\cdot\boldsymbol e_m$、右辺は $\lambda_{m'}\,\boldsymbol e_{m'}\cdot\boldsymbol e_m$。$\lambda_m\ne\lambda_{m'}$ なら内積は0。`,R`固有値の確認（自由度3の $\boldsymbol e_1$）：$K(1,\sqrt2,1)$ の第1成分は $k(2-\sqrt2)$、第2成分は $k(-1+2\sqrt2-1)=k\sqrt2(2-\sqrt2)$。どちらも元の $(2-\sqrt2)k$ 倍で、$\omega_1^2=(2-\sqrt2)\frac kM$。`,R`時間発展：$\boldsymbol x(0)=\sum_mc_m\boldsymbol e_m$ の両辺と $\boldsymbol e_{m'}$ の内積をとると $c_{m'}=\boldsymbol e_{m'}\cdot\boldsymbol x(0)$。`],
 deps:['vw-3dof','vw-chain','vw-normal-coord'],src:[['本サイト','行列による整理（資料の第2–3章の内容をまとめ直したもの）']]},
{id:'vw-ex3-2',s:'vw',c:3,k:'演習',t:'演習 第3章[2]：自由度3の固有振動数',sh:'演習3[2] 3×3 行列式',
 g:'λ = ω² − 2k/M とおくと行列式は λ(λ² − 2(k/M)²) = 0。ω² = (2 − √2)k/M, 2k/M, (2 + √2)k/M。',
 sym:[['ck',R`\lambda`,'置き換えた変数']],
 body:R`**問題**（第3回 p.28、教科書 p.57）：(3.7) の行列式を計算して3つの固有振動数を求め、比を計算せよ。

**考え方**：対角成分が同じなので $\lambda=\omega^2-2k/M$、$c=k/M$ とおくと見通しがよい。

**解答の扱い**：授業の解答例（第4回 p.11）に沿って途中式を補った。`,
 proof:[R`$\det\begin{pmatrix}\lambda&c&0\\c&\lambda&c\\0&c&\lambda\end{pmatrix}=\lambda(\lambda^2-c^2)-c\cdot c\lambda=\lambda(\lambda^2-2c^2)$。`,R`$\lambda=0,\ \pm\sqrt2\,c$。$\omega^2=2c+\lambda$ なので $\omega^2=(2-\sqrt2)\dfrac kM,\ 2\dfrac kM,\ (2+\sqrt2)\dfrac kM$。`,R`$\omega_1:\omega_2:\omega_3=\sqrt{2-\sqrt2}:\sqrt2:\sqrt{2+\sqrt2}\approx0.765:1.414:1.848$。`,R`検算：[[vw-chain]] の式で $N=3$ とすると $\omega_m=2\sqrt{k/M}\sin(m\pi/8)$。$2\sin(\pi/8)=\sqrt{2-\sqrt2}$、$2\sin(\pi/4)=\sqrt2$、$2\sin(3\pi/8)=\sqrt{2+\sqrt2}$ で一致。`],
 deps:['vw-3dof'],src:[['資料','第3回 PDF p.28（教科書 p.57、演習[2]）'],['解答','第4回 PDF p.11（授業の解答例）']]},
{id:'vw-ex3-3',s:'vw',c:3,k:'演習',t:'演習 第3章[3]：N = 2 で第2章と一致することを確かめる',sh:'演習3[3] N=2',
 g:'N = 2 では pₘ = mπ/3。ω₁ = √(k/M)、ω₂ = √(3k/M) と振幅比 ±1 が、k′ = k の連成振動と一致する。',
 sym:[['ck',R`N=2`,'自由度']],
 body:R`**問題**（第3回 p.28、教科書 p.57）：$N$ 個の鎖の結果に $N=2$ を代入して $p_m$ を求め、固有振動数とモードの形が第2章（図2.5）の結果と一致することを示せ。

**考え方**：図2.5 で $k'=k$ とした系が $N=2$ の鎖。

**解答の扱い**：授業の解答例（第4回 p.12）に沿った。`,
 proof:[R`第2章で $k'=k$：$\omega_1=\sqrt{k/m}$（$B/A=1$）、$\omega_2=\sqrt{3k/m}$（$B/A=-1$）。`,R`第3章で $N=2$：$p_m=m\pi/3$（$m=1,2$）。$\omega_1=2\sqrt{k/M}\sin\frac\pi6=\sqrt{k/M}$、$\omega_2=2\sqrt{k/M}\sin\frac\pi3=\sqrt{3k/M}$。`,R`形：$m=1$ で $A_1\propto\sin\frac\pi3$、$A_2\propto\sin\frac{2\pi}3$ なので比は $1$。$m=2$ で $\sin\frac{2\pi}{3}$ と $\sin\frac{4\pi}3$ なので比は $-1$。一致する。`],
 deps:['vw-chain','vw-coupled'],src:[['資料','第3回 PDF p.28（教科書 p.57、演習[3]）'],['解答','第4回 PDF p.12（授業の解答例）']]},
{id:'vw-q3',s:'vw',c:3,k:'演習',t:'確認問題 第3章：多自由度の振動',sh:'確認問題 第3章',
 g:'初期値のモードへの分解、N = 4 の固有振動数、CO₂ の伸縮振動。',
 sym:[],
 body:R`本サイトで作った確認問題（資料にはない）。

**(1)** [[vw-3dof]] の系で、左端のおもりだけを $a$ ずらして静かに離す。$x_1(t),x_2(t)$ をモードの和で表せ。

**(2)** $N=4$ の鎖の固有角振動数を $\sqrt{k/M}$ を単位として4つ求めよ。

**(3)** 直線分子 $\text{CO}_2$ を、質量 $m_{\mathrm O},m_{\mathrm C},m_{\mathrm O}$ のおもりを2本のばね $k$ でつないだものとみなす（両端は自由）。分子軸に沿った振動の角振動数を2つ求め、比を計算せよ。`,
 proof:[R`(1) $\boldsymbol x(0)=(a,0,0)$ と [[vw-eigen]] の $\boldsymbol e_1,\boldsymbol e_2,\boldsymbol e_3$ の内積は $\frac a2,\frac a{\sqrt2},\frac a2$。`,R`$x_1=\frac a4\cos\omega_1t+\frac a2\cos\omega_2t+\frac a4\cos\omega_3t$、$x_2=\frac{\sqrt2a}4(\cos\omega_1t-\cos\omega_3t)$。$t=0$ で $x_1=a$、$x_2=0$ になっている。`,R`(2) $2\sin\frac{m\pi}{10}$（$m=1,\dots,4$）で 0.618、1.176、1.618、1.902。最大値の2には届かない。`,R`(3) 対称伸縮：C は止まり、O が逆向きに動く。$m_{\mathrm O}\ddot x=-kx$ から $\omega_s=\sqrt{k/m_{\mathrm O}}$。`,R`逆対称伸縮：両端の O が同じ変位 $x$、C が $y$ で、$m_{\mathrm O}\ddot x=-k(x-y)$、$m_{\mathrm C}\ddot y=-2k(y-x)$。引き算すると $\ddot x-\ddot y=-k\left(\frac1{m_{\mathrm O}}+\frac2{m_{\mathrm C}}\right)(x-y)$。$\omega_a=\sqrt{k\left(\frac1{m_{\mathrm O}}+\frac2{m_{\mathrm C}}\right)}$。`,R`比は $\sqrt{1+2\cdot\frac{16}{12}}=1.91$。実測の比は約1.7で、ばねが2本だけの単純な模型でもおおよそは合う。もう1つ、全体が動くだけの $\omega=0$ の解がある。`],
 deps:['vw-3dof','vw-chain','vw-eigen'],src:[['本サイト','自作の確認問題と解答']]}
);
