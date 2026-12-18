/* 振動・波動論　第3章 3 多自由度の振動（5 項目） */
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
 deps:['vw-chain','vw-coupled'],src:[['資料','第3回 PDF p.28（教科書 p.57、演習[3]）'],['解答','第4回 PDF p.12（授業の解答例）']]}
);
