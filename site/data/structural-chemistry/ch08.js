/* 構造化学　第8章 5.1–5.2 3次元と極座標（2 項目） */
NODES.push(
{id:'sc-box3d',s:'sc',c:8,k:'例',t:'3次元井戸型ポテンシャル中の粒子',sh:'3次元の箱',
 g:'3方向に分離でき、エネルギーは各方向の和。立方体だと (2,1,1),(1,2,1),(1,1,2) のように縮重する。',
 sym:[['ck',R`a,b,c,\ n_x,n_y,n_z`,'辺の長さ・量子数'],['cv',R`x,y,z`,'位置'],['ce',R`E,\ \psi`,'エネルギー・波動関数']],
 body:R`直方体の内部で $U=0$。ラプラシアン $\nabla^2=\partial_x^2+\partial_y^2+\partial_z^2$ を使い、$\psi=X(x)Y(y)Z(z)$ で分離すると各方向が [[sc-box1d]] と同じ問題になる（[[sc-separable]]）。

$$\ce\psi=\sqrt{\frac{8}{abc}}\sin\frac{\ck{n_x}\pi x}{\ck a}\sin\frac{\ck{n_y}\pi y}{\ck b}\sin\frac{\ck{n_z}\pi z}{\ck c},\qquad \ce E=\frac{h^2}{8m}\left(\frac{\ck{n_x}^2}{\ck a^2}+\frac{\ck{n_y}^2}{\ck b^2}+\frac{\ck{n_z}^2}{\ck c^2}\right)$$

立方体（辺 $L$）では $(2,1,1),(1,2,1),(1,1,2)$ がすべて $E=3h^2/4mL^2$ で**縮重**し、それらの波動関数は互いに直交する。辺の長さがすべて異なれば縮重は解ける。`,
 deps:['sc-box1d','sc-separable'],same:[],src:[['資料','5.1 配布資料 p.78–81（図5.1）']]},
{id:'sc-polar',s:'sc',c:8,k:'定義',t:'3次元極座標とラプラシアン',sh:'3次元極座標',
 g:'球対称なクーロン力を扱うため (r, θ, φ) を使う。ラプラシアンは r 部分と角度部分に分かれ、体積素片は r² sinθ dr dθ dφ。',
 sym:[['cv',R`r,\theta,\phi`,'極座標'],['ce',R`\nabla^2,\ d\tau`,'ラプラシアン・体積素片']],
 body:R`$x=r\sin\theta\cos\phi$、$y=r\sin\theta\sin\phi$、$z=r\cos\theta$（$0\le\theta\le\pi$、$0\le\phi\le2\pi$）。連鎖律でデカルト座標の微分を書き換えると

$$\ce{\nabla^2}=\frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2\frac{\partial}{\partial r}\right)+\frac{1}{r^2}\left[\frac{1}{\sin\theta}\frac{\partial}{\partial\theta}\left(\sin\theta\frac{\partial}{\partial\theta}\right)+\frac{1}{\sin^2\theta}\frac{\partial^2}{\partial\phi^2}\right]$$

$$\ce{d\tau}=r^2\sin\theta\,dr\,d\theta\,d\phi$$

$dr\,d\theta\,d\phi$ は長さの次元しかないので体積にならない。体積素片を積分すると球の体積 $\frac43\pi R^3$、角度部分だけなら表面積 $4\pi r^2$。角度部分が回転子 [[sc-rot3d]] のハミルトニアンになる。`,
 src:[['資料','5.2 配布資料 p.81–84（図5.2–5.3）']]}
);
