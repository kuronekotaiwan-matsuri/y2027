# 流入元を識別するリンク（UTM）

Instagram のプロフィール欄、チラシの QR コード、出店者の SNS など、サイトの外に置くリンクには UTM パラメータを付け、GA4 でどこから来たかを分けて見られるようにする。値を思いつきで付けると集計がばらばらになるので、リンクは台帳に登録してから発行する。

## 仕組み

| もの | 場所 |
|---|---|
| 台帳と語彙 | `src/config/trackingLinks.ts` |
| URL の組み立てと検査 | `src/lib/trackingLinks.ts` |
| 発行のスクリプト | `scripts/tracking-links.mts`（`npm run links`、`npm run links:qr`） |
| QR コードの画像 | `docs/tracking-links/qr/<id>.svg`、`<id>.png` |
| 台帳の検査 | `tests/lib/trackingLinks.test.ts`（`npm test` で走る） |

発行は Claude Code に頼む。台帳に 1 行足し、検査を通し、URL（と QR コード）を返し、コミットする。

## URL の形

```
https://kuronekotaiwan-matsuri.github.io/y2027/<path>?utm_source=<source>&utm_medium=<medium>&utm_campaign=<campaign>&utm_content=<content>
```

- 着地先は `/y2027/` の下のページ。ドメインの直下（`https://kuronekotaiwan-matsuri.github.io/`）は別のリポジトリのリダイレクトで、UTM が引き継がれる保証がないので使わない。
- `utm_content` は省略できる。

## 各パラメータの決め方

値はすべて英小文字、数字、ハイフンで書く。`source`、`medium`、`campaign` は台帳の語彙にある値だけを使う。足りなければ、説明を書いて語彙に足してから使う。

| パラメータ | 意味 | 例 |
|---|---|---|
| `utm_medium` | 経路の種類。GA4 の既定のチャネルに当たる値に絞る | `social`、`referral`、`email`、`qr` |
| `utm_source` | どこから来たか（媒体、印刷物の種類） | `instagram`、`line`、`flyer`、`poster` |
| `utm_campaign` | 何のために出したリンクか | `always`（常設） |
| `utm_content` | 同じ組み合わせの中で置き場所を分けたいとき | `bio`、`story`、`shop-sanchome` |

- medium の `social`、`referral`、`email` は、GA4 の既定のチャネルグループでそれぞれ Organic Social、Referral、Email に入る（[GA4 のチャネルの定義](https://support.google.com/analytics/answer/9756891)、2026-12-18 確認）。
- `qr` は既定のチャネルのどれにも当たらず Unassigned に入る。QR の流入は「セッションの参照元/メディア」で `flyer / qr` のように見る。チャネルとしてまとめたくなったら、GA4 の管理画面でカスタムチャネルグループを作る。
- 出店者や出演者の SNS に置いてもらうリンクは、source を媒体（`instagram` など）、medium を `social` にし、誰の投稿かは `utm_content` で分ける（例: `shop-<出店者の ID>`）。
- PR 用のゲームは、source を `pr-game`、medium を `referral` にし、どのゲームかは `utm_content` に 2 桁の通し番号（`01`、`02`、…）で書く。台帳の id は `pr-game-01` の形にする。
- 期間の決まった告知（出店者の募集、開催直前の告知など）は、campaign を語彙に足して分ける（例: `shop-recruit`）。

## 台帳の約束

- 1 本のリンクを 1 行にする。`id` は台帳の中で一意にし、QR の画像のファイル名にもなる。
- `placement` に、どこに置くか、誰が置くかを書く。
- 外に出したリンクの `id` と UTM の値は変えない。変えると GA4 の集計が分かれる。使わなくなったら行を消さずに `retired` に日付を入れる。
- path と UTM がすべて同じ行を 2 つ作らない（GA4 で区別できない）。検査で落ちる。
- 使用中のリンクの着地先は、sitemap にあるページでなければならない。検査で落ちる。

## コマンド

```
npm run links              # 台帳を検査し、すべてのリンクを一覧する
npm run links -- <id>      # 1 本の URL を表示する
npm run links:qr           # medium が qr の使用中のリンクの QR コードを書き出す
```

QR コードは誤り訂正レベル M、余白 4 モジュール。PNG は 1024px 四方、印刷には SVG を使う。印刷する前に、スマートフォンで読み取って着地先と UTM を確かめる。

## GA4 での見方

- レポート → 集客 → トラフィック獲得 で、表の軸を「セッションの参照元/メディア」や「セッションのキャンペーン」にする。
- `utm_content` は、軸を足して「セッションの手動広告コンテンツ」を選ぶ。
- Claude Code からは GA の MCP（`docs/analytics-mcp.md`）で `sessionSource`、`sessionMedium`、`sessionCampaignName`、`sessionManualAdContent` を軸にして集計できる。数値を書くときは期間と指標名を添える。
