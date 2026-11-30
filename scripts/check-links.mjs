#!/usr/bin/env node
// Checks every http(s) URL in src/data.js. Exits 1 if any fail.
// Catches dead/renamed URLs, not apps that load but break on first use:
// still click through each live demo before sharing the site.
import { projects } from '../src/data.js';

const TIMEOUT_MS = 60_000; // free-tier hosts (Render) can take ~50s to wake up
const RETRIES = 1;
const HEADERS = { 'user-agent': 'Mozilla/5.0 (compatible; portfolio-link-check/1.0)' };

const urls = [
  ...new Set(
    projects
      .flatMap((p) => Object.values(p.links ?? {}))
      .filter((u) => typeof u === 'string' && /^https?:\/\//.test(u))
  ),
];

async function probe(url) {
  for (const method of ['HEAD', 'GET']) {
    const res = await fetch(url, {
      method,
      redirect: 'follow',
      headers: HEADERS,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (res.ok) return { ok: true, status: res.status };
    // Some hosts reject HEAD; retry those with GET, fail fast on anything else.
    if (method === 'GET' || ![403, 405, 501].includes(res.status)) {
      return { ok: false, status: res.status };
    }
  }
}

async function check(url) {
  let last;
  for (let attempt = 0; attempt <= RETRIES; attempt++) {
    try {
      const result = await probe(url);
      if (result.ok) return { url, ...result };
      last = result;
    } catch (err) {
      last = { ok: false, status: err.name === 'TimeoutError' ? 'timeout' : err.message };
    }
  }
  return { url, ...last };
}

console.log(`Checking ${urls.length} URLs from src/data.js…\n`);
const results = await Promise.all(urls.map(check));

for (const r of results) console.log(`${r.ok ? 'ok  ' : 'FAIL'}  ${String(r.status).padEnd(8)} ${r.url}`);

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} reachable.`);
if (failed.length) process.exitCode = 1;
