import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(__dirname, '..');
const srcDir = path.join(siteRoot, 'src');
const distDir = path.join(siteRoot, 'dist');

const maxAgeDays = Number(process.env.MAX_FIGURE_AGE_DAYS || 45);
const now = new Date();
const melbourneTodayParts = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Australia/Melbourne',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
}).format(now);
const [melbY, melbM, melbD] = melbourneTodayParts.split('-').map(Number);
const todayMelbourneUtc = Date.UTC(melbY, melbM - 1, melbD);

function parseDateUtcMelbourne(val) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(val || '').trim());
  if (m) {
    return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  }
  const d = new Date(val);
  if (Number.isNaN(d.getTime())) return null;
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
}

function ageDaysMelbourne(checkedOn) {
  const checkedUtc = parseDateUtcMelbourne(checkedOn);
  if (checkedUtc !== null) {
    return Math.floor((todayMelbourneUtc - checkedUtc) / (1000 * 60 * 60 * 24));
  }
  const d = new Date(checkedOn);
  return Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24));
}

// 0. Check stale-sources.json deny list if present
const staleSourcesPath = path.join(srcDir, 'data/stale-sources.json');
const staleUrls = fs.existsSync(staleSourcesPath)
  ? JSON.parse(fs.readFileSync(staleSourcesPath, 'utf8'))
  : [];

// 1. Load all sources
const sourcesDir = path.join(srcDir, 'content/sources');
const sourceFiles = fs.readdirSync(sourcesDir).filter((f) => f.endsWith('.yaml'));
const sourcesMap = new Map();
for (const file of sourceFiles) {
  const id = file.replace(/\.yaml$/, '');
  const data = YAML.parse(fs.readFileSync(path.join(sourcesDir, file), 'utf8'));
  for (const badUrl of staleUrls) {
    if (data.url && data.url.includes(badUrl)) {
      throw new Error(`stale source URL "${data.url}" found in content/sources/${file}`);
    }
  }
  sourcesMap.set(id, data);
}

// 2. Load and validate figures/vic-veu.yaml
const KIND_TAGS = {
  discount: 'Indicative discount (the provider confirms)',
  payment: 'Minimum you pay',
  threshold: 'A limit, not money you receive',
  rate: 'Rate',
  saving: 'Estimated yearly saving',
  count: 'Count',
};
const VALID_KINDS = new Set(Object.keys(KIND_TAGS));

function decodeHtmlEntities(str) {
  return String(str ?? '')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ');
}

function validateHeroLabelString(context, label, isEstimate = false) {
  const trimmed = String(label ?? '').trim();
  if (!trimmed) {
    unlabelledHeroes++;
    throw new Error(`${context}: missing or empty hero/block label`);
  }
  if (trimmed.includes('$')) {
    unlabelledHeroes++;
    throw new Error(`${context}: label "${trimmed}" must not contain "$"`);
  }
  const strippedAllowedDigits = trimmed
    .replace(/\b\d+(?:[.–-]\d+)?\s*(?:kW\b|m²|L\b)/g, '')
    .replace(/\b(?:19|20)\d{2}\b/g, '')
    .replace(/\b\d+-year\b/gi, '');
  if (/\d/.test(strippedAllowedDigits)) {
    unlabelledHeroes++;
    throw new Error(
      `${context}: label "${trimmed}" contains disallowed digits (only kW, m², L, or years allowed)`,
    );
  }
  if (isEstimate && !/\bestimate\b/i.test(trimmed)) {
    unlabelledHeroes++;
    throw new Error(`${context}: estimate hero label "${trimmed}" must contain "estimate"`);
  }
  return trimmed;
}

const figuresPath = path.join(srcDir, 'content/figures/vic-veu.yaml');
const figuresList = YAML.parse(fs.readFileSync(figuresPath, 'utf8'));
const figuresById = new Map();
const figuresByGroup = new Map();
const scenariosSeen = new Map();
let staleCount = 0;
let estimateCount = 0;
let unlabelledHeroes = 0;
let figuresWithoutKind = 0;

