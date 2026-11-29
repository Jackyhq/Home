import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const projectRoot = new URL('../../', import.meta.url);

const readCloudflareHeaders = async () => {
  const source = await readFile(new URL('public/_headers', projectRoot), 'utf8');
  const lines = source.split('\n').filter((line) => line.trim() && !line.trimStart().startsWith('#'));
  assert.equal(lines[0], '/*', 'public/_headers should define one global /* block');
  return Object.fromEntries(
    lines.slice(1).map((line) => {
      const separator = line.indexOf(':');
      return [line.slice(0, separator).trim(), line.slice(separator + 1).trim()];
    }),
  );
};

const readVercelHeaders = async () => {
  const config = JSON.parse(await readFile(new URL('vercel.json', projectRoot), 'utf8'));
  const rule = config.headers?.find((entry: { source: string }) => entry.source === '/(.*)');
  assert.ok(rule, 'vercel.json should define headers for /(.*)');
  return Object.fromEntries(
    rule.headers.map((header: { key: string; value: string }) => [header.key, header.value]),
  );
};

test('Cloudflare and Vercel send the same security headers', async () => {
  assert.deepEqual(await readVercelHeaders(), await readCloudflareHeaders());
});

test('security headers cover the expected protections', async () => {
  const headers = await readCloudflareHeaders();
  for (const name of [
    'Content-Security-Policy',
    'Strict-Transport-Security',
    'X-Content-Type-Options',
    'X-Frame-Options',
    'Referrer-Policy',
    'Permissions-Policy',
  ]) {
    assert.ok(headers[name], `missing ${name}`);
  }

  const csp = headers['Content-Security-Policy'];
  assert.match(csp, /default-src 'self'/);
  assert.match(csp, /object-src 'none'/);
  assert.match(csp, /frame-ancestors 'none'/);
  assert.match(csp, /img-src [^;]*https:\/\/photo\.jackyw\.cn/);
  assert.match(csp, /script-src [^;]*https:\/\/www\.googletagmanager\.com/);
});
