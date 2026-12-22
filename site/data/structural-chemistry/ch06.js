/* 構造化学　第6章 3.7 平面内の回転（3 項目） */
NODES.push(
{id:'sc-rot2d',s:'sc',c:6,k:'例',t:'平面内で回転する剛体回転子',sh:'平面内の回転',
 g:'1周して元に戻る（周期的境界条件）ため、回転の量子数 m は整数。エネルギーは m²ℏ²/2I で、±m は逆向きの回転。',
 sym:[['cv',R`\phi`,'回転角'],['ck',R`I=\mu r^2,\ m`,'慣性モーメント・量子数'],['ce',R`\psi_m,\ E_m`,'波動関数・エネルギー']],
 body:R`2原子分子の回転は、原点から距離 $r$ を保って回る質量 $\mu$ の質点に置き換えられる（[[sc-reduced]]）。極座標で書き直すとハミルトニアンは $\phi$ だけの1次元になり

$$-\frac{\hbar^2}{2\ck I}\frac{d^2\cv\psi}{d\cv\phi^2}=E\cv\psi$$

1価性から**周期的境界条件** $\psi(\phi+2\pi)=\psi(\phi)$ が課され

$$\ce{\psi_m(\phi)}=\frac{1}{\sqrt{2\pi}}e^{i\ck m\cv\phi},\qquad \ce{E_m}=\frac{\ck m^2\hbar^2}{2\ck I}\qquad(\ck m=0,\pm1,\pm2,\dots)$$

$\psi_{-m}(\phi)=\psi_m(-\phi)$ なので、$\pm m$ はエネルギーの等しい右回り・左回りの回転（縮重）。

**途中式1：微分方程式から $\alpha$ を得る**。式(3.56)を書き直すと

$$\frac{d^2\psi}{d\phi^2}=-\frac{2\ck IE}{\hbar^2}\psi\qquad(\ck I=\mu r^2)$$

2回微分して元の関数の負の定数倍になるのは指数関数 $e^{\pm i\alpha\phi}$。$\psi=e^{i\alpha\phi}$ を代入すると $-\alpha^2=-2IE/\hbar^2$ なので

$$\alpha=\frac{\sqrt{2\ck IE}}{\hbar},\qquad \psi(\phi)=Ae^{i\alpha\phi}+Be^{-i\alpha\phi}\quad(3.57)$$

これは波動方程式を変数分離した式（[[sc-sepvar]] の式(2.13)）と同じ形。

**途中式2：周期的境界条件から $m$ が整数**。1周（$2\pi$）回ると同じ点に戻るので波動関数は1価：$\psi(\phi+2\pi)=\psi(\phi)$。

$$\psi(\phi+2\pi)=Ae^{i\alpha\phi}e^{2\pi i\alpha}+Be^{-i\alpha\phi}e^{-2\pi i\alpha}$$

これが $\psi(\phi)$ に等しいためには $e^{2\pi i\alpha}=\cos2\pi\alpha+i\sin2\pi\alpha=1$、すなわち $\alpha$ が整数。これを $m=0,\pm1,\pm2,\dots$ と書くと $E_m=m^2\hbar^2/2I$（$\alpha=\sqrt{2IE}/\hbar$ を $E$ について解いても同じ）。

**途中式3：縮重した $\pm m$ と係数の決め方**。$m=\pm l$ が独立な状態として共存するには直交が必要で、資料は同じ $A,B$ をもつ $\psi_{\pm l}$ について

$$\int_0^{2\pi}\psi_{-l}^*\psi_{+l}\,d\phi=2\pi(A^*B+B^*A)=0\ \ (3.60)\qquad \int_0^{2\pi}|\psi_m|^2d\phi=2\pi(|A|^2+|B|^2)=1\ \ (3.61)$$

を課し、最も簡単な $B=0$、$A=1/\sqrt{2\pi}$（正の実数）を選んで式(3.62)–(3.64)の $e^{im\phi}/\sqrt{2\pi}$ を得る。

**途中式4：cos 型・sin 型を作る**（本サイトによる補足。資料 pp.63–65 には cos・sin 型の記述はない）。$m\ne0$ では $\psi_m$ と $\psi_{-m}$ が同じ $E_m$ をもつので、その線形結合も同じ $E_m$ の固有関数になる。和と差をとると

$$\psi_m^{c}=\frac{\psi_m+\psi_{-m}}{\sqrt2}=\frac{\cos m\phi}{\sqrt\pi}\qquad \psi_m^{s}=\frac{\psi_m-\psi_{-m}}{\sqrt2\,i}=\frac{\sin m\phi}{\sqrt\pi}$$

規格化と直交性を積分で確認する（$m\ne0$）。

$$\int_0^{2\pi}\frac{\cos^2m\phi}{\pi}d\phi=\frac1\pi\int_0^{2\pi}\frac{1+\cos2m\phi}{2}d\phi=1\qquad \int_0^{2\pi}\frac{\sin^2m\phi}{\pi}d\phi=1\qquad \int_0^{2\pi}\frac{\cos m\phi\,\sin m\phi}{\pi}d\phi=\frac{1}{2\pi}\int_0^{2\pi}\sin2m\phi\,d\phi=0$$

指数型どうしも $\int_0^{2\pi}\psi_m^*\psi_{m'}d\phi=\frac{1}{2\pi}\int_0^{2\pi}e^{i(m'-m)\phi}d\phi=\delta_{mm'}$ で正規直交。$m=0$ は $\psi_0=1/\sqrt{2\pi}$ の1つだけで縮重しない。

cos 型・sin 型は実関数で、エネルギーの固有関数だが、角運動量 $\hat L_z=-i\hbar\,d/d\phi$（[[sc-lz]]）の固有関数ではない（$\hat L_z\cos m\phi\propto\sin m\phi$）。回転の向きが決まらない定在波で、井戸の中の粒子の $\sin$ が運動量の固有関数でないこと（[[sc-uncert]]）と同じ構図。

**演習II との対応**：『演習問題 II』の設問4〜6 はここ（$\alpha$ の導出・周期的境界条件・$\pm m$ の縮重と cos/sin 型・規格化と直交性）を参照。演習問題 II の本文は手元になく未照合なので、対応は依頼時の指定による。

::cite 出典：『構造化学2026 配布資料』PDF p.63（§3.7.2–3.7.3、式(3.56)–(3.59)）、PDF p.64（式(3.60)–(3.64)）、PDF p.65（$\psi_{-m}(\phi)=\psi_m(-\phi)$ の解釈）。cos・sin 型の構成とその積分は本サイトで追加。`,
 deps:['sc-tise','sc-reduced','sc-sepvar'],src:[['資料','3.7.1–3.7.3 配布資料 p.59–65（式(3.56)–(3.64)、図3.19）']]},
{id:'sc-lz',s:'sc',c:6,k:'定理',t:'角運動量の z 成分 L̂z',sh:'角運動量 Lz',
 g:'L̂z = −iℏ ∂/∂φ。平面回転の波動関数はその固有関数で、角運動量は ℏ の整数倍 mℏ に量子化される。',
 sym:[['cf',R`\hat L_z`,'角運動量演算子'],['cv',R`\mathbf r,\mathbf p`,'位置・運動量'],['ck',R`m`,'量子数'],['ce',R`L_z`,'角運動量の z 成分']],
 body:R`角運動量 $\mathbf L=\cv{\mathbf r}\times\cv{\mathbf p}$、$L_z=xp_y-yp_x$。古典的な回転エネルギー $E=L_z^2/2I$ と [[sc-rot2d]] の結果を比べると $L_z=m\hbar$。演算子に置き換えると（[[sc-operators]]）

$$\cf{\hat L_z}=-i\hbar\left(x\frac{\partial}{\partial y}-y\frac{\partial}{\partial x}\right)=-i\hbar\frac{\partial}{\partial\phi},\qquad \cf{\hat L_z}\,\psi_m=\ck m\hbar\,\psi_m$$

平面回転の波動関数は、ハミルトニアンと $\hat L_z$ の両方の固有関数。$m$ の符号を変えると回転の向きと $\mathbf L$ の向きが反転する。3次元版は [[sc-l3d]]。`,
 proof:[R`極座標 $x=r\cos\phi$、$y=r\sin\phi$ で、$r$ を止めて $\phi$ で微分する（連鎖律）。$\dfrac{\partial}{\partial\phi}=\dfrac{\partial x}{\partial\phi}\dfrac\partial{\partial x}+\dfrac{\partial y}{\partial\phi}\dfrac\partial{\partial y}=-y\dfrac\partial{\partial x}+x\dfrac\partial{\partial y}$。`,R`よって $\hat L_z=x\hat p_y-y\hat p_x=-i\hbar\left(x\dfrac\partial{\partial y}-y\dfrac\partial{\partial x}\right)=-i\hbar\dfrac\partial{\partial\phi}$。`,R`$\hat L_z\dfrac{e^{im\phi}}{\sqrt{2\pi}}=-i\hbar\cdot im\,\dfrac{e^{im\phi}}{\sqrt{2\pi}}=m\hbar\,\psi_m$。`,R`エネルギーとの関係：$\hat H=\dfrac{\hat L_z^2}{2I}=-\dfrac{\hbar^2}{2I}\dfrac{d^2}{d\phi^2}$。固有値は $\dfrac{m^2\hbar^2}{2I}$ で [[sc-rot2d]] と一致する。`],
 deps:['sc-rot2d','sc-operators'],src:[['資料','3.7.4 配布資料 p.64–67（図3.20–3.21）']]},
{id:'sc-q6',s:'sc',c:6,k:'演習',t:'確認問題 3.7：平面内の回転',sh:'確認問題 3.7',
 g:'円環上の電子のモデル、重ね合わせの状態での角運動量。',
 sym:[],
 body:R`本サイトで作った確認問題（資料にはない）。

**(1)** $e^{im\phi}$ で $m=\frac12$ が許されない理由を述べよ。

**(2)** ベンゼンの6個のπ電子を、半径 $r=0.139$ nm の円周上を回る電子とみなす。1つの状態に2個ずつ下から詰めるとき、最も低い励起は $m$ がいくつからいくつへの遷移か。そのエネルギーと波長を求めよ。

**(3)** $\psi=\frac1{\sqrt\pi}\cos\phi$ の状態で $L_z$ を測ると、どんな値がどんな確率で得られるか。期待値はいくらか。`,
 proof:[R`(1) $\phi\to\phi+2\pi$ で $e^{i\pi}=-1$ 倍になり、同じ場所なのに値が違ってしまう（1価でない）。`,R`(2) $m=0$ に2個、$m=\pm1$ に4個で6個になる。励起は $|m|=1\to2$。$\Delta E=\dfrac{(4-1)\hbar^2}{2m_er^2}=\dfrac{3\times(1.055\times10^{-34})^2}{2\times9.11\times10^{-31}\times(1.39\times10^{-10})^2}=9.48\times10^{-19}$ J。$\lambda=hc/\Delta E\approx210$ nm。実際のベンゼンも紫外（約 180–260 nm）に吸収をもつ。`,R`(3) $\cos\phi=\frac12(e^{i\phi}+e^{-i\phi})$ なので $\psi=\frac1{\sqrt2}(\psi_{+1}+\psi_{-1})$。$+\hbar$ と $-\hbar$ が確率 $\frac12$ ずつ。期待値は0。`],
 deps:['sc-rot2d','sc-lz'],src:[['本サイト','自作の確認問題と解答']]}
);
