/* 量子論　第3章 3.1 量子状態（5 項目） */
NODES.push(
{id:'def-hilbert',s:'qm',c:3,k:'定義',t:'ヒルベルト空間',
 g:'内積があり、収束列について閉じている（完備な）ベクトル空間。量子状態の住む場所。',
 sym:[['cv',R`u,v,w`,'ベクトル'],['ck',R`a,b`,'複素数の係数'],['ce',R`\mathcal H`,'定義されるヒルベルト空間']],
 body:R`ベクトル空間 $V$ 上の**内積** $\langle\cdot,\cdot\rangle:V\times V\to\mathbb C$ とは次を満たす写像である。

$$\langle \cv{u},\cv{v}\rangle=\langle \cv{v},\cv{u}\rangle^*,\quad \langle \cv{v},\ck{a}\cv{u}+\ck{b}\cv{w}\rangle=\ck{a}\langle \cv{v},\cv{u}\rangle+\ck{b}\langle \cv{v},\cv{w}\rangle,\quad \langle \cv{v},\cv{v}\rangle\ge0$$

内積からノルム $\|\cv{u}\|=\sqrt{\langle\cv{u},\cv{u}\rangle}$ が定まり、$\mathbb C^n$ では $\|\cv{u}\|=\sqrt{\sum_i|u_i|^2}$（$\ell^2$ ノルム）。

**ヒルベルト空間** $\ce{\mathcal H}$ とは完備な内積空間のこと。有限次元なら $\mathcal H_d\cong\mathbb C^d$（**離散変数系**、例：スピン）。位置のような連続量を扱うと無限次元になる（**連続変数系**、[[def-position]]）。

内積の正値性を確かめ忘れるとコーシー–シュワルツの不等式が使えなくなる（ノートの脚注に実際の論文の誤りの例）。この不等式は [[thm-4]] の証明の要。`,
 src:[['資料','3.1.1 講義ノート p.16–18']]},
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
 deps:['ax-1'],src:[['資料','3.1.3 講義ノート p.20–22']]},
{id:'thm-completeness',s:'qm',c:3,k:'定理',t:'完全性関係',
 g:'Σ|e_i⟩⟨e_i| は恒等演算子。どこにでも挟めて、成分 ⟨e_i|ψ⟩ を取り出す万能の道具。',
 sym:[['cf',R`\mathbb 1,\ \kt{a}\br{b}`,'演算子'],['cv',R`\kt{\psi}`,'状態'],['ck',R`\ip{e_i}{\psi}`,'成分（複素数）']],
 body:R`正規直交基底 $\{\kt{e_i}\}$ について

$$\sum_i\kt{e_i}\br{e_i}=\cf{\mathbb 1},\qquad \cv{\kt{\psi}}=\cf{\mathbb 1}\cv{\kt{\psi}}=\sum_i\kt{e_i}\,\ck{\ip{e_i}{\psi}}$$

ケット・ブラの順に並べた $\cf{\kt{a}\br{b}}$ は $\mathcal H\to\mathcal H$ の線形演算子で、$\cf{\kt{a}\br{b}}\cv{\kt{\psi}}=\ip{b}{\psi}\kt{a}$。$\mathbb C^d$ では行列 $(a_ib_j^*)_{ij}$ になる。

係数 $\ck{\ip{e_i}{\psi}}$ は [[def-onb]] の $c_i$ そのもの。随伴 [[def-adjoint]] の計算などで何度も使う。`,
 deps:['def-onb'],src:[['資料','3.1.3 講義ノート p.22–23']]}
);
