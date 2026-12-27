/**
 * 流入元を識別するリンク（UTM 付き URL）の台帳。
 *
 * 外に出すサイトの URL は、ここに 1 行足してから `npm run links` で組み立てる。
 * 命名の規則と GA4 での見方は docs/tracking-links.md。
 * 語彙（source / medium / campaign）を増やすときは、説明を書いてから足す。
 * 一度外に出したリンクの id と UTM の値は変えない（集計が分かれる）。使わなくなったら retired を入れる。
 *
 * このファイルは scripts/tracking-links.mts から Node で直接読むため、
 * 型注釈以外の TypeScript 固有の構文（enum など）と、`@/` の import を使わない。
 */

/** utm_medium。GA4 の既定のチャネルグループに当たる値を選ぶ */
export const TRACKING_MEDIUMS = {
  social: 'SNS の投稿、プロフィール欄、ストーリーズ。GA4 では Organic Social',
  referral: '他のサイトやブログ、出店者・出演者・関係者のサイト、リンク集。GA4 では Referral',
  email: 'メール、メールマガジン。GA4 では Email',
  qr: '印刷物や掲示の QR コード。GA4 の既定のチャネルでは Unassigned に入るので、参照元/メディアで見る',
} as const;

/** utm_source。どこから来たか（媒体や印刷物の種類） */
export const TRACKING_SOURCES = {
  instagram: 'Instagram',
  facebook: 'Facebook',
  x: 'X（旧 Twitter）',
  threads: 'Threads',
  line: 'LINE（公式アカウント、グループ、オープンチャット）',
  flyer: 'チラシ',
  poster: 'ポスター、店頭の掲示',
  'pr-game': 'PR 用のゲーム。どのゲームかは utm_content に 2 桁の通し番号（01、02、…）で書く',
} as const;

/** utm_campaign。何のために出したリンクか */
export const TRACKING_CAMPAIGNS = {
  always: '常設。プロフィール欄や名刺など、期間を決めずに置くリンク',
} as const;

export type TrackingMedium = keyof typeof TRACKING_MEDIUMS;
export type TrackingSource = keyof typeof TRACKING_SOURCES;
export type TrackingCampaign = keyof typeof TRACKING_CAMPAIGNS;

export type TrackingLink = {
  /** 台帳での名前。英小文字、数字、ハイフン。QR の画像のファイル名にもなる */
  id: string;
  /** 着地するページ。basePath（/y2027）を付けない、/ で始まり / で終わるパス */
  path: string;
  source: TrackingSource;
  medium: TrackingMedium;
  campaign: TrackingCampaign;
  /** utm_content。同じ source / medium / campaign の中で置き場所を分けたいときだけ */
  content?: string;
  /** どこに置くか、誰が置くか */
  placement: string;
  /** 発行した日（YYYY-MM-DD） */
  issued: string;
  /** 使うのをやめた日（YYYY-MM-DD）。台帳からは消さない */
  retired?: string;
};

export const trackingLinks: TrackingLink[] = [
  {
    id: 'instagram-bio',
    path: '/',
    source: 'instagram',
    medium: 'social',
    campaign: 'always',
    content: 'bio',
    placement: '公式 Instagram（@kuronekotw_fes）のプロフィール欄のリンク',
    issued: '2026-12-18',
  },
  {
    id: 'pr-game-01',
    path: '/',
    source: 'pr-game',
    medium: 'referral',
    campaign: 'always',
    content: '01',
    placement: 'PR 用のゲーム 01（/games/01/、黒猫店長のスプーン風船割り）の下部の「公式サイトを見る」',
    issued: '2026-12-18',
  },
  {
    id: 'pr-game-02',
    path: '/',
    source: 'pr-game',
    medium: 'referral',
    campaign: 'always',
    content: '02',
    placement: 'PR 用のゲーム 02（/games/02/、黒猫のおみくじ）の下部の「公式サイトを見る」',
    issued: '2026-12-27',
  },
];