for (const fig of figuresList) {
  if (figuresById.has(fig.id)) {
    throw new Error(`Duplicate figure ID "${fig.id}" in vic-veu.yaml`);
  }
  figuresById.set(fig.id, fig);

  const scenarioKey = `${fig.program}|${fig.audience}|${String(fig.scenario || '').trim().toLowerCase()}`;
  if (scenariosSeen.has(scenarioKey)) {
    throw new Error(
      `Duplicate figure scenario in vic-veu.yaml: "${fig.id}" duplicates "${scenariosSeen.get(scenarioKey)}" (${fig.program} / ${fig.audience} / "${fig.scenario}")`,
    );
  }
  scenariosSeen.set(scenarioKey, fig.id);

  if (!fig.kind || !VALID_KINDS.has(fig.kind)) {
    figuresWithoutKind++;
    throw new Error(
      `Figure "${fig.id}" is missing a valid "kind" (got "${fig.kind}"; expected one of ${[...VALID_KINDS].join(', ')})`,
    );
  }

  const groupArr = figuresByGroup.get(fig.group) ?? [];
  groupArr.push(fig.id);
  figuresByGroup.set(fig.group, groupArr);

  const src = sourcesMap.get(fig.sourceId);
  if (!src) {
    throw new Error(`Figure "${fig.id}" references missing source "${fig.sourceId}"`);
  }
  if (!src.official) {
    throw new Error(`Figure "${fig.id}" references non-official source "${fig.sourceId}"`);
  }

  if (fig.basis === 'estimate') {
    estimateCount++;
    if (!fig.method || typeof fig.method !== 'string' || !fig.method.trim()) {
      throw new Error(`Estimate figure "${fig.id}" is missing required "method"`);
    }
    if (fig.kind !== 'discount') {
      throw new Error(`Estimate figure "${fig.id}" must have kind: "discount" (got "${fig.kind}")`);
    }
    const basedOnIds = Array.isArray(fig.basedOn)
      ? fig.basedOn
      : fig.basedOn
        ? [fig.basedOn]
        : [];
    if (basedOnIds.length === 0) {
      throw new Error(`Estimate figure "${fig.id}" is missing required "basedOn" source reference(s)`);
    }
    for (const bId of basedOnIds) {
      const bSrc = sourcesMap.get(bId);
      if (!bSrc || !bSrc.official) {
        throw new Error(
          `Estimate figure "${fig.id}" basedOn references missing or non-official source "${bId}"`,
        );
      }
    }
  }

  const ageDays = ageDaysMelbourne(fig.checkedOn);
  if (ageDays > maxAgeDays) {
    staleCount++;
    throw new Error(`Figure "${fig.id}" is stale (${ageDays} days old > ${maxAgeDays} days)`);
  }
  if (ageDays < -1) {
    throw new Error(`Figure "${fig.id}" has future checkedOn date (${fig.checkedOn})`);
  }

  if (fig.effectiveTo && !fig.supersededBy) {
    throw new Error(`Figure "${fig.id}" has effectiveTo set without supersededBy`);
  }

  if (fig.expiresOn && fig.status !== 'closed') {
    const expUtc = parseDateUtcMelbourne(fig.expiresOn);
    if (expUtc !== null && todayMelbourneUtc > expUtc) {
      staleCount++;
      throw new Error(
        `Figure "${fig.id}" has passed its expiresOn date (${fig.expiresOn}); remove or update expired content`,
      );
    }
  }
}

for (const fig of figuresList) {
  if (fig.supersededBy && !figuresById.has(fig.supersededBy)) {
    throw new Error(
      `Figure "${fig.id}" has supersededBy="${fig.supersededBy}" which does not exist in vic-veu.yaml`,
    );
  }
}

