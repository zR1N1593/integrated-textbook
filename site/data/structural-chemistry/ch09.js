/* 構造化学　第9章 5.3–5.4 剛体回転子と角運動量（2 項目） */
NODES.push(
{id:'sc-rot3d',s:'sc',c:9,k:'定理',t:'3次元の剛体回転子と球面調和関数',sh:'3次元回転子',
 g:'球面上を回る粒子の波動関数は球面調和関数 Y_lm。エネルギーは l(l+1)ℏ²/2I で、1つの l に 2l+1 個の m が縮重する。',
 sym:[['cv',R`\theta,\phi`,'角度'],['ck',R`l,m,I`,'量子数・慣性モーメント'],['cf',R`P_l,\ P_l^{|m|}`,'ルジャンドル多項式・陪多項式'],['ce',R`Y_{l,m},\ E_l`,'球面調和関数・エネルギー']],
 body:R`$r$ が一定なので [[sc-polar]] のラプラシアンの角度部分だけが残る。$\psi=\Theta(\theta)\Phi(\phi)$ と分離すると、$\Phi$ は平面回転 [[sc-rot2d]] と同じ $e^{im\phi}/\sqrt{2\pi}$、$\Theta$ は $z=\cos\theta$ で

$$(1-z^2)\Theta''-2z\Theta'+\left[l(l+1)-\frac{m^2}{1-z^2}\right]\Theta=0,\qquad l(l+1)=\frac{2IE}{\hbar^2}$$

$m=0$ はルジャンドルの微分方程式。級数が発散しない条件から $\ck l=0,1,2,\dots$、$|\ck m|\le \ck l$。

$$\ce{Y_{l,m}(\theta,\phi)}=(-1)^{\frac{|m|+m}{2}}\left[\frac{2l+1}{4\pi}\frac{(l-|m|)!}{(l+|m|)!}\right]^{1/2}\cf{P_l^{|m|}}(\cos\theta)\,e^{im\phi},\qquad \ce{E_l}=\frac{\ck l(\ck l+1)\hbar^2}{2\ck I}$$

エネルギーは $m$ によらず、$2l+1$ 重に縮重する。例：$Y_{0,0}=\sqrt{1/4\pi}$、$Y_{1,0}=\sqrt{3/4\pi}\cos\theta$。規格直交性は $\iint Y^*_{l',m'}Y_{l,m}\sin\theta\,d\theta\,d\phi=\delta_{ll'}\delta_{mm'}$。`,
 proof:[R`$\psi=\Theta\Phi$ を代入し、$\phi$ だけの項を $-m^2$ とおいて分離（[[sc-separable]]）。`,R`$\Phi$ の式は平面回転と同じ形なので $m$ は整数。`,R`$z=\cos\theta$ で $\Theta$ の式をルジャンドル型にし、級数 $\sum a_jz^j$ の漸化式 $a_{j+2}=\frac{(j+l+1)(j-l)}{(j+2)(j+1)}a_j$ を得る。`,R`級数が切れる条件から $l$ は0以上の整数。$m\ne0$ の解はルジャンドル多項式を $|m|$ 回微分した陪多項式で、$|m|\le l$。`],
 deps:['sc-rot2d','sc-polar','sc-separable'],src:[['資料','5.3 配布資料 p.85–97（表5.1、図5.4–5.5）']]},
{id:'sc-l3d',s:'sc',c:9,k:'定理',t:'3次元の角運動量：固有値と交換関係',sh:'角運動量の交換関係',
 g:'|L| = ℏ√(l(l+1)) と Lz = mℏ は同時に決まるが、Lx, Ly, Lz のうち2つ以上は同時に決まらない。',
 sym:[['cf',R`\hat L^2,\ \hat L_x,\hat L_y,\hat L_z`,'角運動量演算子'],['ck',R`l,m,\hbar`,'量子数・定数'],['cv',R`Y_{l,m}`,'球面調和関数']],
 body:R`極座標で書くと $\hat L_z=-i\hbar\,\partial/\partial\phi$、$\hat L^2=-\hbar^2[\text{角度部分}]$ で、回転子の方程式は $\hat L^2\psi=2IE\psi$ と書ける。したがって

$$\cf{\hat L^2}\,Y_{l,m}=\ck l(\ck l+1)\ck\hbar^2\,Y_{l,m},\qquad \cf{\hat L_z}\,Y_{l,m}=\ck m\ck\hbar\,Y_{l,m},\qquad |\mathbf L|=\hbar\sqrt{l(l+1)}$$

交換関係は

$$[\cf{\hat L_x},\cf{\hat L_y}]=i\hbar\cf{\hat L_z},\quad [\hat L_y,\hat L_z]=i\hbar\hat L_x,\quad [\hat L_z,\hat L_x]=i\hbar\hat L_y,\qquad [\cf{\hat L^2},\hat L_i]=0$$

[[sc-uncert]] から、成分どうしは同時に決まらないが、大きさ $|\mathbf L|$ と1成分は同時に決まる。量子論の講義の「可換 ⇔ 同時測定可能」（[[thm-3]]）の代表例。スピン（[[ex-sg]]）も同じ交換関係をもつ角運動量の仲間。`,
 deps:['sc-rot3d','sc-lz','sc-uncert'],same:['thm-3'],src:[['資料','5.4 配布資料 p.97–101']]}
);
