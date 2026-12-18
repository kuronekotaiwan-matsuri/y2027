import { describe, expect, it } from 'vitest';
import sitemap from '@/app/sitemap';
import { site } from '@/config/site';
import { trackingLinks, type TrackingLink } from '@/config/trackingLinks';
import { buildTrackingUrl, validateTrackingLinks } from '@/lib/trackingLinks';

const base: TrackingLink = {
  id: 'instagram-bio',
  path: '/',
  source: 'instagram',
  medium: 'social',
  campaign: 'always',
  content: 'bio',
  placement: 'プロフィール欄',
  issued: '2026-12-18',
};

describe('buildTrackingUrl', () => {
  it('basePath の下に path を置き、UTM を決まった順で付ける', () => {
    expect(buildTrackingUrl(base, 'https://example.com/y2027/')).toBe(
      'https://example.com/y2027/?utm_source=instagram&utm_medium=social&utm_campaign=always&utm_content=bio',
    );
  });

  it('content がなければ utm_content を付けない。下層ページも basePath を保つ', () => {
    const link: TrackingLink = { ...base, path: '/making/', content: undefined };
    expect(buildTrackingUrl(link, 'https://example.com/y2027')).toBe(
      'https://example.com/y2027/making/?utm_source=instagram&utm_medium=social&utm_campaign=always',
    );
  });
});

describe('validateTrackingLinks', () => {
  it('正しい台帳は誤りなし', () => {
    expect(validateTrackingLinks([base])).toEqual([]);
  });

  it('語彙にない値、形の崩れた id と path、basePath 付きの path を拒む', () => {
    const bad = {
      ...base,
      id: 'Insta_Bio',
      source: 'tiktok',
      path: '/y2027/making',
    } as unknown as TrackingLink;
    const errors = validateTrackingLinks([bad]);
    expect(errors.some((e) => e.includes('id は'))).toBe(true);
    expect(errors.some((e) => e.includes('source "tiktok"'))).toBe(true);
    expect(errors.some((e) => e.includes('/ で終わる'))).toBe(true);
    expect(errors.some((e) => e.includes('basePath'))).toBe(true);
  });

  it('id の重複と、GA4 で区別できない組み合わせを拒む', () => {
    const errors = validateTrackingLinks([base, { ...base }, { ...base, id: 'other' }]);
    expect(errors.some((e) => e.includes('2 回'))).toBe(true);
    expect(errors.some((e) => e.includes('区別できない'))).toBe(true);
  });
});

describe('台帳（src/config/trackingLinks.ts）', () => {
  it('誤りがない', () => {
    expect(validateTrackingLinks(trackingLinks)).toEqual([]);
  });

  it('使用中のリンクはすべて sitemap にあるページに着地する', () => {
    const pages = new Set(sitemap().map((entry) => entry.url));
    for (const link of trackingLinks.filter((item) => !item.retired)) {
      const landing = new URL(buildTrackingUrl(link, site.url));
      landing.search = '';
      expect(pages, link.id).toContain(landing.toString());
    }
  });
});
