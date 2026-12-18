/**
 * 流入元を識別するリンク（UTM 付き URL）を台帳から組み立てる。
 *
 *   npm run links            台帳を検査し、使用中のリンクを一覧する
 *   npm run links -- <id>    1 本の URL を表示する
 *   npm run links:qr         medium が qr のリンクの QR コードを docs/tracking-links/qr/ に書き出す
 *
 * 台帳は src/config/trackingLinks.ts、規則は docs/tracking-links.md。
 * Node 24 の型の除去でそのまま実行する（ビルド不要）。
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import QRCode from 'qrcode';
import { site } from '../src/config/site.ts';
import { trackingLinks } from '../src/config/trackingLinks.ts';
import { buildTrackingUrl, validateTrackingLinks } from '../src/lib/trackingLinks.ts';

const QR_DIR = new URL('../docs/tracking-links/qr/', import.meta.url);

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

const errors = validateTrackingLinks(trackingLinks);
if (errors.length > 0) fail(`台帳に誤りがあります:\n- ${errors.join('\n- ')}`);

const args = process.argv.slice(2);

if (args[0] === '--qr') {
  await mkdir(QR_DIR, { recursive: true });
  const targets = trackingLinks.filter((link) => link.medium === 'qr' && !link.retired);
  for (const link of targets) {
    const url = buildTrackingUrl(link, site.url);
    // 印刷で潰れにくいよう誤り訂正は M、余白は規格どおり 4 モジュール
    const options = { errorCorrectionLevel: 'M' as const, margin: 4 };
    const svg = await QRCode.toString(url, { ...options, type: 'svg' });
    await writeFile(new URL(`${link.id}.svg`, QR_DIR), svg);
    await QRCode.toFile(fileURLToPath(new URL(`${link.id}.png`, QR_DIR)), url, {
      ...options,
      type: 'png',
      width: 1024,
    });
    console.log(`${link.id}: ${url}`);
  }
  console.log(`${targets.length} 本の QR コードを docs/tracking-links/qr/ に書き出しました`);
} else if (args[0]) {
  const link = trackingLinks.find((item) => item.id === args[0]);
  if (!link) fail(`台帳に id "${args[0]}" がありません`);
  console.log(buildTrackingUrl(link, site.url));
} else {
  for (const link of trackingLinks) {
    const status = link.retired ? `（${link.retired} に終了）` : '';
    console.log(`${link.id}${status}\n  ${link.placement}\n  ${buildTrackingUrl(link, site.url)}`);
  }
}
