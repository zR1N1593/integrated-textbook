/* 構造化学　第9章 5.3–5.4 剛体回転子と角運動量（2 項目） */
NODES.push(
{id:'sc-rot3d',s:'sc',c:9,k:'定理',t:'3次元の剛体回転子と球面調和関数',sh:'3次元回転子',
 g:'球面上を回る粒子の波動関数は球面調和関数 Y_lm。エネルギーは l(l+1)ℏ²/2I で、1つの l に 2l+1 個の m が縮重する。',
 sym:[['cv',R`\theta,\phi`,'角度'],['ck',R`l,m,I`,'量子数・慣性モーメント'],['cf',R`P_l,\ P_l^{|m|}`,'ルジャンドル多項式・陪多項式'],['ce',R`Y_{l,m},\ E_l`,'球面調和関数・エネルギー']],
 body:R`$r$ が一定なので [[sc-polar]] のラプラシアンの角度部分だけが残る。$\psi=\Theta(\theta)\Phi(\phi)$ と分離すると、$\Phi$ は平面回転 [[sc-rot2d]] と同じ $e^{im\phi}/\sqrt{2\pi}$、$\Theta$ は $z=\cos\theta$ で

$$(1-z^2)\Theta''-2z\Theta'+\left[l(l+1)-\frac{m^2}{1-z^2}\right]\Theta=0,\qquad l(l+1)=\frac{2IE}{\hbar^2}$$

$m=0$ はルジャンドルの微分方程式。級数が発散しない条件から $\ck l=0,1,2,\dots$、$|\ck m|\le \ck l$。

$$\ce{Y_{l,m}(\theta,\phi)}=(-1)^{\frac{|m|+m}{2}}\left[\frac{2l+1}{4\pi}\frac{(l-|m|)!}{(l+|m|)!}\right]^{1/2}\cf{P_l^{|m|}}(\cos\theta)\,e^{im\phi},\qquad \ce{E_l}=\frac{\ck l(\ck l+1)\hbar^2}{2\ck I}$$

エネルギーは $m$ によらず、$2l+1$ 重に縮重する。例：$Y_{0,0}=\sqrt{1/4\pi}$、$Y_{1,0}=\sqrt{3/4\pi}\cos\theta$。規格直交性は $\iint Y^*_{l',m'}Y_{l,m}\sin\theta\,d\theta\,d\phi=\delta_{ll'}\delta_{mm'}$。

**ルジャンドル多項式**：$P_0=1$、$P_1=z$、$P_2=\frac12(3z^2-1)$、$P_3=\frac12(5z^3-3z)$。陪多項式は $P_l^{|m|}(z)=(1-z^2)^{|m|/2}\,\dfrac{d^{|m|}P_l}{dz^{|m|}}$。

**球面調和関数の式**：

- $Y_{1,\pm1}=\mp\sqrt{\dfrac3{8\pi}}\sin\theta\,e^{\pm i\phi}$
- $Y_{2,0}=\sqrt{\dfrac5{16\pi}}(3\cos^2\theta-1)$
- $Y_{2,\pm1}=\mp\sqrt{\dfrac{15}{8\pi}}\sin\theta\cos\theta\,e^{\pm i\phi}$
- $Y_{2,\pm2}=\sqrt{\dfrac{15}{32\pi}}\sin^2\theta\,e^{\pm2i\phi}$

規格化の確認（$Y_{1,0}$）：$\displaystyle\frac3{4\pi}\int_0^{2\pi}d\phi\int_0^\pi\cos^2\theta\sin\theta\,d\theta=\frac3{4\pi}\cdot2\pi\cdot\frac23=1$。これらは水素原子の s、p、d 軌道の角度部分としてそのまま使われる（[[sc-h-qn]]）。`,
 proof:[R`$\psi=\Theta\Phi$ を代入し、$\phi$ だけの項を $-m^2$ とおいて分離（[[sc-separable]]）。`,R`$\Phi$ の式は平面回転と同じ形なので $m$ は整数。`,R`$z=\cos\theta$ で $\Theta$ の式をルジャンドル型にし、級数 $\sum a_jz^j$ の漸化式 $a_{j+2}=\frac{(j+l+1)(j-l)}{(j+2)(j+1)}a_j$ を得る。`,R`級数が切れる条件から $l$ は0以上の整数。$m\ne0$ の解はルジャンドル多項式を $|m|$ 回微分した陪多項式で、$|m|\le l$。`],
 deps:['sc-rot2d','sc-polar','sc-separable'],src:[['資料','5.3 配布資料 p.85–97（表5.1、図5.4–5.5）']]},
{id:'sc-l3d',s:'sc',c:9,k:'定理',t:'3次元の角運動量：固有値と交換関係',sh:'角運動量の交換関係',
 g:'|L| = ℏ√(l(l+1)) と Lz = mℏ は同時に決まるが、Lx, Ly, Lz のうち2つ以上は同時に決まらない。',
 sym:[['cf',R`\hat L^2,\ \hat L_x,\hat L_y,\hat L_z`,'角運動量演算子'],['ck',R`l,m,\hbar`,'量子数・定数'],['cv',R`Y_{l,m}`,'球面調和関数']],
 body:R`極座標で書くと $\hat L_z=-i\hbar\,\partial/\partial\phi$、$\hat L^2=-\hbar^2[\text{角度部分}]$ で、回転子の方程式は $\hat L^2\psi=2IE\psi$ と書ける。したがって

$$\cf{\hat L^2}\,Y_{l,m}=\ck l(\ck l+1)\ck\hbar^2\,Y_{l,m},\qquad \cf{\hat L_z}\,Y_{l,m}=\ck m\ck\hbar\,Y_{l,m},\qquad |\mathbf L|=\hbar\sqrt{l(l+1)}$$

交換関係は

$$[\cf{\hat L_x},\cf{\hat L_y}]=i\hbar\cf{\hat L_z},\quad [\hat L_y,\hat L_z]=i\hbar\hat L_x,\quad [\hat L_z,\hat L_x]=i\hbar\hat L_y,\qquad [\cf{\hat L^2},\hat L_i]=0$$

[[sc-uncert]] から、成分どうしは同時に決まらないが、大きさ $|\mathbf L|$ と1成分は同時に決まる。量子論の講義の「可換 ⇔ 同時測定可能」（[[thm-3]]）の代表例。スピン（[[ex-sg]]）も同じ交換関係をもつ角運動量の仲間。

**ベクトルで描くと**：$\mathbf L$ を長さ $\hbar\sqrt{l(l+1)}$ の矢印とみると、$z$ 成分が $m\hbar$ に決まっているので、矢印の先は $z$ 軸のまわりの円の上のどこかにあり、$x,y$ 成分は決まらない。$m$ の最大値は $l$ で、$l\hbar<\hbar\sqrt{l(l+1)}$ なので、$l\ge1$ では矢印が $z$ 軸と完全に重なることはない。もし重なれば $L_x=L_y=0$ と3成分がすべて決まり、交換関係に反してしまう。`,
 proof:[R`$\hat L_x=\hat y\hat p_z-\hat z\hat p_y$、$\hat L_y=\hat z\hat p_x-\hat x\hat p_z$。0にならない交換子は $[\hat z,\hat p_z]=i\hbar$ を含む2つだけ。`,R`$[\hat L_x,\hat L_y]=\hat y\hat p_x[\hat p_z,\hat z]+\hat x\hat p_y[\hat z,\hat p_z]=i\hbar(\hat x\hat p_y-\hat y\hat p_x)=i\hbar\hat L_z$。`,R`$[\hat L_x^2,\hat L_z]=\hat L_x[\hat L_x,\hat L_z]+[\hat L_x,\hat L_z]\hat L_x=-i\hbar(\hat L_x\hat L_y+\hat L_y\hat L_x)$。`,R`$[\hat L_y^2,\hat L_z]=+i\hbar(\hat L_x\hat L_y+\hat L_y\hat L_x)$、$[\hat L_z^2,\hat L_z]=0$。足すと $[\hat L^2,\hat L_z]=0$。`,R`回転子のエネルギーは $\hat H=\hat L^2/2I$ なので、固有値は $\dfrac{l(l+1)\hbar^2}{2I}$。`],
 deps:['sc-rot3d','sc-lz','sc-uncert'],same:['thm-3'],src:[['資料','5.4 配布資料 p.97–101']]},
{id:'sc-q9',s:'sc',c:9,k:'演習',t:'確認問題 5.3–5.4：3次元の回転と角運動量',sh:'確認問題 5.3–5.4',
 g:'角運動量の大きさと向き、規格直交性、固有関数の確認。',
 sym:[],
 body:R`本サイトで作った確認問題（資料にはない）。

**(1)** $l=2$ のとき、角運動量の大きさ、$L_z$ がとりうる値、$\mathbf L$ と $z$ 軸のなす角の最小値を求めよ。

**(2)** $Y_{0,0}$ と $Y_{1,0}$ が直交することを示せ。

**(3)** $\cos\theta$ が $\hat L^2$ の固有関数であることを、微分して確かめよ。

**(4)** $E_1$ と $E_2$（3次元の回転子）の間隔を $\hbar^2/2I$ の単位で求め、それぞれの縮重度を答えよ。`,
 proof:[R`(1) $|\mathbf L|=\sqrt6\,\hbar$。$L_z=0,\pm\hbar,\pm2\hbar$。最小の角は $\cos\theta=2/\sqrt6$ から約 $35.3^\circ$。`,R`(2) $\displaystyle\iint\cos\theta\sin\theta\,d\theta\,d\phi=2\pi\int_{-1}^1z\,dz=0$。`,R`(3) $\hat L^2\cos\theta=-\hbar^2\dfrac1{\sin\theta}\dfrac d{d\theta}\left(\sin\theta\cdot(-\sin\theta)\right)=\hbar^2\dfrac{2\sin\theta\cos\theta}{\sin\theta}=2\hbar^2\cos\theta$。固有値 $2\hbar^2=1(1+1)\hbar^2$ なので $l=1$。`,R`(4) $E_1=2$、$E_2=6$ なので間隔は4。縮重度は3と5。`],
 deps:['sc-rot3d','sc-l3d'],src:[['本サイト','自作の確認問題と解答']]}
);
