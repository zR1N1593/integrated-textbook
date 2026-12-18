/* 量子論　第7章 3.5 ハイゼンベルク描像（1 項目） */
NODES.push(
{id:'thm-heis',s:'qm',c:7,k:'定理',t:'ハイゼンベルクの運動方程式',sh:'ハイゼンベルク方程式',
 g:'状態を止めて観測量のほうを動かしても期待値は同じ。観測量は dA/dt = [A,H]/(iℏ) に従う。',
 sym:[['cf',R`A(t),H,U(t)`,'観測量・ハミルトニアン・時間発展'],['ck',R`\hbar`,'換算プランク定数']],
 body:R`期待値 $\br{\psi(t)}A\kt{\psi(t)}=\br{\psi}U^\dagger AU\kt{\psi}$ なので、$\cf{A(t)}:=\cf{U(t)^\dagger}\cf{A}\cf{U(t)}$ と定義すれば状態は固定のまま同じ予測が得られる（**ハイゼンベルク描像**。状態を動かすのは**シュレーディンガー描像**）。微分すると

$$\frac{d}{dt}\cf{A(t)}=\frac{1}{i\ck\hbar}\left[\cf{A(t)},\tilde H(t)\right],\qquad \tilde H=U^\dagger HU$$

$H$ が時間によらなければ $\tilde H=H$ で $\dfrac{d\cf A}{dt}=\dfrac{1}{i\ck\hbar}[\cf A,\cf H]$。

古典力学のポアソン括弧による運動方程式 $\dot A=[A,H]_P$ と並べると、**ディラックの対応** $\tfrac{1}{i\hbar}[X,Y]\leftrightarrow[X,Y]_P$ が見える（論理的に導けるものではない）。`,
 deps:['thm-schrod','def-comm'],src:[['資料','3.5 講義ノート p.47–48']]}
);
