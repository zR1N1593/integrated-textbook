/* 量子論　第3章 3.1 量子状態（7 項目） */
NODES.push(
{id:'def-hilbert',s:'qm',c:3,k:'定義',t:'ヒルベルト空間',
 g:'内積があり、収束列について閉じている（完備な）ベクトル空間。量子状態の住む場所。',
 sym:[['cv',R`u,v,w`,'ベクトル'],['ck',R`a,b`,'複素数の係数'],['ce',R`\mathcal H`,'定義されるヒルベルト空間']],
 body:R`ベクトル空間 $V$ 上の**内積** $\langle\cdot,\cdot\rangle:V\times V\to\mathbb C$ とは次を満たす写像である。

$$\langle \cv{u},\cv{v}\rangle=\langle \cv{v},\cv{u}\rangle^*,\quad \langle \cv{v},\ck{a}\cv{u}+\ck{b}\cv{w}\rangle=\ck{a}\langle \cv{v},\cv{u}\rangle+\ck{b}\langle \cv{v},\cv{w}\rangle,\quad \langle \cv{v},\cv{v}\rangle\ge0$$

内積からノルム $\|\cv{u}\|=\sqrt{\langle\cv{u},\cv{u}\rangle}$ が定まり、$\mathbb C^n$ では $\|\cv{u}\|=\sqrt{\sum_i|u_i|^2}$（$\ell^2$ ノルム）。

**ヒルベルト空間** $\ce{\mathcal H}$ とは完備な内積空間のこと。有限次元なら $\mathcal H_d\cong\mathbb C^d$（**離散変数系**、例：スピン）。位置のような連続量を扱うと無限次元になる（**連続変数系**、[[def-position]]）。

内積の正値性を確かめ忘れるとコーシー–シュワルツの不等式が使えなくなる（ノートの脚注に実際の論文の誤りの例）。この不等式は [[thm-4]] の証明の要。

**ノルムの性質**：ノルムは次の3つを満たす。

- $\|\cv u\|\ge0$ で、$\|\cv u\|=0$ となるのは $\cv u=0$ のときだけ
- $\|\ck a\cv u\|=|\ck a|\,\|\cv u\|$
- $\|\cv u+\cv v\|\le\|\cv u\|+\|\cv v\|$（三角不等式）

**完備とは**：互いの間隔がいくらでも小さくなっていく列（コーシー列）の行き先が、必ず同じ空間の中にあること。$\mathbb C^n$ は完備。有理数全体 $\mathbb Q$ は完備でない。例えば $1,\ 1.4,\ 1.41,\ 1.414,\dots$ は間隔が縮んでいくが、行き先の $\sqrt2$ は有理数ではない。有限次元の内積空間は必ず完備なので、完備かどうかが実際に問題になるのは無限次元のときである。`,
 src:[['資料','3.1.1 講義ノート p.16–18']]},
{id:'thm-cs',s:'qm',c:3,k:'定理',t:'コーシー–シュワルツの不等式',sh:'コーシー–シュワルツ',
 g:'内積の大きさは、ノルムの積を超えない。等号は2つのベクトルが平行なときだけ。',
 sym:[['cv',R`u,v`,'ベクトル'],['ck',R`t`,'複素数の係数']],
 body:R`$$|\langle\cv u,\cv v\rangle|\ \le\ \|\cv u\|\,\|\cv v\|$$

実ベクトルなら $\cv u\cdot\cv v=\|\cv u\|\|\cv v\|\cos\theta$ と $|\cos\theta|\le1$ から明らか。証明に使うのは「どんなベクトルも自分自身との内積は0以上」（正値性、[[def-hilbert]]）だけなので、複素数でも無限次元でも成り立つ。

量子論では2か所で効く。1つは不確定性関係（[[thm-4]]）の証明。もう1つは、規格化された2状態で $|\ip{\phi}{\psi}|^2\le1$ となり、確率として読めること（[[ax-2]]）。

証明は本サイトによる補足。`,
 proof:[R`$v=0$ なら両辺とも0。$v\ne0$ とし、$u$ から $v$ 方向の成分を引いたベクトル $w=u-tv$、$t=\dfrac{\langle v,u\rangle}{\|v\|^2}$ を考える。`,R`$\langle v,w\rangle=\langle v,u\rangle-t\|v\|^2=0$ なので、$w$ は $v$ と直交する。`,R`$u=tv+w$ と直交性から $\|u\|^2=|t|^2\|v\|^2+\|w\|^2\ge|t|^2\|v\|^2=\dfrac{|\langle v,u\rangle|^2}{\|v\|^2}$。`,R`両辺に $\|v\|^2$ を掛けて平方根をとればよい。等号は $w=0$、つまり $u=tv$ のとき。`],
 deps:['def-hilbert'],src:[['資料','3.1.1 講義ノート p.16–18（不等式。証明は本サイトで追加）']]},
{id:'def-braket',s:'qm',c:3,k:'定義',t:'ブラ・ケット記法',
 g:'ケット |ψ⟩ は列ベクトル、ブラ ⟨ψ| は複素共役をとった行ベクトル。⟨ψ|φ⟩ が内積。',
 sym:[['cv',R`\kt{\psi},\kt{\phi}`,'ケット（状態ベクトル）'],['ce',R`\br{\psi}`,'ブラ'],['ck',R`a,b`,'係数']],
 body:R`ベクトルをケット $\cv{\kt{\psi}}$ と書き、内積を与える線形写像 $\ce{\br{\psi}}:\mathcal H\to\mathbb C$ をブラと呼ぶ。$\mathcal H=\mathbb C^n$ では

$$\ip{\psi}{\phi}=(\psi_1^*,\dots,\psi_n^*)\begin{pmatrix}\phi_1\\ \vdots\\ \phi_n\end{pmatrix}=\sum_i\psi_i^*\phi_i,\qquad \ip{\phi}{\psi}=\ip{\psi}{\phi}^*$$

ケット $\cv{\kt{\phi}}=\ck{a}\kt{\phi_1}+\ck{b}\kt{\phi_2}$ に対応するブラは係数が**複素共役**になる：

$$\ce{\br{\phi}}=\ck{a}^*\br{\phi_1}+\ck{b}^*\br{\phi_2}$$

ブラとケットの対応はリースの表現定理で保証される。土台は [[def-hilbert]]。`,
 deps:['def-hilbert'],src:[['資料','3.1.2 講義ノート p.19']]},
{id:'ax-1',s:'qm',c:3,k:'公理',t:'公理1　量子状態',sh:'公理1 状態',
 g:'量子状態は規格化されたベクトル。ただし全体に掛かる位相 e^{iθ} は区別できないので、同じ状態とみなす。',
 sym:[['cv',R`\kt{\psi}`,'状態ベクトル'],['ck',R`\theta`,'大域位相の角度'],['ce',R`R_{\kt{\psi}}`,'射線＝量子状態']],
 body:R`量子状態は**射線**

$$\ce{R_{\kt{\psi}}}=\left\{e^{i\ck{\theta}}\cv{\kt{\psi}}\ \middle|\ \ck{\theta}\in[0,2\pi)\right\}$$

で表される。これを定める $\cv{\kt{\psi}}$ は複素ヒルベルト空間の規格化ベクトル $\ip{\psi}{\psi}=1$ である。

$\cv{\kt{\psi}}$ と $e^{i\ck{\theta}}\cv{\kt{\psi}}$ からの予測は完全に一致し、**大域位相**はどんな実験でも検出できない。だから $-\kt{\psi}$ と書いても同じ状態である。逆に大域位相を除いても等しくない2つのベクトルは、実験で区別できる別の状態。

記法は [[def-braket]]。`,
 deps:['def-braket'],src:[['資料','3.1.2 講義ノート p.19–20']]},
{id:'def-onb',s:'qm',c:3,k:'定義',t:'正規直交基底と重ね合わせ',sh:'基底と重ね合わせ',
 g:'どの状態も基底の重ね合わせ Σ c_i|e_i⟩ で書ける。正規直交基底なら係数の絶対値2乗の和が1。',
 sym:[['cv',R`\kt{\psi},\kt{e_i}`,'状態・基底'],['ck',R`c_i,a,b`,'係数']],
 body:R`任意の状態は基底 $\{\kt{e_i}\}$ の**量子重ね合わせ**で書ける。

$$\cv{\kt{\psi}}=\sum_i\ck{c_i}\cv{\kt{e_i}},\qquad \ip{e_i}{e_j}=\delta_{ij}\ \Rightarrow\ \sum_i|\ck{c_i}|^2=1$$

正規直交基底を固定すれば $\cv{\kt{\psi}}\cong(\ck{c_1},\ck{c_2},\dots)^\top$ と列ベクトルで表せるが、**どの基底か**を常に添えなければならない。

量子ビット $\cv{\kt{\psi}}=\ck{a}\kt{0}+\ck{b}\kt{1}$（$|\ck{a}|^2+|\ck{b}|^2=1$）には別の正規直交基底

$$\kt{\pm}=\tfrac{1}{\sqrt2}\left(\kt{0}\pm\kt{1}\right),\qquad \cv{\kt{\psi}}=\tfrac{\ck{a}+\ck{b}}{\sqrt2}\kt{+}+\tfrac{\ck{a}-\ck{b}}{\sqrt2}\kt{-}$$

もある。この**基底変換**が量子特有の現象の源になる（[[ex-sg-revisit]]）。`,
 proof:[R`$\kt\pm=\frac1{\sqrt2}(\kt0\pm\kt1)$ を足し引きして、逆に $\kt0=\frac1{\sqrt2}(\kt++\kt-)$、$\kt1=\frac1{\sqrt2}(\kt+-\kt-)$。`,R`$a\kt0+b\kt1$ に代入すると $\frac{a}{\sqrt2}(\kt++\kt-)+\frac{b}{\sqrt2}(\kt+-\kt-)$。`,R`$\kt+$ と $\kt-$ でまとめて $\frac{a+b}{\sqrt2}\kt++\frac{a-b}{\sqrt2}\kt-$。`,R`検算：$\left|\frac{a+b}{\sqrt2}\right|^2+\left|\frac{a-b}{\sqrt2}\right|^2=|a|^2+|b|^2=1$。基底を変えても規格化は保たれる。`],
 deps:['ax-1'],src:[['資料','3.1.3 講義ノート p.20–22']]},
{id:'thm-completeness',s:'qm',c:3,k:'定理',t:'完全性関係',
 g:'Σ|e_i⟩⟨e_i| は恒等演算子。どこにでも挟めて、成分 ⟨e_i|ψ⟩ を取り出す万能の道具。',
 sym:[['cf',R`\mathbb 1,\ \kt{a}\br{b}`,'演算子'],['cv',R`\kt{\psi}`,'状態'],['ck',R`\ip{e_i}{\psi}`,'成分（複素数）']],
 body:R`正規直交基底 $\{\kt{e_i}\}$ について

$$\sum_i\kt{e_i}\br{e_i}=\cf{\mathbb 1},\qquad \cv{\kt{\psi}}=\cf{\mathbb 1}\cv{\kt{\psi}}=\sum_i\kt{e_i}\,\ck{\ip{e_i}{\psi}}$$

ケット・ブラの順に並べた $\cf{\kt{a}\br{b}}$ は $\mathcal H\to\mathcal H$ の線形演算子で、$\cf{\kt{a}\br{b}}\cv{\kt{\psi}}=\ip{b}{\psi}\kt{a}$。$\mathbb C^d$ では行列 $(a_ib_j^*)_{ij}$ になる。

係数 $\ck{\ip{e_i}{\psi}}$ は [[def-onb]] の $c_i$ そのもの。随伴 [[def-adjoint]] の計算などで何度も使う。`,
 proof:[R`任意の $\kt\psi=\sum_jc_j\kt{e_j}$ をとり、左から $\br{e_i}$ を掛けると $\ip{e_i}{\psi}=\sum_jc_j\delta_{ij}=c_i$。`,R`$\left(\sum_i\kt{e_i}\br{e_i}\right)\kt\psi=\sum_i\kt{e_i}\ip{e_i}{\psi}=\sum_ic_i\kt{e_i}=\kt\psi$。`,R`どんな $\kt\psi$ に作用させても変わらないので、この演算子は恒等演算子 $\mathbb 1$。`],
 deps:['def-onb'],src:[['資料','3.1.3 講義ノート p.22–23']]},
{id:'qm-q3',s:'qm',c:3,k:'演習',t:'確認問題 3.1：状態・内積・基底',sh:'確認問題 3.1',
 g:'規格化、内積、基底の取り替え、大域位相と相対位相の違いを、量子ビットの具体的な数で確かめる。',
 sym:[],
 body:R`本サイトで作った確認問題（資料にはない）。

**(1)** $\kt\psi=N(3\kt0+4i\kt1)$ を規格化せよ（$N>0$）。

**(2)** (1) の $\kt\psi$ と $\kt\phi=\frac1{\sqrt2}(\kt0+i\kt1)$ について、$\ip{\phi}{\psi}$ と $\ip{\psi}{\phi}$ を求めよ。

**(3)** (1) の $\kt\psi$ を基底 $\kt\pm$ で展開し、係数の絶対値の2乗の和が1になることを確かめよ。

**(4)** 次のうち、$\kt+$ と同じ量子状態を表すものはどれか。(a) $-\kt+$　(b) $\frac{1}{\sqrt2}(\kt0-\kt1)$　(c) $\frac{1}{\sqrt2}(i\kt0+i\kt1)$　(d) $\frac{1}{\sqrt2}(\kt0+i\kt1)$`,
 proof:[R`(1) $\ip\psi\psi=N^2(9+16)=25N^2=1$ から $N=\frac15$。$\kt\psi=\frac35\kt0+\frac{4i}5\kt1$。$|4i|^2=16$ で、$(4i)^2=-16$ ではない。`,R`(2) ブラは係数が複素共役になるので $\br\phi=\frac1{\sqrt2}(\br0-i\br1)$。$\ip\phi\psi=\frac1{\sqrt2}\left(\frac35-i\cdot\frac{4i}5\right)=\frac1{\sqrt2}\cdot\frac75=\frac{7}{5\sqrt2}$。$\ip\psi\phi$ はその複素共役で、実数なので同じ値。`,R`(3) [[def-onb]] の式から、係数は $\frac{1}{\sqrt2}\left(\frac35\pm\frac{4i}5\right)$。絶対値の2乗はどちらも $\frac12\left(\frac9{25}+\frac{16}{25}\right)=\frac12$、和は1。`,R`(4) (a) と (c)。全体に $-1$ や $i$ を掛けただけ（大域位相、[[ax-1]]）。(b) は $\kt-$、(d) は $\kt{+y}$ で、$\kt0$ と $\kt1$ の間の **相対位相** が違うので別の状態。`],
 deps:['ax-1','def-onb'],src:[['本サイト','自作の確認問題と解答']]}
);