// Check postcodes.json freshness (45-day rule)
const postcodesPath = path.join(srcDir, 'data/postcodes.json');
if (!fs.existsSync(postcodesPath)) {
  throw new Error('data/postcodes.json is missing; run scripts/build-postcodes.mjs');
}
{
  const pcData = JSON.parse(fs.readFileSync(postcodesPath, 'utf8'));
  if (!pcData.checkedOn) {
    throw new Error('data/postcodes.json is missing checkedOn');
  }
  const pcAge = ageDaysMelbourne(pcData.checkedOn);
  if (pcAge > maxAgeDays) {
    staleCount++;
    throw new Error(`postcodes.json is stale (${pcAge} days old > ${maxAgeDays} days)`);
  }
  if (pcAge < -1) {
    throw new Error(`postcodes.json has future checkedOn date (${pcData.checkedOn})`);
  }
}

// 2a. Check src/data/rule-status.json freshness and banner source freshness
const ruleStatusPath = path.join(srcDir, 'data/rule-status.json');
if (fs.existsSync(ruleStatusPath)) {
  const rsData = JSON.parse(fs.readFileSync(ruleStatusPath, 'utf8'));
  const ew = rsData?.electionWatch;
  if (!ew || !ew.sourceId || !ew.checkedOn) {
    throw new Error('data/rule-status.json is missing electionWatch.sourceId or electionWatch.checkedOn');
  }
  const rsSrc = sourcesMap.get(ew.sourceId);
  if (!rsSrc) {
    throw new Error(`data/rule-status.json references missing source "${ew.sourceId}"`);
  }
  if (!rsSrc.official) {
    throw new Error(`data/rule-status.json references non-official source "${ew.sourceId}"`);
  }
  const ewAge = ageDaysMelbourne(ew.checkedOn);
  if (ewAge > maxAgeDays) {
    throw new Error(`data/rule-status.json checkedOn is stale (${ewAge} days old > ${maxAgeDays} days)`);
  }
  if (ewAge < -1) {
    throw new Error(`data/rule-status.json has future checkedOn date (${ew.checkedOn})`);
  }
  const srcAge = ageDaysMelbourne(rsSrc.checkedOn);
  if (srcAge > maxAgeDays) {
    throw new Error(
      `Banner source "${ew.sourceId}" (content/sources/${ew.sourceId}.yaml) is stale (${srcAge} days old > ${maxAgeDays} days)`,
    );
  }
  if (srcAge < -1) {
    throw new Error(`Banner source "${ew.sourceId}" has future checkedOn date (${rsSrc.checkedOn})`);
  }
}

// 2b. Check src/data/tools/*.json freshness and official sourceId
const toolsDataDir = path.join(srcDir, 'data/tools');
let toolFileCount = 0;
let toolStaleCount = 0;
if (fs.existsSync(toolsDataDir)) {
  const toolFiles = fs.readdirSync(toolsDataDir).filter((f) => f.endsWith('.json'));
  toolFileCount = toolFiles.length;
  for (const tf of toolFiles) {
    const toolPath = path.join(toolsDataDir, tf);
    const toolJson = JSON.parse(fs.readFileSync(toolPath, 'utf8'));
    if (!toolJson.sourceId) {
      throw new Error(`data/tools/${tf} is missing sourceId`);
    }
    const toolSrc = sourcesMap.get(toolJson.sourceId);
    if (!toolSrc) {
      throw new Error(`data/tools/${tf} references missing source "${toolJson.sourceId}"`);
    }
    if (!toolSrc.official) {
      throw new Error(`data/tools/${tf} references non-official source "${toolJson.sourceId}"`);
    }
    if (!toolJson.checkedOn) {
      throw new Error(`data/tools/${tf} is missing checkedOn`);
    }
    const toolAgeDays = Math.floor(
      (now.getTime() - new Date(toolJson.checkedOn).getTime()) / (1000 * 60 * 60 * 24),
    );
    if (toolAgeDays > maxAgeDays) {
      toolStaleCount++;
      throw new Error(`data/tools/${tf} is stale (${toolAgeDays} days old > ${maxAgeDays} days)`);
    }
    if (toolAgeDays < -1) {
      throw new Error(`data/tools/${tf} has future checkedOn date (${toolJson.checkedOn})`);
    }
  }
}

