import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const siteDir = path.resolve(__dirname, '..');
const repoRoot = path.resolve(siteDir, '..');
const distDir = path.join(siteDir, 'dist');

const urlsLivePath = path.join(repoRoot, 'docs/design/p55/urls-live-2026-12-27.txt');
const homeLinksPath = path.join(repoRoot, 'docs/design/p55/home-links-live-2026-12-27.txt');
const sitemapPath = path.join(distDir, 'sitemap-0.xml');
const homeHtmlPath = path.join(distDir, 'index.html');

// Prompt 56 shipped /about/gurinder-singh/ as the 77th URL.
const PROMPT_56_ADDED = ['/about/gurinder-singh/'];

function normalizeHref(href) {
  return href.replace(/^https:\/\/householdrebates\.com\.au/, '').replace(/&amp;/g, '&').trim();
}

const liveUrls = fs
  .readFileSync(urlsLivePath, 'utf8')
  .split(/\r?\n/)
  .map((l) => l.trim())
  .filter(Boolean);

const expectedUrls = [...new Set([...liveUrls, ...PROMPT_56_ADDED])].sort();
const expectedSet = new Set(expectedUrls);

if (!fs.existsSync(sitemapPath)) {
  throw new Error(`Missing ${sitemapPath}. Run npm run build first.`);
}
const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
const sitemapPaths = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => normalizeHref(m[1]))
  .sort();
const sitemapSet = new Set(sitemapPaths);

const errors = [];

for (const u of expectedUrls) {
  if (!sitemapSet.has(u)) {
    errors.push(`Expected URL missing from sitemap-0.xml: ${u}`);
  }
  const rel = u === '/' ? 'index.html' : path.join(u.replace(/^\/+/, ''), 'index.html');
  const htmlFile = path.join(distDir, rel);
  if (!fs.existsSync(htmlFile)) {
    errors.push(`Expected URL has no built index.html: ${u} (${htmlFile})`);
  }
}

for (const u of sitemapPaths) {
  if (!expectedSet.has(u)) {
    errors.push(`Unexpected URL in sitemap-0.xml outside locked set: ${u}`);
  }
}

// Home internal links lock (full href including # fragments)
if (!fs.existsSync(homeHtmlPath)) {
  throw new Error(`Missing ${homeHtmlPath}. Run npm run build first.`);
}
const homeHtml = fs.readFileSync(homeHtmlPath, 'utf8');
const actualHomeLinks = new Set(
  [...homeHtml.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["']/gi)].map((m) => normalizeHref(m[1])),
);

const expectedHomeLinks = fs
  .readFileSync(homeLinksPath, 'utf8')
  .split(/\r?\n/)
  .map((l) => l.trim())
  .filter(Boolean);

for (const href of expectedHomeLinks) {
  if (!actualHomeLinks.has(href)) {
    errors.push(`Locked homepage link missing from dist/index.html: ${href}`);
  }
}

if (errors.length > 0) {
  console.error(`check-url-lock FAILED (${errors.length} error(s)):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(
  `check-url-lock: OK (${expectedUrls.length} locked URLs in sitemap & built HTML, ${expectedHomeLinks.length}/${expectedHomeLinks.length} locked homepage links present).`,
);
