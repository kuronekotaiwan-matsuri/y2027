# y2027
黒猫台湾まつり2027

- 記録や書き手を書き足す: `content/README.md`（詳しくは `docs/writing-guide.md`）
- サイトの仕様: `docs/specification.md`、デザイン: `docs/design-system.md`

## サービス情報

| 項目 | 内容 |
|---|---|
| サービス名 | 黒猫台湾まつり2027 |
| 段階 | 公開中 |
| GitHub リポジトリ | https://github.com/kuronekotaiwan-matsuri/y2027 |
| URL | https://kuronekotaiwan-matsuri.github.io/y2027/ |
| インフラ | GitHub Actions、GitHub Pages、Google Fonts、Google Analytics 4、Google Search Console、Google Cloud、Instagram、UptimeRobot |
| 説明 | 川崎・二子新地の大山街道沿いで開かれる台湾カルチャーフェスティバル、黒猫台湾まつり2027 の公式サイト。祭りの案内と、祭りができるまでの記録を載せる |
| 公開日 | 2026-09-26 |
| UptimeRobot monitor ID | 804550222 |

## インフラ

| サービス | 用途 | 設定の場所 |
|---|---|---|
| GitHub Actions | `main` への push でビルドし、`gh-pages` ブランチに公開 | `.github/workflows/deploy.yml` |
| GitHub Pages | サイトの配信（`https://kuronekotaiwan-matsuri.github.io/y2027/`） | リポジトリの Settings → Pages（`gh-pages` ブランチ）、`next.config.ts` の `basePath` |
| Google Fonts | 書体の配信。閲覧者のブラウザが読む | `src/app/layout.tsx` の `FONTS_URL` |
| Google Analytics 4 | アクセスの計測 | `src/config/site.ts` の `gaMeasurementId` |
| Google Search Console | 検索での見え方の確認、サイトマップの送信 | 所有確認は `public/googleafcd8224eb805b59.html`、ほかは管理画面で設定 |
| Google Cloud（プロジェクト `kuronekotaiwan-2027`） | GA と Search Console を Claude Code から読むための API。手元でだけ使う | `.mcp.json`、`scripts/ga-mcp-login.cmd`、`scripts/gsc-mcp/server.py` |
| Instagram（`@kuronekotw_fes`） | 告知の窓口。サイトからはリンクするだけ | `src/config/site.ts` の `instagram` |
| UptimeRobot | サイトの死活監視（monitor ID `804550222`） | 管理画面で設定 |

サーバー、データベース、独自ドメインは持たない。サイトは静的ファイル（`out/`）だけで、ルート `https://kuronekotaiwan-matsuri.github.io/` は別リポジトリ `kuronekotaiwan-matsuri.github.io` が配信し、最新年のサイトへ送る。

アカウント、区分（止まったときの影響）、費用、手元でだけ使う制作の道具まで含めた詳細は `docs/infrastructure.md` にある。
