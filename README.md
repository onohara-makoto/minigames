# ミニゲーム広場

スマホのブラウザで遊べるミニゲーム集。GitHub Pages にそのまま置ける静的ファイル（ビルド不要）。

## ゲームを足す

1. `js/games/<id>.js` を作り、`registerGame({...})` を呼ぶ（`tictactoe.js` をひな形に）
2. `index.html` の `<script src="js/games/<id>.js">` を1行足す（`app.js` より前）

最初の画面のカードは自動で増える。`#<id>` がそのゲームのURL。

| 項目 | 中身 |
|---|---|
| `id` | URLの `#` 以降（英数字とハイフン） |
| `title` / `desc` / `tags` | カードの文字 |
| `color` / `art` | カードの絵の背景色と SVG |
| `mount(el, saved)` | `el` に描く。`{ save(), destroy() }` を返す |

## 手元で確認

```bash
python3 -m http.server 8765 --directory games
```
