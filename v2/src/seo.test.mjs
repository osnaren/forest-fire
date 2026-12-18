import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { URL } from 'node:url';

const built = (path) => readFileSync(new URL(`../.next/server/app/${path}`, import.meta.url), 'utf8');

test('public documentation stays crawlable while API routes stay excluded', () => {
  const rules = built('robots.txt.body').split(/\r?\n/);
  assert.ok(rules.includes('Disallow: /api$'));
  assert.ok(rules.includes('Disallow: /api/'));
  assert.ok(!rules.includes('Disallow: /api'));
});

test('every sitemap entry declares its own classifier URL', () => {
  const urls = Array.from(built('sitemap.xml.body').matchAll(/<loc>(.*?)<\/loc>/g), (match) => new URL(match[1]));
  assert.equal(new Set(urls.map((url) => url.pathname)).size, 8);
  for (const url of urls) {
    assert.equal(url.origin, 'https://forestfire.osnaren.com');
    const html = built((url.pathname.slice(1) || 'index') + '.html');
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert.equal(new URL(canonical).href, url.href);
  }
});