// 3. Scan all files in site/src for raw $ amounts (e.g. $560, $5,530) and stale URLs
function walkFiles(dir, extRegex) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      results.push(...walkFiles(full, extRegex));
    } else if (extRegex.test(e.name)) {
      results.push(full);
    }
  }
  return results;
}

const allSrcFiles = walkFiles(srcDir, /\.(mdx|astro|ts|yaml)$/);
const allowedDollarFiles = new Set([
  path.join(srcDir, 'lib/schema.ts'),
  path.join(srcDir, 'lib/figures.ts'),
]);

let rawAmounts = 0;

for (const file of allSrcFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const rel = path.relative(siteRoot, file);

  for (const badUrl of staleUrls) {
    if (content.includes(badUrl)) {
      throw new Error(`stale source URL "${badUrl}" referenced in ${rel}`);
    }
  }

  if (allowedDollarFiles.has(file)) continue;
  const contentForDollarScan =
    file === figuresPath ? content.replace(/^\s*method:.*$/gm, '') : content;
  const rawMatch = contentForDollarScan.match(/\$\s?[0-9][0-9,]*/);
  if (rawMatch) {
    rawAmounts++;
    throw new Error(
      `Raw dollar amount "${rawMatch[0]}" found in ${rel}. All dollar amounts must come from figures/vic-veu.yaml via <Money> or <FigureTable>.`,
    );
  }
}

