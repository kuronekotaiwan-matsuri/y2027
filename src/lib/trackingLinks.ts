/**
 * 流入元を識別するリンク（UTM 付き URL）の組み立てと台帳の検査。
 * 台帳は src/config/trackingLinks.ts。scripts/tracking-links.mts とテストから使う。
 *
 * scripts から Node で直接読むため、`@/` の import を使わず、相対パスに .ts を付けて読む。
 */
import {
  TRACKING_CAMPAIGNS,
  TRACKING_MEDIUMS,
  TRACKING_SOURCES,
  type TrackingLink,
} from '../config/trackingLinks.ts';

/** id、content、語彙に使える形（英小文字、数字、ハイフン） */
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * 台帳の 1 行から公開用の URL を作る。
 * siteUrl は basePath を含むサイトの URL（例: https://kuronekotaiwan-matsuri.github.io/y2027/）。
 */
export function buildTrackingUrl(link: TrackingLink, siteUrl: string): string {
  const base = siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`;
  const url = new URL(link.path.replace(/^\//, ''), base);
  url.searchParams.set('utm_source', link.source);
  url.searchParams.set('utm_medium', link.medium);
  url.searchParams.set('utm_campaign', link.campaign);
  if (link.content) url.searchParams.set('utm_content', link.content);
  return url.toString();
}

/** GA4 で同じ流入元として数えられる組み合わせ */
function utmKey(link: TrackingLink): string {
  return [link.path, link.source, link.medium, link.campaign, link.content ?? ''].join('|');
}

/** 台帳の誤りを日本語の文の配列で返す。空なら問題なし */
export function validateTrackingLinks(links: readonly TrackingLink[]): string[] {
  const errors: string[] = [];
  const ids = new Map<string, number>();
  const keys = new Map<string, string>();

  for (const vocab of [TRACKING_SOURCES, TRACKING_MEDIUMS, TRACKING_CAMPAIGNS]) {
    for (const value of Object.keys(vocab)) {
      if (!SLUG.test(value)) errors.push(`語彙 "${value}" は英小文字、数字、ハイフンで書く`);
    }
  }

  links.forEach((link, index) => {
    const at = `${index + 1} 行目（${link.id}）`;

    if (!SLUG.test(link.id)) errors.push(`${at}: id は英小文字、数字、ハイフンで書く`);
    ids.set(link.id, (ids.get(link.id) ?? 0) + 1);

    if (!(link.source in TRACKING_SOURCES)) errors.push(`${at}: source "${link.source}" が語彙にない`);
    if (!(link.medium in TRACKING_MEDIUMS)) errors.push(`${at}: medium "${link.medium}" が語彙にない`);
    if (!(link.campaign in TRACKING_CAMPAIGNS)) {
      errors.push(`${at}: campaign "${link.campaign}" が語彙にない`);
    }
    if (link.content !== undefined && !SLUG.test(link.content)) {
      errors.push(`${at}: content は英小文字、数字、ハイフンで書く`);
    }

    if (!link.path.startsWith('/') || !link.path.endsWith('/')) {
      errors.push(`${at}: path は / で始まり / で終わる（trailingSlash）`);
    }
    if (/[?#]/.test(link.path)) errors.push(`${at}: path にクエリや # を入れない`);
    if (link.path === '/y2027' || link.path.startsWith('/y2027/')) {
      errors.push(`${at}: path に basePath（/y2027）を付けない`);
    }

    if (!link.placement.trim()) errors.push(`${at}: placement（置き場所）が空`);
    if (!DATE.test(link.issued)) errors.push(`${at}: issued は YYYY-MM-DD`);
    if (link.retired !== undefined && !DATE.test(link.retired)) {
      errors.push(`${at}: retired は YYYY-MM-DD`);
    }

    const key = utmKey(link);
    const other = keys.get(key);
    if (other) {
      errors.push(`${at}: ${other} と path と UTM がすべて同じで、GA4 で区別できない（content で分ける）`);
    } else {
      keys.set(key, link.id);
    }
  });

  for (const [id, count] of ids) {
    if (count > 1) errors.push(`id "${id}" が ${count} 回使われている`);
  }
  return errors;
}
