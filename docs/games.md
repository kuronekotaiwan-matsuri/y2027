# PR 用のゲーム

まつりを知ってもらうためのブラウザゲーム。Next.js のページとは別の、1 ファイルで完結する HTML として置く。

## 置き場所と URL

| 番号 | ファイル | 公開 URL | 公開した日 |
|---|---|---|---|
| 01 | `public/games/01/index.html`（黒猫店長のスプーン風船割り） | https://kuronekotaiwan-matsuri.github.io/y2027/games/01/ | 2026-12-18 |
| 02 | `public/games/02/index.html`（黒猫のおみくじ） | https://kuronekotaiwan-matsuri.github.io/y2027/games/02/ | 2026-12-27 |

- 番号は 2 桁の通し番号で、`docs/tracking-links.md` の `utm_content` の番号と一致させる。次のゲームは `public/games/03/index.html` に置く。
- `public/` の中身はビルドでそのまま `out/` に写り、GitHub Pages で公開される。

## サイトとのつながり

- サイトの中からのリンクは、紹介の記録（`content/records/`）の本文だけに置く。ナビゲーションや案内のページからはリンクしない。01 の紹介は `content/records/2026-12-24-game-01.md`、02 の紹介は `content/records/2027-01-01-game-02.md`。sitemap と llms.txt にも載せない（`public/` に置いたファイルは自動では載らない）。
- 検索除外（`<meta name="robots" content="noindex">`）は入れない。一度除外されると、外しても検索結果に反映されないことがあるため。01 は 2026-12-27 に外した。
- GitHub Pages には閲覧の制限がないので、URL を知っていれば誰でも開ける。番号の URL は推測できる。隠すためのものとしては扱わない。
- GA4 はサイト本体と同じプロパティ（`G-VDER797CPB`）の gtag を `<head>` に直接書く。ページの URL（`/y2027/games/01/`）で他のページと分けて見る。
- ゲームから公式サイトへのリンクは、`docs/tracking-links.md` の台帳で発行した URL（`pr-game-01` など）を使う。
- 画面の右上の「ゲームをシェア」の QR コードは、ゲーム自身の公開 URL を固定で書く。ゲームの HTML の `showShareCode()` にある URL を、置いた番号に合わせる。
