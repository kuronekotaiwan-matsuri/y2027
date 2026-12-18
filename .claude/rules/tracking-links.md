# サイトへのリンクを外に出すときは台帳から発行する

このサイト（`https://kuronekotaiwan-matsuri.github.io/y2027/`）へのリンクを、SNS、チラシ、QR コード、メール、出店者や関係者への依頼文など、サイトの外に置くために作るときは、UTM を付け、台帳に登録してから渡す。規則の全体は `docs/tracking-links.md`。

## 手順

1. `src/config/trackingLinks.ts` の `trackingLinks` に 1 行足す。`source`、`medium`、`campaign` は語彙にある値を使う。足りなければ、説明を書いて語彙に足す。`placement` と `issued` を必ず書く。
2. `npm run links -- <id>` で URL を出す。medium が `qr` なら `npm run links:qr` で QR コードを書き出す。
3. `npx vitest run tests/lib/trackingLinks.test.ts` で台帳の検査を通す。
4. 台帳（と QR の画像）をコミットして push し、URL（と画像のパス）をユーザーに渡す。

## やってはいけないこと

- 台帳にない UTM 付きのリンクを作って渡さない。
- 外に出したリンクの `id` と UTM の値を書き換えない。使わなくなったら `retired` に日付を入れる。
- 着地先にドメインの直下（`https://kuronekotaiwan-matsuri.github.io/`）を使わない。

サイトの中のリンク（ページ間のリンク）には UTM を付けない。Small Piece など外部のサイトへ出ていくリンクは `smallpiece-link.md` の規則に従う。
