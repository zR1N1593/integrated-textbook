/* 量子論　第4章 3.2 測定と観測量（14 項目） */
NODES.push(
{id:'def-adjoint',s:'qm',c:4,k:'定義',t:'随伴演算子とエルミート演算子',sh:'随伴・エルミート',
 g:'A† は「⟨φ|A|ψ⟩ の複素共役をとる」ための演算子。行列なら転置して複素共役。A = A† ならエルミート。',
 sym:[['cf',R`A,B,A^\dagger`,'演算子'],['cv',R`\kt{\psi},\kt{\phi}`,'状態']],
 body:R`$\cf{A}$ の**随伴** $\cf{A^\dagger}$ を、任意の $\kt{\psi},\kt{\phi}$ で次を満たす演算子と定める。

$$\br{\cv{\phi}}\cf{A}\kt{\cv{\psi}}^*=\br{\cv{\psi}}\cf{A^\dagger}\kt{\cv{\phi}}$$

[[thm-completeness]] を挟むと $\cf{A^\dagger}=\sum_{j,k}\br{e_j}A\kt{e_k}^*\kt{e_k}\br{e_j}$、行列なら $\cf{A^\dagger}=(\cf{A}^{T})^*$。これは**基底によらない**（転置は基底に依存するのと対照的）。

$\cf{A}=\cf{A^\dagger}$ のとき**エルミート**（自己随伴）という。一般に

$$(\cf{A^\dagger})^\dagger=\cf{A},\qquad (\cf{A}\cf{B})^\dagger=\cf{B^\dagger}\cf{A^\dagger}$$

なので、$A,B$ がエルミートでも $AB$ はエルミートとは限らない（$ABA$ はエルミート）。`,
 deps:['def-braket','thm-completeness'],src:[['資料','3.2.1 講義ノート p.23–25']]},
{id:'thm-1',s:'qm',c:4,k:'定理',t:'定理1　エルミート演算子の固有値',sh:'定理1 固有値は実数',
 g:'エルミート演算子の固有値は必ず実数で、異なる固有値の固有ベクトルは直交する。だから測定値を表せる。',
 sym:[['cf',R`A`,'エルミート演算子'],['ce',R`a,\kt{a}`,'固有値・固有状態']],
 body:R`$\cf{A}\kt{\ce{a}}=\ce{a}\kt{\ce{a}}$ を満たす $\ce{a}$ を固有値、$\kt{\ce{a}}$ を固有状態という（有限次元では $\det(\cf{A}-\lambda\mathbb 1)=0$ の解）。

**定理1**　$\cf{A}$ がエルミートなら、すべての固有値は実数。さらに異なる固有値をもつ固有ベクトルは直交する。

固有値が縮退している場合、その固有ベクトルの線形結合も固有ベクトルで、**固有空間**をなす。固有空間の中ではグラム–シュミット法で直交する組がとれる。`,
 proof:[R`$\br{a}A\kt{a}=a\ip{a}{a}=a$。`,R`複素共役をとると $a^*=\br{a}A^\dagger\kt{a}=\br{a}A\kt{a}=a$、よって $a$ は実数。`,R`$a'\ne a$ の固有状態 $\kt{a'}$ について $\br{a'}A\kt{a}=a\ip{a'}{a}$、一方 $=\br{a}A\kt{a'}^*=a'\ip{a'}{a}$。`,R`$(a-a')\ip{a}{a'}=0$ と $a\ne a'$ から直交。`],
 deps:['def-adjoint'],src:[['資料','3.2.1.1 講義ノート p.26–27']]},
{id:'thm-spectral',s:'qm',c:4,k:'定理',t:'定理2　スペクトル定理',sh:'定理2 スペクトル定理',
 g:'エルミート演算子は、自分の固有ベクトルからなる正規直交基底で必ず対角形 Σ a_i|e_i⟩⟨e_i| に書ける。',
 sym:[['cf',R`A,U`,'演算子・ユニタリ行列'],['ck',R`a_i`,'固有値'],['cv',R`\kt{e_i}`,'固有ベクトル']],
 body:R`**定理2**　すべてのエルミート演算子はスペクトル分解をもつ。すなわち正規直交基底 $\{\kt{e_i}\}$ があって

$$\cf{A}=\sum_i\ck{a_i}\,\cv{\kt{e_i}}\cv{\br{e_i}}$$

$\mathbb C^d$ ではユニタリ行列 $\cf{U}$ による対角化 $\cf{U}\cf{A}\cf{U^\dagger}=\mathrm{diag}(\ck{a_1},\ck{a_2},\dots)$ に当たる。

無限次元（非コンパクト演算子）では正規直交基底の存在が保証されず、射影値測度を使った定式化が必要（[[def-position]]）。`,
 proof:[R`有限次元で、代数学の基本定理から固有値 $a_1$ と固有ベクトル $\kt{e_1}$ をとる。`,R`直交補空間の任意の $\kt{u}$ について $\br{e_1}A\kt{u}=a_1^*\ip{u}{e_1}^*=0$。補空間は $A$ で不変。`,R`$A=a_1\kt{e_1}\br{e_1}\oplus A_{\bar1}$ と書け、$A_{\bar1}$ もエルミート。`,'次元についての帰納法で全体が対角化される。'],
 deps:['thm-1','def-onb'],src:[['資料','3.2.1.2 講義ノート p.27–28']]},
{id:'def-proj',s:'qm',c:4,k:'定義',t:'射影演算子',
 g:'2回かけても同じ（Π²=Π）エルミート演算子。ある部分空間の成分だけを取り出す。',
 sym:[['ce',R`\Pi,\Pi_i`,'射影演算子'],['cv',R`\kt{e_i}`,'基底']],
 body:R`エルミート演算子 $\ce{\Pi}$ が $\ce{\Pi}^2=\ce{\Pi}$ を満たすとき**射影演算子**という。[[thm-spectral]] と冪等性から、ある添字集合 $I$ で

$$\ce{\Pi}=\sum_{i\in I}\cv{\kt{e_i}}\cv{\br{e_i}}$$

の形になり、部分空間 $\mathrm{span}\{\kt{e_i}\}_{i\in I}$ への射影を表す（$|I|=1$ なら階数1）。

測定で使うのは次を満たす**射影演算子の組** $\{\ce{\Pi_i}\}$：

$$\ce{\Pi_i}\ce{\Pi_j}=\delta_{ij}\ce{\Pi_i}\ \ (\text{直交性}),\qquad \sum_i\ce{\Pi_i}=\mathbb 1\ \ (\text{完全性})$$

例：$\{\kt{0}\br{0},\kt{1}\br{1}\}$ も $\{\kt{+}\br{+},\kt{-}\br{-}\}$ も正当な組。選び方は無限にある。`,
 deps:['thm-spectral'],src:[['資料','3.2.2 講義ノート p.28–29']]},
{id:'ax-2',s:'qm',c:4,k:'公理',t:'公理2　理想測定（ボルン則）',sh:'公理2 ボルン則',
 g:'測定は射影演算子の組で表され、結果 i が出る確率は ⟨ψ|Π_i|ψ⟩。',
 sym:[['cf',R`\Pi_i`,'射影演算子'],['cv',R`\kt{\psi}`,'状態'],['ce',R`p_i`,'結果 i の確率']],
 body:R`**公理2**　理想測定は射影演算子の組 $\{\cf{\Pi_i}\}$ で表され、ラベル $i$ が測定結果に対応する。状態 $\cv{\kt{\psi}}$ で結果 $i$ を得る確率は

$$\ce{p_i}=\left\|\cf{\Pi_i}\cv{\kt{\psi}}\right\|^2=\br{\cv\psi}\cf{\Pi_i}\kt{\cv\psi}$$

これを**ボルン則**、この測定を**射影測定**という。完全性 [[def-proj]] と規格化 [[ax-1]] から確率の和は1：

$$\sum_i\ce{p_i}=\br{\psi}\textstyle\sum_i\Pi_i\kt{\psi}=\ip{\psi}{\psi}=1$$

より一般の測定も、少なくとも理論上は理想測定で実現できる。`,
 deps:['def-proj','ax-1'],src:[['資料','3.2.3 講義ノート p.29–30（図3.1）']]},
{id:'ax-3',s:'qm',c:4,k:'公理',t:'公理3　測定後状態',sh:'公理3 測定後状態',
 g:'結果 i が出たら、状態は Π_i|ψ⟩ を規格化したものに変わる。だから同じ測定を繰り返すと同じ結果になる。',
 sym:[['cf',R`\Pi_i`,'射影演算子'],['cv',R`\kt{\psi}`,'測定前の状態'],['ce',R`\kt{\tilde\psi_i}`,'測定後状態']],
 body:R`**公理3**　状態 $\cv{\kt{\psi}}$ を $\{\cf{\Pi_i}\}$ で測定し結果 $i$ を得たとき、測定後状態は

$$\ce{\kt{\tilde\psi_i}}=\frac{\cf{\Pi_i}\cv{\kt{\psi}}}{\left\|\cf{\Pi_i}\cv{\kt{\psi}}\right\|}=\frac{\cf{\Pi_i}\cv{\kt{\psi}}}{\sqrt{\br{\psi}\cf{\Pi_i}\kt{\psi}}}$$

測定によって量子状態は変化する（[[ex-double]] で縞が消える理由）。一方、直交性から続けて同じ測定をすると

$$\|\Pi_j\kt{\tilde\psi_i}\|^2=\delta_{ij}$$

となり、必ず同じ結果が出る。`,
 deps:['ax-2'],src:[['資料','3.2.3 講義ノート p.30–31']]},
{id:'ex-sg-revisit',s:'qm',c:4,k:'例',t:'シュテルン–ゲルラッハの実験再訪',sh:'SG実験の再解析',
 g:'Sz は {|0⟩⟨0|,|1⟩⟨1|}、Sx は {|+⟩⟨+|,|−⟩⟨−|} での測定。|0⟩ を Sx で測ると確率1/2ずつ。',
 sym:[['cf',R`\Pi_0,\Pi_1,\Pi'_0,\Pi'_1`,'Sz・Sx の射影演算子'],['cv',R`\kt{0},\kt{+}`,'状態']],
 body:R`$S_z$ の測定を $\cf{\Pi_0}=\kt{0}\br{0},\ \cf{\Pi_1}=\kt{1}\br{1}$（結果 $\pm\hbar/2$）とする。$\cv{\kt{0}}$ を再び $S_z$ で測ると $p_0=1$、測定後状態も $\kt{0}$ のまま。

$S_x$ の測定は基底 $\kt{\pm}$ を使って

$$\cf{\Pi'_0}=\kt{+}\br{+}=\tfrac12\begin{pmatrix}1&1\\1&1\end{pmatrix},\qquad \cf{\Pi'_1}=\kt{-}\br{-}=\tfrac12\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$$

$\br{0}\cf{\Pi'_0}\kt{0}=\br{0}\cf{\Pi'_1}\kt{0}=\tfrac12$ で、結果は半々。結果0なら状態は $\cv{\kt{+}}$ に変わり、最後に $S_z$ を測るとまた確率 $1/2$ ずつになる。これで [[ex-sg-seq]] がすべて再現される。`,
 deps:['ax-3','ex-sg-seq','def-onb'],src:[['資料','3.2.4 講義ノート p.31–32']]},
{id:'ex-coarse',s:'qm',c:4,k:'例',t:'高次元系の測定と粗視化',sh:'粗視化測定',
 g:'3準位系でも、結果を3つに分ける測定と「0か、それ以外か」だけを見る粗い測定がある。違いは射影の階数。',
 sym:[['cf',R`\Pi_i,\Pi'_i`,'射影演算子']],
 body:R`量子トリット（$d=3$）では

$$\{\cf{\Pi_0},\cf{\Pi_1},\cf{\Pi_2}\}=\{\kt{0}\br{0},\kt{1}\br{1},\kt{2}\br{2}\}$$

のほかに、結果が2つだけの

$$\cf{\Pi'_0}=\kt{0}\br{0},\qquad \cf{\Pi'_1}=\kt{1}\br{1}+\kt{2}\br{2}$$

も正当な射影測定（**粗視化測定**）。極端な例は $\{\mathbb 1\}$ で、常に同じ結果を返す。すべて階数1の測定を**鋭い測定**という。

無限次元では結果が連続になりうる。位置の測定 $\{\Pi_x\}_x$ では $p_x=\br{\psi}\Pi_x\kt{\psi}$ が確率密度になる（[[def-position]]）。`,
 deps:['ax-2'],src:[['資料','3.2.5 講義ノート p.32–33']]},
{id:'ax-4',s:'qm',c:4,k:'公理',t:'公理4　観測量',sh:'公理4 観測量',
 g:'物理量はエルミート演算子 A = Σ a Π_a。測定値は固有値 a、平均は ⟨ψ|A|ψ⟩。',
 sym:[['cf',R`A,\Pi_a`,'観測量・固有空間への射影'],['ck',R`a`,'固有値＝測定値'],['ce',R`\langle A\rangle,\ (\Delta A)^2`,'期待値・分散']],
 body:R`**公理4**　観測量はエルミート演算子で表される。測定すると固有値が結果となり、その固有状態が測定後状態となる。[[thm-spectral]] で

$$\cf{A}=\sum_a\ck{a}\,\cf{\Pi_a}$$

と書けば、観測量の測定は射影測定 $\{\Pi_a\}$（[[ax-2]]）にほかならない。固有値が実数（[[thm-1]]）なのは測定値が実数であることに対応する。

$$\ce{\langle A\rangle}=\sum_a p_a\ck{a}=\br{\cv\psi}\cf{A}\kt{\cv\psi},\qquad \ce{(\Delta A)^2}=\br{\psi}\cf{A}^2\kt{\psi}-\br{\psi}\cf{A}\kt{\psi}^2$$`,
 deps:['thm-spectral','ax-2','thm-1'],src:[['資料','3.2.6.1 講義ノート p.33–34']]},
{id:'ex-spin-exp',s:'qm',c:4,k:'例',t:'スピンの期待値と分散',sh:'スピンの期待値',
 g:'|+⟩ では Sx は ℏ/2 に確定（揺らぎ0）、Sz は平均0で揺らぎ ℏ/2。',
 sym:[['cf',R`S_x,S_z`,'スピン観測量'],['ck',R`\hbar`,'換算プランク定数']],
 body:R`$$\cf{S_x}=\tfrac{\ck\hbar}{2}\kt{+}\br{+}-\tfrac{\ck\hbar}{2}\kt{-}\br{-},\qquad \cf{S_z}=\tfrac{\ck\hbar}{2}\kt{0}\br{0}-\tfrac{\ck\hbar}{2}\kt{1}\br{1}$$

状態 $\kt{+}$ では

$$\langle \cf{S_x}\rangle=\tfrac{\ck\hbar}{2},\quad (\Delta \cf{S_x})^2=0;\qquad \langle \cf{S_z}\rangle=0,\quad (\Delta \cf{S_z})^2=\left(\tfrac{\ck\hbar}{2}\right)^2$$

$S_z$ は $\pm\hbar/2$ が確率 $1/2$ ずつ出ることに対応する。片方が確定するともう片方が揺らぐ、という観察が [[thm-4]] の動機になる。`,
 deps:['ax-4'],src:[['資料','3.2.6.1 講義ノート p.34']]},
{id:'thm-3',s:'qm',c:4,k:'定理',t:'定理3　可換性と同時測定',sh:'定理3 可換⇔同時測定',
 g:'2つの観測量が同じ射影の組を共有する（同時に測れる）⇔ AB = BA。',
 sym:[['cf',R`A,B,\Pi_i`,'観測量・射影'],['ck',R`a_i,b_i`,'固有値'],['ce',R`\kt{a,b,l}`,'同時固有状態']],
 body:R`**定理3**　エルミート演算子 $\cf{A},\cf{B}$ について、射影の組 $\{\cf{\Pi_i}\}$ で

$$\cf{A}=\sum_i\ck{a_i}\cf{\Pi_i},\quad \cf{B}=\sum_i\ck{b_i}\cf{\Pi_i}\quad\Longleftrightarrow\quad \cf{A}\cf{B}=\cf{B}\cf{A}$$

可換なら両方の**同時固有状態** $\ce{\kt{a,b,l}}$（$l$ は縮退ラベル）からなる正規直交基底がとれ、その状態では両方とも揺らぎがない。

見た目では分かりにくい例：$A=2\kt0\br0+2\kt1\br1+\kt2\br2$ と $B=\kt{+_{01}}\br{+_{01}}+2\kt{-_{01}}\br{-_{01}}+\kt2\br2$ は、縮退した部分空間の基底を取り替えると同じ射影を共有する。$S_x$ と $S_z$ は非可換なので同時固有基底はない。`,
 proof:[R`(⇒) $\Pi_i\Pi_j=\delta_{ij}\Pi_i=\Pi_j\Pi_i$ から直接 $AB=BA$。`,R`(⇐) $A$ の固有状態 $\kt{\psi_a}$ に対し $AB\kt{\psi_a}=BA\kt{\psi_a}=aB\kt{\psi_a}$。各固有空間は $B$ で不変。`,R`$B=\oplus_a B_a$ とブロック対角化でき、各 $B_a$ もエルミートなのでスペクトル分解できる。`,R`その射影 $\{\Pi_{a,i}\}$ が共通の組になる。`],
 deps:['ax-4','thm-spectral'],src:[['資料','3.2.7 講義ノート p.34–37']]},
{id:'def-comm',s:'qm',c:4,k:'定義',t:'交換子',
 g:'[A,B] = AB − BA。どれだけ非可換かを測る演算子。エルミート同士なら反エルミート。',
 sym:[['cf',R`A,B`,'演算子'],['ce',R`[A,B],\ \{A,B\}`,'交換子・反交換子']],
 body:R`$$\ce{[A,B]}:=\cf{A}\cf{B}-\cf{B}\cf{A},\qquad \ce{\{A,B\}}:=\cf{A}\cf{B}+\cf{B}\cf{A}$$

$A,B$ がエルミートなら $[A,B]$ は**反エルミート**（$[A,B]^\dagger=-[A,B]$）、$\{A,B\}$ はエルミート。したがって $\br{\psi}[A,B]\kt{\psi}$ は純虚数、$\br{\psi}\{A,B\}\kt{\psi}$ は実数。

$[A,B]=0$ が同時測定可能の条件（[[thm-3]]）なので、交換子は「同時に確定できなさ」の定量化に使える（[[thm-4]]）。`,
 deps:['thm-3','def-adjoint'],src:[['資料','3.2.8.1 講義ノート p.37']]},
{id:'thm-4',s:'qm',c:4,k:'定理',t:'定理4　ケナード–ワイル–ロバートソンの不確定性関係',sh:'定理4 不確定性関係',
 g:'状態そのものに内在する揺らぎの積は、交換子の期待値の半分より小さくできない。',
 sym:[['cf',R`A,B`,'観測量'],['cv',R`\kt{\psi}`,'状態'],['ce',R`\Delta A,\Delta B`,'標準偏差']],
 body:R`同じ状態 $\cv{\kt{\psi}}$ の多数のコピーを用意し、別々のコピーで $A$ と $B$ を測ったときの標準偏差について

$$\ce{\Delta A}\,\ce{\Delta B}\ \ge\ \frac{\left|\br{\cv\psi}[\cf{A},\cf{B}]\kt{\cv\psi}\right|}{2}$$

より強い形（**シュレーディンガーの不確定性関係**）：

$$\Delta A\,\Delta B\ge\sqrt{\left|\tfrac12\br{\psi}\{A,B\}\kt{\psi}-\langle A\rangle\langle B\rangle\right|^2+\left|\tfrac12\br{\psi}[A,B]\kt{\psi}\right|^2}$$

**注意**：これは独立なコピーでの揺らぎであり、「$A$ を測ってから同じ系で $B$ を測る」ときの測定による擾乱（ハイゼンベルクが本来考えた設定）とは別物。また「原理」ではなく、公理から導かれる**定理**である（[[qm-structure]]）。`,
 proof:[R`$\Delta A\Delta B=\|(A-\langle A\rangle)\kt\psi\|\,\|(B-\langle B\rangle)\kt\psi\|$ にコーシー–シュワルツ（[[def-hilbert]]）を使う。`,R`右辺 $=|\br\psi AB\kt\psi-\langle A\rangle\langle B\rangle|$。`,R`$AB=\tfrac12\{A,B\}+\tfrac12[A,B]$ と分け、実部と純虚部に分離する（[[def-comm]]）。`,'実部を落とすと定理の形になる。'],
 deps:['def-comm','ax-4','def-hilbert'],src:[['資料','3.2.8.2 講義ノート p.37–39（図3.2）']]},
{id:'thm-xp',s:'qm',c:4,k:'定理',t:'位置と運動量の不確定性',sh:'Δx Δp ≥ ℏ/2',
 g:'[x̂, p̂] = iℏ だから Δx Δp ≥ ℏ/2。この形の関係は無限次元でしか成り立たない。',
 sym:[['cf',R`\hat x,\hat p`,'位置・運動量演算子'],['ck',R`\hbar,c`,'定数']],
 body:R`交換子が定数 $[\cf{A},\cf{B}]=\ck{c}\,\mathbb 1$ なら [[thm-4]] の下限は状態によらない。位置と運動量は

$$[\cf{\hat x},\cf{\hat p}]=i\ck{\hbar}\quad\Longrightarrow\quad \Delta x\,\Delta p\ge\frac{\ck{\hbar}}{2}$$

を任意の状態で満たし、両方に確定値をもつ状態は存在しない。

**有限次元では不可能**：トレースをとると右辺は $\ck{c}\,\mathrm{Tr}\,\mathbb 1=\ck{c}d$、左辺は巡回性 $\mathrm{Tr}(AB)=\mathrm{Tr}(BA)$ から0で矛盾。無限次元では和の順序交換が許されず巡回性が一般に成り立たないので、矛盾は回避される（[[def-position]]）。`,
 deps:['thm-4'],src:[['資料','3.2.8.2 講義ノート p.39–40']]}
);