// 4. Verify MDX frontmatter `figures`, `reviewBy`, historical figure rule, audience rule (both ways), and largest-figure table rule
let businessOnHousehold = 0;
const mdxFiles = allSrcFiles.filter((f) => f.endsWith('.mdx'));
for (const file of mdxFiles) {
  const rel = path.relative(siteRoot, file);
  const raw = fs.readFileSync(file, 'utf8');
  const fmMatch = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!fmMatch) continue;
  const fm = YAML.parse(fmMatch[1]);
  const body = fmMatch[2];
  const declared = new Set(fm.figures ?? []);

  if (fm.reviewBy) {
    const reviewUtc = parseDateUtcMelbourne(fm.reviewBy);
    if (reviewUtc !== null && todayMelbourneUtc > reviewUtc) {
      staleCount++;
      throw new Error(
        `${rel}: frontmatter reviewBy date (${fm.reviewBy}) has passed; re-check or remove time-limited content`,
      );
    }
  }

  const usedInBody = new Set();

  // Check frontmatter answer for inline <Money id="..." />
  if (typeof fm.answer === 'string') {
    for (const am of fm.answer.matchAll(/<Money\s+([^>]*?)\/?>/g)) {
      const idMatch = am[1].match(/\bid=["']([^"']+)["']/);
      if (!idMatch) continue;
      const id = idMatch[1];
      if (!figuresById.has(id)) {
        throw new Error(`${rel}: answer <Money id="${id}"> does not exist`);
      }
      usedInBody.add(id);
    }
  }

  // Check frontmatter hero contract
  if (declared.size > 0 && fm.hero === undefined) {
    unlabelledHeroes++;
    throw new Error(
      `${rel}: declares figures without an explicit frontmatter "hero" config (use { id, label }, { ids, labels }, or false)`,
    );
  }
  if (fm.hero && fm.hero !== false) {
    if (Array.isArray(fm.hero.ids) || Array.isArray(fm.hero.labels)) {
      if (
        !Array.isArray(fm.hero.ids) ||
        fm.hero.ids.length !== 2 ||
        !Array.isArray(fm.hero.labels) ||
        fm.hero.labels.length !== 2
      ) {
        unlabelledHeroes++;
        throw new Error(`${rel}: MoneyPair hero must define two ids and two labels`);
      }
      for (let i = 0; i < 2; i++) {
        const hid = fm.hero.ids[i];
        const fig = figuresById.get(hid);
        if (!fig) {
          throw new Error(`${rel}: hero figure "${hid}" does not exist`);
        }
        validateHeroLabelString(`${rel} hero[${i}] (${hid})`, fm.hero.labels[i], fig.basis === 'estimate');
        usedInBody.add(hid);
      }
    } else {
      const hid = fm.hero.id;
      const fig = figuresById.get(hid);
      if (!hid || !fig) {
        unlabelledHeroes++;
        throw new Error(`${rel}: hero figure "${hid}" does not exist`);
      }
      validateHeroLabelString(`${rel} hero (${hid})`, fm.hero.label, fig.basis === 'estimate');
      usedInBody.add(hid);
    }
  }

  for (const m of body.matchAll(/<Money\s+([^>]*?)\/?>/g)) {
    const attrs = m[1];
    const idMatch = attrs.match(/\bid=["']([^"']+)["']/);
    if (!idMatch) continue;
    const id = idMatch[1];
    const fig = figuresById.get(id);
    if (!fig) {
      throw new Error(`${rel}: <Money id="${id}"> does not exist`);
    }
    if (/\bvariant=["']block["']/.test(attrs)) {
      const labelMatch = attrs.match(/\blabel=["']([^"']*)["']/);
      validateHeroLabelString(`${rel} <Money id="${id}" variant="block">`, labelMatch?.[1], fig.basis === 'estimate');
    }
    usedInBody.add(id);
  }

  for (const m of body.matchAll(/<FigureTable\s+([\s\S]*?)\/>/g)) {
    const attrs = m[1];
    const groupMatch = attrs.match(/group=["']([^"']+)["']/);
    if (!groupMatch) continue;
    const group = groupMatch[1];
    const groupIds = figuresByGroup.get(group);
    if (!groupIds) {
      throw new Error(`${rel}: <FigureTable group="${group}"> does not exist`);
    }

    const rowsMatch = attrs.match(/rows=\{\[([\s\S]*?)\]\}/);
    if (rowsMatch) {
      const rowIds = [...rowsMatch[1].matchAll(/["']([^"']+)["']/g)].map((x) => x[1]);
      for (const id of rowIds) {
        if (!figuresById.has(id)) {
          throw new Error(`${rel}: <FigureTable> row "${id}" does not exist`);
        }
        usedInBody.add(id);
      }
    } else {
      for (const id of groupIds) {
        usedInBody.add(id);
      }
    }
  }

  for (const id of usedInBody) {
    if (!declared.has(id)) {
      throw new Error(
        `${rel}: figure "${id}" is used in body (<Money>/<FigureTable>) but missing from frontmatter figures list.`,
      );
    }
  }

  // Historical rule & business audience rule across all declared/used figures on this page
  const allPageFigures = new Set([...declared, ...usedInBody]);
  for (const id of allPageFigures) {
    const fig = figuresById.get(id);
    if (!fig) {
      throw new Error(`${rel}: frontmatter figure "${id}" does not exist in vic-veu.yaml`);
    }
    if (fig.effectiveTo) {
      const effTo = new Date(fig.effectiveTo);
      if (effTo.getTime() < now.getTime()) {
        if (!fig.supersededBy || !allPageFigures.has(fig.supersededBy)) {
          throw new Error(
            `${rel}: uses historical figure without its replacement ("${id}" requires "${fig.supersededBy}" on the same page).`,
          );
        }
      }
    }
    if (
      fig.audience === 'business' &&
      fm.navGroup !== 'business' &&
      fm.slug !== 'veu-minimum-co-payment' &&
      fm.slug !== 'home'
    ) {
      businessOnHousehold++;
      throw new Error(
        `${rel}: business figure "${id}" is only allowed on pages with navGroup: business or /victoria/veu-minimum-co-payment/.`,
      );
    }
    if (fig.audience === 'household' && fm.navGroup === 'business') {
      throw new Error(
        `${rel}: household-only figure "${id}" is not allowed on a business page (navGroup: business).`,
      );
    }
  }

  // Largest business ducted figure (56 kW) must never appear as a hero/block figure without the full size table
  const heroIds =
    fm.hero && fm.hero !== false
      ? Array.isArray(fm.hero.ids)
        ? fm.hero.ids
        : fm.hero.id
          ? [fm.hero.id]
          : []
      : [];
  const block56kwInBody = /<Money\b[^>]*\bid=["']vic-veu-biz-rcac-ducted-gas-56kw["'][^>]*\bvariant=["']block["']|<Money\b[^>]*\bvariant=["']block["'][^>]*\bid=["']vic-veu-biz-rcac-ducted-gas-56kw["']/.test(
    body,
  );
  if (heroIds.includes('vic-veu-biz-rcac-ducted-gas-56kw') || block56kwInBody) {
    const hasBizHeatingTable = /<FigureTable\b[^>]*\bgroup=["']vic-veu-biz-heating["'][^>]*\/>/.test(
      body,
    );
    const requiredDuctedSizes = [
      'vic-veu-biz-rcac-ducted-gas-16kw',
      'vic-veu-biz-rcac-ducted-gas-25kw',
      'vic-veu-biz-rcac-ducted-gas-32kw',
      'vic-veu-biz-rcac-ducted-gas-56kw',
    ];
    const hasAllDuctedSizes = requiredDuctedSizes.every((sid) => usedInBody.has(sid));
    if (!hasBizHeatingTable || !hasAllDuctedSizes) {
      throw new Error(
        `${rel}: largest business ducted figure "vic-veu-biz-rcac-ducted-gas-56kw" cannot be shown as a hero without the full ducted size table (<FigureTable group="vic-veu-biz-heating"> with 16/25/32/56 kW rows).`,
      );
    }
  }
}

