import { describe, expect, it } from 'vitest';
import { getSafeReturnUrl } from './get-safe-return-url';

describe('getSafeReturnUrl', () => {
  it.each([
    '/analytics?period=week',
    '/projects',
    '/projects/123',
    '/projects?status=active&search=a%2Fb',
    '/projects/33333333-3333-4333-8333-333333333333#tasks',
  ])('сохраняет внутренний адрес %s', (url) => {
    expect(getSafeReturnUrl(url)).toBe(url);
  });

  it.each([
    null, '', '/login', '/unknown', '/projects/1/edit',
    'https://example.com', '//example.com', '/\\example.com',
    'javascript:alert(1)', '/projects/../login', '/projects/%2F%2Fexample.com',
    '/projects/123\n',
  ])('возвращает /analytics для %s', (url) => {
    expect(getSafeReturnUrl(url)).toBe('/analytics');
  });
});
