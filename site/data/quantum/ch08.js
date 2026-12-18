/* 量子論　第8章 4 連続変数系（導入）（1 項目） */
NODES.push(
{id:'def-position',s:'qm',c:8,k:'定義',t:'位置演算子と位置状態',sh:'位置演算子',
 g:'位置 x̂ は連続な固有値 x をもつ観測量。和は積分に、クロネッカーのデルタはデルタ関数に置き換わる。',
 sym:[['cf',R`\hat x`,'位置演算子'],['cv',R`\kt{x}`,'位置状態'],['ck',R`x`,'固有値（位置の値）']],
 body:R`位置は観測量なのでエルミート（正確には自己随伴）であり、スペクトル分解（[[thm-spectral]] の無限次元版）をもつ。

$$\cf{\hat x}=\int_{-\infty}^{\infty}dx\ \ck{x}\,\cv{\kt{x}}\cv{\br{x}},\qquad \cf{\hat x}\cv{\kt{x}}=\ck{x}\cv{\kt{x}}$$

位置状態は次の意味で「正規直交基底」をなす（[[def-onb]] と [[thm-completeness]] の連続版）。

$$\ip{x}{x'}=\delta(x-x'),\qquad \int dx\,\kt{x}\br{x}=\mathbb 1$$

厳密には $\ck{x}$ はスペクトル、$\kt{x}$ はヒルベルト空間の元ではない（射影値測度）。資料はここまで（第4章の冒頭）。`,
 deps:['thm-spectral','thm-completeness'],src:[['資料','4.1 講義ノート p.49']]}
);