function extractBalancedElementsWithAttr(html, tagName, attrRegex) {
  const openRe = new RegExp(`<${tagName}\\b[^>]*>`, 'gi');
  const extracted = [];
  let out = '';
  let cursor = 0;

  while (cursor < html.length) {
    openRe.lastIndex = cursor;
    const m = openRe.exec(html);
    if (!m) {
      out += html.slice(cursor);
      break;
    }
    const start = m.index;
    const openTag = m[0];
    if (!attrRegex.test(openTag)) {
      out += html.slice(cursor, start + openTag.length);
      cursor = start + openTag.length;
      continue;
    }

    out += html.slice(cursor, start);
    let depth = 1;
    let pos = start + openTag.length;
    const tokenRe = new RegExp(`<\\/?${tagName}\\b[^>]*>`, 'gi');
    while (depth > 0 && pos < html.length) {
      tokenRe.lastIndex = pos;
      const tm = tokenRe.exec(html);
      if (!tm) {
        pos = html.length;
        break;
      }
      if (tm[0].startsWith('</')) {
        depth--;
      } else if (!tm[0].endsWith('/>')) {
        depth++;
      }
      pos = tm.index + tm[0].length;
    }
    extracted.push({ openTag, fullHtml: html.slice(start, pos) });
    cursor = pos;
  }

  return { stripped: out, extracted };
}

