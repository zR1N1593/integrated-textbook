/* 振動・波動論　第6章 6 1次元の波（11 項目） */
NODES.push(
{id:'vw-traveling',s:'vw',c:6,k:'定義',t:'進行波：位相速度・波数・波長',sh:'進行波',
 g:'x = 0 の単振動が速さ v_φ で伝わると u = A cos(kx − ωt − φ)。k = ω/v_φ = 2π/λ、v_φ = ω/k = νλ。波動方程式の解になる条件は ω = vk。',
 sym:[['cv',R`u(x,t)`,'変位'],['ck',R`k=2\pi/\lambda`,'波数'],['ck',R`v_\phi=\omega/k`,'位相速度']],
 body:R`**これまでとの違い**：第4章までは有限の系で、波数や振動数がとびとびのモードの重ね合わせだった。第6章では境界を考えず（弦は $-\infty<x<+\infty$）、1方向に進む波を扱う。方程式は同じ波動方程式

$$\frac{\partial^2u}{\partial t^2}=v^2\frac{\partial^2u}{\partial x^2}\qquad(6.1)$$

**直感**：ある位置の振動が隣の振動を引き起こし、それがまた隣へ…と伝わっていく。進行波では位置ごとに波の届く時刻が違うので、**位置ごとに振動の位相が違う**（振動のモードでは位相がそろっていた）。

**導出**：$x=0$ で $u(0,t)=A\cos(\omega t+\phi)$（式(6.2)）。これが速さ $v_\phi$ で伝わると、位置 $x$ では $x/v_\phi$ だけ遅れて同じ振動をする。

$$u(x,t)=A\cos\!\left[\omega\left(t-\frac{x}{v_\phi}\right)+\phi\right]\qquad(6.3)$$

$k=\omega/v_\phi$ とおき、$\cos$ が偶関数であることを使うと

$$u(x,t)=A\cos(kx-\omega t-\phi)\qquad(6.5)$$

$k$ を **波数**、$v_\phi=\omega/k$（式(6.6)）を **位相速度** という。$k$ は任意の値をとれる（弦のモードの $p_m$ のようにとびとびではない）。

**平行移動として見る**：$u=A\cos(k(x-v_\phi t)-\phi)$ なので、$t=0$ の形 $A\cos(kx-\phi)$ が形を保ったまま $+x$ 方向に $v_\phi t$ だけずれたもの（図6.1）。

**波動方程式の解になる条件**：(6.5) を (6.1) に代入すると $-\omega^2=-v^2k^2$。

$$\omega=vk\qquad(6.7)$$

つまり $v_\phi=v$。これが **分散関係**。第4章の弦のモードと同じ関係で、分散関係は境界条件によらない。

**まとめ**：$k=\dfrac{\omega}{v_\phi}=\dfrac{2\pi}{\lambda}$、$\omega=\dfrac{2\pi}{T}=2\pi\nu$、$v_\phi=\dfrac\omega k=\nu\lambda$。

::cite 出典：振動・波動論 第7回 PDF p.29–33、第8回 PDF p.11–16（教科書 pp.110–113、式(6.1)–(6.7)、図6.1）。第8回 p.11–16 は第7回の内容の再掲。`,
 deps:['vw-string-modes'],same:['sc-wave-eq'],src:[['資料','第7回 PDF p.29–33、第8回 PDF p.11–16（教科書 pp.110–113、式(6.1)–(6.7)）']]},
{id:'vw-dispersion',s:'vw',c:6,k:'定理',t:'分散：波数によって位相速度が変わる',sh:'分散関係',
 g:'振り子をばねでつないだ系の連続版では ω² = ω₀² + v²k²。位相速度が k によって変わる（分散がある）。プラズマ中の電磁波も同じ形で、ω < ω_P は伝わらない。',
 sym:[['ce',R`\omega(k)`,'分散関係'],['ck',R`\omega_0,\ \omega_P`,'振り子・プラズマの振動数'],['ck',R`c`,'光速']],
 body:R`**「分散」の意味**：波数 $k$ によって位相速度 $v_\phi$ が違うこと。波動方程式 (6.1) では $v_\phi=v=\sqrt{T/\sigma}$ で一定なので **分散がない**。

**分散のある例（振り子の鎖、図6.2）**：

$$\frac{d^2x_n}{dt^2}=-\frac gl x_n-\frac kM(x_n-x_{n-1})+\frac kM(x_{n+1}-x_n)\qquad(6.9)$$

自由度を増やして連続体に移ると（[[vw-discrete-continuum]]）

$$\frac{\partial^2u}{\partial t^2}=-\omega_0^2u+v^2\frac{\partial^2u}{\partial x^2}\qquad(6.10)$$

（スライド p.18 の右下に再掲された (6.10) は右辺の微分が $\partial^2/\partial t^2$ になっているが、$\partial^2/\partial x^2$ の誤記。）(6.5) を代入すると

$$\omega^2=\omega_0^2+v^2k^2\ \ (6.11)\qquad \omega=\sqrt{\omega_0^2+v^2k^2}\ \ (6.12)\qquad v_\phi=\frac{\sqrt{\omega_0^2+v^2k^2}}{k}\ \ (6.13)$$

位相速度が $k$ に依存する。$\omega_0=0$ なら $\omega=vk$ に戻る。この2つが代表的な分散関係。

::fig vw-dispersion

**プラズマ中の電磁波**：金属や電離層の中の自由電子がつくるプラズマでは

$$\omega^2=\omega_P^2+c^2k^2$$

- $\omega<\omega_P$ の電磁波はプラズマ中を伝われず、表面で反射される（[[vw-forced-2dof]] の金属光沢）。（スライド p.20 では「$\omega<\omega_0$」と書かれているが、$\omega_P$ の誤記と読んだ。）
- 位相速度 $v_\phi=\sqrt{c^2+\omega_P^2/k^2}>c$ で光速を超える。

**相対性理論と矛盾しないか**：位相速度で進むのは、各点が隣と少しずつ位相のずれた単振動をしているという状態で、情報を運ばない。情報を送るには振幅や振動数を変える必要があり、それは **群速度**（[[vw-group]]）で伝わる。このプラズマの例では群速度は光速を超えない（[[vw-group]] の例題6.2）。

::cite 出典：振動・波動論 第8回 PDF p.17–21（教科書 pp.114–116、式(6.9)–(6.13)、図6.2–6.3）。図は本サイトで計算して作成。`,
 proof:[R`連続体への移り方：$\dfrac kM(x_{n+1}-2x_n+x_{n-1})\to\dfrac{ka^2}M\dfrac{\partial^2u}{\partial x^2}$（$a$ はおもりの間隔）。$v^2=\dfrac{ka^2}M$ とおく。`,R`$u=A\cos(kx-\omega t-\phi)$ では $\partial_t^2u=-\omega^2u$、$\partial_x^2u=-k^2u$。(6.10) に入れると $-\omega^2=-\omega_0^2-v^2k^2$。`,R`$\omega<\omega_0$ のとき（本サイトによる補足）：$k^2=\dfrac{\omega^2-\omega_0^2}{v^2}$ が負になる。$k=i\kappa$、$\kappa=\dfrac{\sqrt{\omega_0^2-\omega^2}}v$ とすると、変位は $e^{-\kappa x}\cos\omega t$ で、進まずに奥へ行くほど小さくなる。`,R`量子論のトンネル効果で、壁の中の波動関数が $e^{-\kappa x}$ で減るのと同じ形をしている（[[sc-tunnel]]）。`],
 deps:['vw-traveling','vw-chain-dispersion'],src:[['資料','第8回 PDF p.17–21（教科書 pp.114–116、式(6.9)–(6.13)）']]},
{id:'vw-group',s:'vw',c:6,k:'定理',t:'群速度：うなりの山が進む速さ',sh:'群速度',
 g:'近い2つの進行波を足すと、空間的なうなりの包絡線が v_g = Δω/Δk → dω/dk で進む。中の細かい波は平均の位相速度で進む。',
 sym:[['ck',R`v_g=d\omega/dk`,'群速度'],['ck',R`k_{\mathrm{av}},\ \omega_{\mathrm{av}}`,'平均の波数・角振動数'],['ck',R`\Delta k,\ \Delta\omega`,'差']],
 body:R`**振幅変調**：波で情報を送るには振幅を時間的に変える。その一例がうなり（[[vw-beat]]）。$x=0$ で

$$u(0,t)=A\cos\omega_1t+A\cos\omega_2t\qquad(6.15)$$

$$u(0,t)=A(t)\cos\omega_{\mathrm{av}}t,\qquad A(t)=2A\cos\frac{\Delta\omega}{2}t\qquad(6.16)$$

（$\omega_{\mathrm{av}}=\frac{\omega_1+\omega_2}2$、$\Delta\omega=\omega_2-\omega_1$）。

**これが $x>0$ へ進むと**：それぞれを進行波にして足す。

$$u(x,t)=A\cos(k_1x-\omega_1t)+A\cos(k_2x-\omega_2t)\qquad(6.17)$$

$$\begin{aligned}u(x,t)=\ &2A\cos\!\left(\frac{\Delta k}{2}x-\frac{\Delta\omega}{2}t\right)\\&\times\cos(k_{\mathrm{av}}x-\omega_{\mathrm{av}}t)\quad(6.18)\end{aligned}$$

（スライド p.23 の (6.18) は左辺が $u(0,t)$ と書かれているが、$u(x,t)$ の誤記と読んだ。）後ろの因子は平均の波数・振動数をもつ進行波（式(6.19)）、前の因子はその振幅の変調で、空間的なうなりの構造（波長 $2\pi/(\Delta k/2)$、図6.4）。

**包絡線の速さ**：$2A\cos\frac{\Delta k}{2}\left(x-\frac{\Delta\omega}{\Delta k}t\right)$ なので

$$v_g=\frac{\Delta\omega}{\Delta k}=\frac{\omega_2-\omega_1}{k_2-k_1}\qquad(6.22)$$

$$\omega_1\approx\omega_2\ \text{では}\quad v_g=\frac{d\omega}{dk}\qquad(6.23)$$

$v_g$ を **群速度** という。中の細かい波は平均的な位相速度 $\omega_{\mathrm{av}}/k_{\mathrm{av}}$ で進む。

::fig vw-group

**例題6.1（分散のない波）**：$\omega=vk$ なら $v_g=d\omega/dk=v=v_\phi$。包絡線も中の波も同じ速さで進む。

**例題6.2（プラズマ中の電磁波）**：$\omega^2=\omega_P^2+c^2k^2$ を $k$ で微分すると $2\omega\,d\omega=2c^2k\,dk$。

$$v_g=\frac{c^2k}{\omega}=\frac{c^2k}{\sqrt{\omega_P^2+c^2k^2}}<c,\qquad v_\phi v_g=c^2$$

位相速度は光速より大きいが、群速度は光速より小さい（[[vw-dispersion]] の問いへの答え）。

**ラジオ放送（教科書のコラムの要約）**：AM ラジオは、局の周波数（1000 kHz 程度）の波の振幅を、音声（5 kHz 以下）で変調して送る。(6.16) の形で書くと、1つの局は中心の周波数の上下 5 kHz ほどの幅を使う。そのため、2つの局の周波数をあまり近づけることはできない。

**つながり**：物質波では $\omega=E/\hbar$、$k=p/\hbar$ で、群速度が粒子の速度になる（[[sc-debroglie]]）。

::cite 出典：振動・波動論 第8回 PDF p.22–27（教科書 pp.117–121、式(6.15)–(6.23)、図6.4、例題6.1–6.2）。p.25 の教科書コラムは本文の「ラジオ放送」の段落に要約した。図は本サイトで計算して作成。`,
 deps:['vw-beat','vw-dispersion'],same:['sc-debroglie'],src:[['資料','第8回 PDF p.22–27（教科書 pp.117–121、式(6.15)–(6.23)、例題6.1–6.2）']]},
{id:'vw-dalembert',s:'vw',c:6,k:'定理',t:'分散のない波の一般解（ダランベールの解）',sh:'ダランベールの解',
 g:'分散のない波動方程式の一般解は u = f(x − vt) + g(x + vt)。初期の形と初速度から f, g が決まる。静止から始めると形が半分ずつ左右に分かれる。',
 sym:[['cf',R`f,\ g`,'右向き・左向きの波形'],['cf',R`u_0(x),\ v_0(x)`,'初期の形と初速度']],
 body:R`**右向きと左向き**：分散がないとすべての波数の進行波が同じ速さで進むので、どんな関数 $f$ についても $f(x-vt)$ は (6.1) の解（形を保ったまま右へ進む、式(6.24)、図6.5）。左向きは $g(x+vt)$。一般解は

$$u(x,t)=f(x-vt)+g(x+vt)\qquad(6.25)$$

**補足（解であることの確認）**：$\xi=x-vt$ とおくと $\partial_tf=-vf'$、$\partial_t^2f=v^2f''$、$\partial_x^2f=f''$ なので (6.1) を満たす。$g$ も同様。

**初期値問題**：

$$u(x,0)=f(x)+g(x)=u_0(x),\qquad \left.\frac{\partial u}{\partial t}\right|_{t=0}=-vf'(x)+vg'(x)=v_0(x)\qquad(6.26)$$

1本目を $x$ で微分した $f'+g'=u_0'$ と2本目を連立すると

$$f'(x)=\frac12\left[u_0'(x)-\frac1vv_0(x)\right],\qquad g'(x)=\frac12\left[u_0'(x)+\frac1vv_0(x)\right]\qquad(6.27)$$

これを積分すれば $f,g$ が決まる。

**例題6.3（初速度0）**：$v_0=0$ なら $f'=g'=\frac12u_0'$、$f=g=\frac12u_0$（積分定数は $f+g=u_0$ で打ち消す）。

$$u(x,t)=\frac12u_0(x-vt)+\frac12u_0(x+vt)\qquad(6.28)$$

初めの形が高さ半分ずつの2つに分かれ、左右に進む（図6.6）。

::fig vw-dalembert

::cite 出典：振動・波動論 第8回 PDF p.28–30（教科書 pp.121–123、式(6.24)–(6.28)、図6.5–6.6、例題6.3）。図は本サイトで計算して作成。`,
 deps:['vw-traveling'],src:[['資料','第8回 PDF p.28–30（教科書 pp.121–123、式(6.24)–(6.28)、例題6.3）']]},
{id:'vw-reflection',s:'vw',c:6,k:'定理',t:'端での反射：固定端は逆さま、自由端はそのまま',sh:'反射',
 g:'固定端では g(x) = −f(−x)：反射波は上下が逆になる。自由端では g(x) = f(−x)：同じ向きのまま返ってくる。',
 sym:[['cf',R`f(x-vt)`,'入射波'],['cf',R`g(x+vt)`,'反射波']],
 body:R`**固定端**：端 $x=0$ ですべての時刻 $u(0,t)=0$（式(6.29)）。$x<0$ から右向きの波 $f(x-vt)$ がやってくる。$f$ だけでは条件を満たせないので、左向きの波を加えて $u=f(x-vt)+g(x+vt)$（$x<0$）とおく。

$$u(0,t)=f(-vt)+g(vt)=0\qquad(6.30)$$

すべての $t$ で成り立つには

$$g(x)=-f(-x)\qquad(6.31)$$

$$u(x,t)=f(x-vt)-f(-x-vt)\qquad(x<0)$$

反射波は入射波を左右反転し、さらに **上下を逆** にしたもの。端の向こう側（$x>0$）から逆さまの波がやってきて、ちょうど端で打ち消し合うと考えるとよい（図6.7）。

**例題6.4（自由端）**：端で傾きが0、$\left.\dfrac{\partial u}{\partial x}\right|_{x=0}=0$（[[vw-free-end]]）。

$$\left.\frac{\partial u}{\partial x}\right|_{x=0}=f'(-vt)+g'(vt)=0$$

$g'(x)=-f'(-x)$ を積分すると $g(x)=f(-x)+C$。波が来る前（$t\to-\infty$）は $u=0$ なので $C=0$。

$$g(x)=f(-x),\qquad u(x,t)=f(x-vt)+f(-x-vt)$$

反射波は **上下そのまま** で返ってくる。端では入射波と反射波が重なり、一時的に高さが2倍になる。

::fig vw-reflection

::cite 出典：振動・波動論 第8回 PDF p.31–32、第9回 PDF p.7–8（教科書 pp.124–128、式(6.29)–(6.37)、図6.7、例題6.4）。図は本サイトで作成。`,
 deps:['vw-dalembert'],src:[['資料','第8回 PDF p.31–32（教科書 pp.124–128、式(6.29)–(6.37)、例題6.4）']]},
{id:'vw-impedance',s:'vw',c:6,k:'補足',t:'補足：太さの違う弦のつなぎ目での反射と透過',sh:'つなぎ目での反射と透過',
 g:'線密度が違う弦をつなぐと、波の一部は反射し、一部は通り抜ける。固定端と自由端は、その両極端にあたる。',
 sym:[['ck',R`v_1,v_2`,'左右の弦での波の速さ'],['ce',R`r,\ \tau`,'反射波・透過波の振幅の比']],
 body:R`本サイトによる補足。[[vw-reflection]] の固定端と自由端の間をつなぐ一般の場合を考える。

**設定**：同じ張力 $T$ で張った2本の弦（線密度 $\sigma_1,\sigma_2$）を $x=0$ でつなぐ。速さは $v_i=\sqrt{T/\sigma_i}$。左から波 $f\left(t-\frac x{v_1}\right)$ が来たとき

$$u=\begin{cases}f\left(t-\dfrac x{v_1}\right)+\ce r\,f\left(t+\dfrac x{v_1}\right)&(x<0)\\[2mm]\ce\tau\,f\left(t-\dfrac x{v_2}\right)&(x>0)\end{cases}$$

**つなぎ目の条件**：変位がつながることと、傾きがつながること（傾きがとぶと、質量のない点に力が残ってしまう）。この2つから

$$\ce r=\frac{\ck{v_2}-\ck{v_1}}{v_2+v_1},\qquad \ce\tau=\frac{2v_2}{v_2+v_1}$$

**読み方**

- $v_1=v_2$（同じ弦）：$r=0$、$\tau=1$。反射しない。
- 右が重い（$v_2<v_1$）：$r<0$。反射波は上下が逆になる。$\sigma_2\to\infty$ で $r=-1$、つまり **固定端**。
- 右が軽い（$v_2>v_1$）：$r>0$。上下そのまま反射する。$\sigma_2\to0$ で $r=+1$、つまり **自由端**。
- 透過波は、どの場合も上下そのまま。

**エネルギーの確認**：進行波が運ぶエネルギーは、同じ張力なら $\frac{(\text{振幅})^2}{v}$ に比例する。$r^2+\frac{v_1}{v_2}\tau^2=1$ が成り立ち、入ってきた分は反射と透過に過不足なく分かれる。

光が水やガラスの表面で一部反射するのも、同じ考え方で説明できる。`,
 proof:[R`変位の連続（$x=0$）：$f(t)+rf(t)=\tau f(t)$。よって $1+r=\tau$。`,R`傾きの連続：$-\frac1{v_1}f'(t)+\frac r{v_1}f'(t)=-\frac{\tau }{v_2}f'(t)$ から $1-r=\frac{v_1}{v_2}\tau $。`,R`2式を足すと $2=\tau \left(1+\frac{v_1}{v_2}\right)$、$\tau =\frac{2v_2}{v_1+v_2}$。$r=\tau -1=\frac{v_2-v_1}{v_1+v_2}$。`,R`エネルギー：$r^2+\frac{v_1}{v_2}\tau ^2=\frac{(v_2-v_1)^2+4v_1v_2}{(v_1+v_2)^2}=1$。`],
 deps:['vw-reflection','vw-string-eq'],src:[['本サイト','つなぎ目での反射と透過の計算（資料にない補足）']]},
{id:'vw-standing',s:'vw',c:6,k:'定理',t:'定在波：逆向きの進行波の和',sh:'定在波',
 g:'同じ振幅で逆向きに進む2つの波を足すと 2A cos kx cos(ωt + φ)。各点がその場で単振動し、腹と節の位置は動かない。節に固定端を置けば弦のモードになる。',
 sym:[['ck',R`k`,'進行波の波数']],
 body:R`**左向きの波**：$A\cos(-kx-\omega t-\phi)=A\cos(kx+\omega t+\phi)=A\cos(k(x+v_\phi t)+\phi)$ は左向きに $v_\phi$ で進む。

**重ね合わせ**：

$$\begin{aligned}&A\cos(kx-\omega t-\phi)+A\cos(kx+\omega t+\phi)\\&=2A\cos kx\,\cos(\omega t+\phi)\quad(6.40)\end{aligned}$$

各点 $x$ は振幅 $2A|\cos kx|$ の単振動をしていて、波は進まない。これを **定在波** という。腹は常に腹、節は常に節。

**弦のモードとの関係**：節の位置に固定端を置くと、第4章の弦の固有振動と同じになる。$x=0$ と $x=L$ を節にするには、$\cos$ を $\sin$ に替えた（位相をずらした）定在波 $\sin kx\cos\omega t$ で $kL=m\pi$。つまり、モードの波数 $p_m$ は、両端の間を往復して重なる進行波の波数 $k$ にあたる。

**反射との関係**：固定端に入射した波と、反射してきた逆さまの波（[[vw-reflection]]）が重なると定在波ができる。

**教科書のコラム（ソリトン）**：浅い水路の波などでは非線形の効果と分散が釣り合い、形を変えずに進む孤立波（KdV 方程式のソリトン）がある。この講義の線形な扱いの外（[[vw-superpos]]）。スライドのスキャン画像は転載しない。

::cite 出典：振動・波動論 第8回 PDF p.33–34、第9回 PDF p.9–10（教科書 pp.128–130、式(6.40)）。`,
 deps:['vw-traveling','vw-reflection'],src:[['資料','第8回 PDF p.33–34、第9回 PDF p.9–10（教科書 pp.128–130、式(6.40)）']]},
{id:'vw-ex6-1',s:'vw',c:6,k:'演習',t:'演習 第6章[1]：右向き・左向きの進行波の式',sh:'演習6[1] 進行波',
 g:'k = 2π/λ。右向き A cos(2π(x − v_φt)/λ)、左向き A cos(2π(x + v_φt)/λ)。',
 sym:[],
 body:R`**問題**（第7回 p.34、教科書 p.131）：波長 $\lambda$、位相速度 $v_\phi$、振幅 $A$、$\phi=0$ の右向きの進行波の式を書け。左向きの進行波の式も書け。

**解答の扱い**：授業の解答例（第8回 p.10）に沿った。`,
 proof:[R`$k=2\pi/\lambda$、$\omega=kv_\phi$。`,R`右向き：$u=A\cos(kx-\omega t)=A\cos\dfrac{2\pi}{\lambda}(x-v_\phi t)$。`,R`左向き：$u=A\cos(kx+\omega t)=A\cos\dfrac{2\pi}{\lambda}(x+v_\phi t)$。`,R`検算：右向きの式で $t$ が $\Delta t$ 増えたとき、同じ位相の点は $x$ が $v_\phi\Delta t$ 増えたところにある。`],
 deps:['vw-traveling'],src:[['資料','第7回 PDF p.34（教科書 p.131、演習[1]）'],['解答','第8回 PDF p.10（授業の解答例）']]},
{id:'vw-ex6-4',s:'vw',c:6,k:'演習',t:'演習 第6章[4]：気体の音速',sh:'演習6[4] 音速',
 g:'pV^γ = 一定から断熱圧縮率 κ = 1/(γp)。音速 v = 1/√(κρ₀) = √(γp/ρ₀)。',
 sym:[['ck',R`\kappa`,'断熱圧縮率'],['ck',R`\gamma`,'比熱比（減衰の γ とは別）']],
 body:R`**問題**（第8回 p.35、教科書 pp.131–132）：気体の音波では $u(x,t)$ は密度の平均 $\rho_0$ からのずれ。音速は $v=1/\sqrt{\kappa\rho_0}$、$\kappa=-\frac1V\left(\frac{dV}{dp}\right)_{\text{断熱}}$。断熱変化が $pV^\gamma=$ 一定に従うとき、$v$ を $\rho_0,\gamma,p$ で表せ。（$\gamma$ は定圧比熱と定積比熱の比で、第5章の抵抗の $\gamma$ とは別の量。）

**解答の扱い**：授業の解答例（第10回 p.10）に沿って途中式を補った。`,
 proof:[R`$pV^\gamma=$ 一定 → $V=Cp^{-1/\gamma}$（$C>0$）。`,R`$\dfrac{dV}{dp}=-\dfrac1\gamma Cp^{-1/\gamma-1}=-\dfrac{V}{\gamma p}$。よって $\kappa=-\dfrac1V\dfrac{dV}{dp}=\dfrac1{\gamma p}$。`,R`$v=\dfrac1{\sqrt{\kappa\rho_0}}=\sqrt{\dfrac{\gamma p}{\rho_0}}$。`,R`検算（空気）：$\gamma=1.4$、$p=1.0\times10^5$ Pa、$\rho_0=1.2$ kg/m³ で $v\approx340$ m/s。`,R`よくあるミス：等温変化 $pV=$ 一定を使うと $\sqrt{p/\rho_0}\approx290$ m/s になり、実測より小さい（ニュートンの誤り）。`],
 deps:['vw-traveling'],src:[['資料','第8回 PDF p.35、第9回 PDF p.21（教科書 pp.131–132、演習[4]）'],['解答','第10回 PDF p.10（授業の解答例）']]},
{id:'vw-ex6-10',s:'vw',c:6,k:'演習',t:'演習 第6章[10]：cos kx から静止して始まる波は定在波',sh:'演習6[10] 定在波',
 g:'(6.28) に u₀ = cos kx を入れると ½cos k(x − vt) + ½cos k(x + vt) = cos kx cos vkt。',
 sym:[],
 body:R`**問題**（第8回 p.35、教科書 pp.131–132）：分散のない波で、初期条件が $u_0(x)=\cos kx$、$v_0(x)=0$ のとき、$t>0$ での波は定在波になることを示せ。

**解答の扱い**：授業の解答例（第10回 p.11）に沿った。`,
 proof:[R`$v_0=0$ なので [[vw-dalembert]] の (6.28) が使える：$u=\frac12u_0(x-vt)+\frac12u_0(x+vt)$。`,R`$u=\frac12\cos(kx-vkt)+\frac12\cos(kx+vkt)=\cos kx\cos vkt$（和積の公式）。`,R`$x$ の関数と $t$ の関数の積なので、各点がその場で単振動する定在波（[[vw-standing]]）。`,R`検算：$t=0$ で $\cos kx$、$\partial_tu=-vk\cos kx\sin vkt$ は $t=0$ で0。`],
 deps:['vw-dalembert','vw-standing'],src:[['資料','第8回 PDF p.35、第9回 PDF p.21（教科書 pp.131–132、演習[10]）'],['解答','第10回 PDF p.11（授業の解答例）']]},
{id:'vw-q6',s:'vw',c:6,k:'演習',t:'確認問題 第6章：進行波と群速度',sh:'確認問題 第6章',
 g:'波の式の読み取り、水の波と物質波の群速度、つなぎ目での反射。',
 sym:[],
 body:R`本サイトで作った確認問題（資料にはない）。

**(1)** $u=0.020\cos(5.0x-20t)$（SI 単位）の振幅、波長、周期、位相速度を求めよ。弦の1点の速さの最大値はいくらか。

**(2)** 深い水の波は $\omega=\sqrt{gk}$ に従う。位相速度と群速度の関係を求め、波長 100 m の波について値を計算せよ。

**(3)** 自由な粒子の物質波は $\hbar\omega=\frac{\hbar^2k^2}{2m}$ に従う。群速度と位相速度を求めよ。粒子の速さに等しいのはどちらか。

**(4)** 線密度が4倍の弦につないだとき、反射波と透過波の振幅は入射波の何倍か。エネルギーは何割が透過するか。`,
 proof:[R`(1) 振幅 0.020 m、$\lambda=2\pi/5.0=1.26$ m、周期 $2\pi/20=0.314$ s、$v_\phi=20/5.0=4.0$ m/s（$+x$ 向き）。弦の点の速さは最大 $A\omega=0.40$ m/s で、波の進む速さとは別物。`,R`(2) $v_\phi=\sqrt{g/k}$、$v_g=\frac{d\omega}{dk}=\frac12\sqrt{g/k}=\frac12v_\phi$。$k=2\pi/100=0.0628\ \mathrm{m^{-1}}$ で $v_\phi=12.5$ m/s、$v_g=6.2$ m/s。`,R`波の群れを見ていると、1つ1つの山は群れの後ろから現れ、前へ抜けて消えていく。`,R`(3) $v_g=\frac{\hbar k}m=\frac pm$ で粒子の速さに等しい。$v_\phi=\frac{\hbar k}{2m}$ はその半分。`,R`(4) $v_2=v_1/2$ なので $r=-\frac13$、$\tau=\frac23$。反射するエネルギーは $r^2=\frac19$、透過は $\frac89\approx89\%$。`],
 deps:['vw-traveling','vw-group','vw-impedance'],src:[['本サイト','自作の確認問題と解答']]}
);
