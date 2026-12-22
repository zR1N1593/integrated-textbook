/* 構造化学　第8章 5.1–5.2 3次元と極座標（3 項目） */
NODES.push(
{id:'sc-box3d',s:'sc',c:8,k:'例',t:'3次元井戸型ポテンシャル中の粒子',sh:'3次元の箱',
 g:'3方向に分離でき、エネルギーは各方向の和。立方体だと (2,1,1),(1,2,1),(1,1,2) のように縮重する。',
 sym:[['ck',R`a,b,c,\ n_x,n_y,n_z`,'辺の長さ・量子数'],['cv',R`x,y,z`,'位置'],['ce',R`E,\ \psi`,'エネルギー・波動関数']],
 body:R`直方体の内部で $U=0$。ラプラシアン $\nabla^2=\partial_x^2+\partial_y^2+\partial_z^2$ を使い、$\psi=X(x)Y(y)Z(z)$ で分離すると各方向が [[sc-box1d]] と同じ問題になる（[[sc-separable]]）。

$$\ce\psi=\sqrt{\frac{8}{abc}}\sin\frac{\ck{n_x}\pi x}{\ck a}\sin\frac{\ck{n_y}\pi y}{\ck b}\sin\frac{\ck{n_z}\pi z}{\ck c},\qquad \ce E=\frac{h^2}{8m}\left(\frac{\ck{n_x}^2}{\ck a^2}+\frac{\ck{n_y}^2}{\ck b^2}+\frac{\ck{n_z}^2}{\ck c^2}\right)$$

立方体（辺 $L$）では $(2,1,1),(1,2,1),(1,1,2)$ がすべて $E=3h^2/4mL^2$ で**縮重**し、それらの波動関数は互いに直交する。辺の長さがすべて異なれば縮重は解ける。`,
 proof:[R`$\psi=XYZ$ を代入して両辺を $\psi$ で割ると $-\dfrac{\hbar^2}{2m}\left(\dfrac{X''}X+\dfrac{Y''}Y+\dfrac{Z''}Z\right)=E$。各項は1つの変数だけの関数なので、それぞれが定数 $E_x,E_y,E_z$ で、$E=E_x+E_y+E_z$。`,R`それぞれは [[sc-box1d]] と同じ式なので $X=\sqrt{\dfrac2a}\sin\dfrac{n_x\pi x}a$、$E_x=\dfrac{n_x^2h^2}{8ma^2}$ など。規格化定数の積は $\sqrt{\dfrac8{abc}}$。`,R`立方体で $(2,1,1)$：$E=\dfrac{(4+1+1)h^2}{8mL^2}=\dfrac{3h^2}{4mL^2}$。$(1,2,1)$、$(1,1,2)$ も同じ。`,R`$\psi_{2,1,1}$ と $\psi_{1,2,1}$ の直交性：積分は3つの積に分かれ、$x$ の部分 $\dfrac2L\displaystyle\int_0^L\sin\frac{2\pi x}L\sin\frac{\pi x}Ldx=0$ なので全体も0。`],
 deps:['sc-box1d','sc-separable'],same:[],src:[['資料','5.1 配布資料 p.78–81（図5.1）']]},
{id:'sc-polar',s:'sc',c:8,k:'定義',t:'3次元極座標とラプラシアン',sh:'3次元極座標',
 g:'球対称なクーロン力を扱うため (r, θ, φ) を使う。ラプラシアンは r 部分と角度部分に分かれ、体積素片は r² sinθ dr dθ dφ。',
 sym:[['cv',R`r,\theta,\phi`,'極座標'],['ce',R`\nabla^2,\ d\tau`,'ラプラシアン・体積素片']],
 body:R`$x=r\sin\theta\cos\phi$、$y=r\sin\theta\sin\phi$、$z=r\cos\theta$（$0\le\theta\le\pi$、$0\le\phi\le2\pi$）。連鎖律でデカルト座標の微分を書き換えると

$$\ce{\nabla^2}=\frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2\frac{\partial}{\partial r}\right)+\frac{1}{r^2}\left[\frac{1}{\sin\theta}\frac{\partial}{\partial\theta}\left(\sin\theta\frac{\partial}{\partial\theta}\right)+\frac{1}{\sin^2\theta}\frac{\partial^2}{\partial\phi^2}\right]$$

$$\ce{d\tau}=r^2\sin\theta\,dr\,d\theta\,d\phi$$

$dr\,d\theta\,d\phi$ は長さの次元しかないので体積にならない。体積素片を積分すると球の体積 $\frac43\pi R^3$、角度部分だけなら表面積 $4\pi r^2$。角度部分が回転子 [[sc-rot3d]] のハミルトニアンになる。`,
 proof:[R`$r=\sqrt{x^2+y^2+z^2}$、$\cos\theta=z/r$、$\tan\phi=y/x$ から $\dfrac{\partial r}{\partial z}=\dfrac zr=\cos\theta$、$\dfrac{\partial\theta}{\partial z}=-\dfrac{\sin\theta}r$、$\dfrac{\partial\phi}{\partial z}=0$。`,R`連鎖律で $\dfrac\partial{\partial z}=\cos\theta\dfrac\partial{\partial r}-\dfrac{\sin\theta}r\dfrac\partial{\partial\theta}$。`,R`同様に $\dfrac\partial{\partial x}=\sin\theta\cos\phi\dfrac\partial{\partial r}+\dfrac{\cos\theta\cos\phi}r\dfrac\partial{\partial\theta}-\dfrac{\sin\phi}{r\sin\theta}\dfrac\partial{\partial\phi}$、$\dfrac\partial{\partial y}=\sin\theta\sin\phi\dfrac\partial{\partial r}+\dfrac{\cos\theta\sin\phi}r\dfrac\partial{\partial\theta}+\dfrac{\cos\phi}{r\sin\theta}\dfrac\partial{\partial\phi}$。`,R`それぞれを2回作用させて足すと、交差する項が打ち消し合い、本文の $\nabla^2$ になる。`,R`体積素片：3辺の長さは $dr$、$r\,d\theta$、$r\sin\theta\,d\phi$（緯度の円の半径が $r\sin\theta$）。積が $r^2\sin\theta\,dr\,d\theta\,d\phi$。`,R`球の体積：$\displaystyle\int_0^Rr^2dr\int_0^\pi\sin\theta\,d\theta\int_0^{2\pi}d\phi=\frac{R^3}3\cdot2\cdot2\pi=\frac43\pi R^3$。`],
 src:[['資料','5.2 配布資料 p.81–84（図5.2–5.3）']]},
{id:'sc-q8',s:'sc',c:8,k:'演習',t:'確認問題 5.1–5.2：3次元の箱と極座標',sh:'確認問題 5.1–5.2',
 g:'縮重度の数え上げ、極座標での積分とラプラシアンの計算。',
 sym:[],
 body:R`本サイトで作った確認問題（資料にはない）。

**(1)** 立方体の箱で、エネルギーを $\frac{h^2}{8mL^2}$ の単位で測る。低いほうから4つの値と、それぞれの縮重度を答えよ。

**(2)** $a=b\ne c$ の直方体では、$(2,1,1),(1,2,1),(1,1,2)$ の縮重はどうなるか。

**(3)** $\displaystyle\int e^{-2r/a}d\tau$ を全空間で計算せよ。

**(4)** $\nabla^2e^{-r/a}$ を求めよ。`,
 proof:[R`(1) $n_x^2+n_y^2+n_z^2$ の値は、3（1重）、6（3重）、9（$(2,2,1)$ など3重）、11（$(3,1,1)$ など3重）。`,R`(2) $(2,1,1)$ と $(1,2,1)$ は等しいまま（2重）、$(1,1,2)$ だけ離れる。対称性が下がると縮重の一部が解ける。`,R`(3) 角度の積分で $4\pi$。$4\pi\displaystyle\int_0^\infty r^2e^{-2r/a}dr=4\pi\cdot\frac{2!}{(2/a)^3}=\pi a^3$。水素の 1s の規格化定数 $1/\sqrt{\pi a_0^3}$ はここから出る。`,R`(4) 角度によらないので $\dfrac1{r^2}\dfrac d{dr}\left(r^2\dfrac{d}{dr}e^{-r/a}\right)=\left(\dfrac1{a^2}-\dfrac2{ar}\right)e^{-r/a}$。`],
 deps:['sc-box3d','sc-polar'],src:[['本サイト','自作の確認問題と解答']]}
);