// 5. Post-build HTML check (if dist exists): check JSON-LD for $ amounts and text outside data-figure
let schemaAmounts = 0;
if (fs.existsSync(distDir)) {
  const htmlFiles = walkFiles(distDir, /\.html$/);
  for (const htmlFile of htmlFiles) {
    const rel = path.relative(siteRoot, htmlFile);
    const html = fs.readFileSync(htmlFile, 'utf8');

    // Check JSON-LD blocks for currency amounts
    for (const m of html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
      const jsonText = m[1];
      const match = jsonText.match(/\$\s?\d/);
      if (match) {
        schemaAmounts++;
        throw new Error(`Currency amount "${match[0]}" found in JSON-LD schema in ${rel}`);
      }
    }

    // Strip script/style tags and elements carrying data-figure, then check for stray $ amounts
    let stripped = html
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '');

    // Inspect [data-answer] hero blocks specifically for single non-discount hero rule
    const answerSecMatch = html.match(/<section\b[^>]*\bdata-answer\b[^>]*>([\s\S]*?)<\/section>/i);
    if (answerSecMatch) {
      const answerBlocks = extractBalancedElementsWithAttr(
        answerSecMatch[1],
        'figure',
        /\bdata-money-block\b/i,
      ).extracted;
      if (answerBlocks.length === 1) {
        const onlyHero = answerBlocks[0];
        const kindAttrMatch = onlyHero.openTag.match(/\bdata-kind=["']([^"']*)["']/i);
        const heroKind = kindAttrMatch?.[1] ?? '';
        const figCapMatch = onlyHero.fullHtml.match(
          /<figcaption\b[^>]*\bdata-money-label\b[^>]*>([\s\S]*?)<\/figcaption>/i,
        );
        const capText = decodeHtmlEntities((figCapMatch ? figCapMatch[1] : '').replace(/<[^>]+>/g, '')).trim();
        const kindSpanMatch = onlyHero.fullHtml.match(
          /<span\b[^>]*\bdata-money-kind\b[^>]*>([\s\S]*?)<\/span>/i,
        );
        const kindText = decodeHtmlEntities((kindSpanMatch ? kindSpanMatch[1] : '').replace(/<[^>]+>/g, '')).trim();

        if (heroKind === 'payment' || heroKind === 'threshold' || heroKind === 'rate') {
          if (!kindText || kindText !== KIND_TAGS[heroKind]) {
            unlabelledHeroes++;
            throw new Error(
              `${rel}: single ${heroKind} hero is missing visible kind tag "${KIND_TAGS[heroKind]}"`,
            );
          }
          const saysWhatItIs =
            (heroKind === 'payment' && /\b(minimum|pay|co-payment|contribution)\b/i.test(capText)) ||
            (heroKind === 'threshold' && /\b(cap|limit|threshold|maximum|above|under)\b/i.test(capText)) ||
            (heroKind === 'rate' && /\b(rate|price|share|percent|not a discount)\b/i.test(capText));
          if (!saysWhatItIs) {
            unlabelledHeroes++;
            throw new Error(
              `${rel}: single ${heroKind} hero label "${capText}" must explicitly state that it is a ${heroKind}`,
            );
          }
        }
      }
    }

    // Verify every [data-money-block] across built HTML
    const allMoneyBlocks = extractBalancedElementsWithAttr(
      stripped,
      'figure',
      /\bdata-money-block\b/i,
    ).extracted;
    for (const blk of allMoneyBlocks) {
      const kindMatch = blk.openTag.match(/\bdata-kind=["']([^"']*)["']/i);
      if (!kindMatch || !VALID_KINDS.has(kindMatch[1])) {
        figuresWithoutKind++;
        throw new Error(`${rel}: [data-money-block] is missing a valid data-kind attribute`);
      }
      const capMatch = blk.fullHtml.match(
        /<figcaption\b[^>]*\bdata-money-label\b[^>]*>([\s\S]*?)<\/figcaption>/i,
      );
      if (!capMatch) {
        unlabelledHeroes++;
        throw new Error(`${rel}: [data-money-block] is missing <figcaption data-money-label>`);
      }
      const capText = decodeHtmlEntities(capMatch[1].replace(/<[^>]+>/g, '')).trim();
      validateHeroLabelString(`${rel} [data-money-block]`, capText);

      const kindSpanMatch = blk.fullHtml.match(
        /<span\b[^>]*\bdata-money-kind\b[^>]*>([\s\S]*?)<\/span>/i,
      );
      const renderedKindTag = decodeHtmlEntities(
        (kindSpanMatch ? kindSpanMatch[1] : '').replace(/<[^>]+>/g, ''),
      ).trim();
      if (renderedKindTag !== KIND_TAGS[kindMatch[1]]) {
        unlabelledHeroes++;
        throw new Error(
          `${rel}: [data-money-block] expected visible kind tag "${KIND_TAGS[kindMatch[1]]}", got "${renderedKindTag}"`,
        );
      }
    }

    // Verify rendered estimate figures and strip balanced data-figure elements
    const trRes = extractBalancedElementsWithAttr(stripped, 'tr', /\bdata-figure=["'][^"']+["']/i);
    stripped = trRes.stripped;
    const spanRes = extractBalancedElementsWithAttr(stripped, 'span', /\bdata-figure=["'][^"']+["']/i);
    stripped = spanRes.stripped;
    const figRes = extractBalancedElementsWithAttr(stripped, 'figure', /\bdata-figure=["'][^"']+["']/i);
    stripped = figRes.stripped;

    for (const elem of [...trRes.extracted, ...spanRes.extracted, ...figRes.extracted]) {
      const idMatch = elem.openTag.match(/\bdata-figure=["']([^"']+)["']/i);
      if (!idMatch) continue;
      const fig = figuresById.get(idMatch[1]);
      if (fig && fig.basis === 'estimate') {
        if (!elem.fullHtml.includes('(our estimate)')) {
          throw new Error(
            `Rendered estimate figure "${fig.id}" is missing "(our estimate)" label in ${rel}`,
          );
        }
        if (/\bmoney-block\b/.test(elem.openTag)) {
          const lblMatch = elem.openTag.match(/\bdata-money-label=["']([^"']*)["']/i);
          if (!lblMatch || !/\bestimate\b/i.test(lblMatch[1])) {
            unlabelledHeroes++;
            throw new Error(
              `Estimate hero "${fig.id}" is missing a label containing "estimate" in ${rel}`,
            );
          }
          if (!elem.fullHtml.includes('Our calculation from VEU Specifications')) {
            throw new Error(
              `Estimate hero "${fig.id}" is missing the Part 48 calculation note in ${rel}`,
            );
          }
        }
      }
    }

    stripped = stripped.replace(
      /<[a-z0-9]+[^>]*\bdata-figure=["'][^"']+["'][^>]*>[\s\S]*?<\/[a-z0-9]+>/gi,
      '',
    );

    // Remove HTML tags to inspect visible text + check title/meta description attributes
    const titleMeta = [
      ...html.matchAll(/<title>([\s\S]*?)<\/title>/gi),
      ...html.matchAll(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/gi),
    ]
      .map((x) => x[1])
      .join(' ');
    const metaDollar = titleMeta.match(/\$\s?\d/);
    if (metaDollar) {
      rawAmounts++;
      throw new Error(`Raw dollar amount "${metaDollar[0]}" found in title/meta of ${rel}`);
    }

    for (const rbm of html.matchAll(/\bdata-review-by=["'](\d{4}-\d{2}-\d{2})["']/gi)) {
      const rbUtc = parseDateUtcMelbourne(rbm[1]);
      if (rbUtc !== null && todayMelbourneUtc > rbUtc) {
        staleCount++;
        throw new Error(
          `${rel}: dated news item [data-review-by="${rbm[1]}"] has passed its reviewBy date; remove or update it`,
        );
      }
    }

    const textOnly = stripped.replace(/<[^>]+>/g, ' ');
    const strayDollar = textOnly.match(/\$\s?\d[\d,]*/);
    if (strayDollar) {
      rawAmounts++;
      throw new Error(`Raw dollar amount "${strayDollar[0]}" outside data-figure in ${rel}`);
    }
  }
}

console.log(
  `check-figures: ${figuresById.size} figures, ${staleCount} stale, ${rawAmounts} raw amounts, ${schemaAmounts} schema amounts, ${unlabelledHeroes} unlabelled heroes, ${figuresWithoutKind} figures without kind, ${businessOnHousehold} business figures on household pages, ${estimateCount} estimates, every estimate labelled`,
);
console.log(
  `tool data: ${toolFileCount} ${toolFileCount === 1 ? 'file' : 'files'}, ${toolStaleCount} stale`,
);
