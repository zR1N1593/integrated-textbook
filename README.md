# 統合教科書

講義資料から作った科目横断の教科書（Webアプリ）。`main` に push すると GitHub Actions が `site/` を GitHub Pages に自動公開します。ビルド手順はなく、ファイルをそのまま配信します。

## 構成

```
site/
├─ index.html              入口。下のファイルを読み込む順番だけを書く
├─ assets/
│  ├─ style.css            見た目
│  ├─ app.js               目次・本文・依存マップ・設定などの表示ロジック
│  └─ figures.js           図（SVG）の描画ヘルパーと図の定義
└─ data/
   ├─ subjects.js          科目と章の一覧（SUB）。項目の入れ物 NODES もここで作る
   ├─ quantum/             量子論        ch01.js … ch08.js
   ├─ structural-chemistry/ 構造化学     ch01.js … ch15.js
   └─ vibrations-waves/    振動・波動論  ch01.js … ch07.js
```

- 1章 = 1ファイル。各ファイルは `NODES.push({...}, {...})` で項目を足すだけです。
- 項目の主なキー：`id`、`s`（科目）、`c`（章）、`k`（種別）、`t`（題）、`g`（一言要約）、`sym`（記号ラベル）、`body`（本文。`$...$` と `$$...$$` は KaTeX、`[[id]]` は項目リンク、`::fig キー` は図）、`proof`（証明・解答）、`deps`（前提）、`same`（同じ内容）、`src`（出典）。
- 章を足したときは `data/subjects.js` の `ch` と、`index.html` の `<script>` を1行ずつ足します。科目を足すときは `subjects.js` に1行と、色 `--<科目id>` を `assets/style.css` に足します。

## そのほか

- `ui-spec.md` … UI の確定仕様
