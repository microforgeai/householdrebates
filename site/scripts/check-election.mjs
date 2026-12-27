import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(__dirname, '..');

const VALID_OUTCOMES = new Set(['pending', 'kept', 'under-review', 'mixed']);
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const MIN_VERIFIED_ON = '2026-11-30';
const MIN_SOURCE_CHECKED_ON = '2026-11-29';

export function sha256(str) {
  return crypto.createHash('sha256').update(str, 'utf8').digest('hex');
}

export function loadSourcesMap(sourcesDir = path.join(siteRoot, 'src/content/sources')) {
  const map = new Map();
  for (const file of fs.readdirSync(sourcesDir)) {
    if (!file.endsWith('.yaml') && !file.endsWith('.yml')) continue;
    const id = file.replace(/\.ya?ml$/, '');
    const parsed = YAML.parse(fs.readFileSync(path.join(sourcesDir, file), 'utf8'));
    map.set(id, parsed);
  }
  return map;
}

export function validateElectionKit({ ruleStatus, electionCopy, sourcesMap }) {
  const errors = [];
  const ew = ruleStatus?.electionWatch;
  if (!ew || typeof ew !== 'object') {
    errors.push('rule-status.json is missing electionWatch');
    return errors;
  }

  const outcome = ew.outcome;
  if (!VALID_OUTCOMES.has(outcome)) {
    errors.push(`rule-status.json electionWatch.outcome must be pending|kept|under-review (got "${outcome}")`);
    return errors;
  }

  const surfaceEntries = Object.entries(electionCopy ?? {});
  if (surfaceEntries.length === 0) {
    errors.push('election-copy.json has no surfaces');
    return errors;
  }

  for (const [id, surface] of surfaceEntries) {
    for (const key of ['pending', 'kept', 'under-review']) {
      if (typeof surface?.[key] !== 'string' || surface[key].trim().length === 0) {
        errors.push(`election-copy.json "${id}" is missing non-empty "${key}" text`);
      }
    }
    if (typeof surface?.pending === 'string') {
      const actualHash = sha256(surface.pending);
      if (surface.pendingSha256 !== actualHash) {
        errors.push(
          `election-copy.json "${id}" pendingSha256 mismatch (expected ${surface.pendingSha256}, actual ${actualHash})`,
        );
      }
    }
    const sourceGroups = surface?.sourceIds;
    if (!sourceGroups || typeof sourceGroups !== 'object') {
      errors.push(`election-copy.json "${id}" is missing sourceIds`);
    } else {
      for (const key of ['pending', 'kept', 'under-review']) {
        if (!Array.isArray(sourceGroups[key]) || sourceGroups[key].length === 0) {
          errors.push(`election-copy.json "${id}" sourceIds.${key} must be a non-empty array`);
        } else {
          for (const sid of sourceGroups[key]) {
            if (!sourcesMap.has(sid)) {
              errors.push(`election-copy.json "${id}" sourceIds.${key} references unknown source "${sid}"`);
            }
          }
        }
      }
    }
  }

  if (outcome !== 'pending' && outcome !== 'mixed') {
    if (typeof ew.verifiedOn !== 'string' || !ISO_DATE_RE.test(ew.verifiedOn)) {
      errors.push(`electionWatch.verifiedOn must be YYYY-MM-DD when outcome="${outcome}"`);
    } else if (ew.verifiedOn < MIN_VERIFIED_ON) {
      errors.push(
        `electionWatch.verifiedOn (${ew.verifiedOn}) must be on or after ${MIN_VERIFIED_ON} when outcome="${outcome}"`,
      );
    }
    if (typeof ew.verifiedBy !== 'string' || ew.verifiedBy.trim().length === 0 || /<<|>>/.test(ew.verifiedBy)) {
      errors.push(`electionWatch.verifiedBy must be set (and not a placeholder) when outcome="${outcome}"`);
    }

    for (const [id, surface] of surfaceEntries) {
      const selectedText = surface?.[outcome] ?? '';
      if (/<<[^>]*>>|<<|>>/.test(selectedText)) {
        errors.push(`election-copy.json "${id}" selected variant "${outcome}" still contains a <<...>> placeholder`);
      }
      const sids = surface?.sourceIds?.[outcome] ?? [];
      for (const sid of sids) {
        const src = sourcesMap.get(sid);
        const checkedIso =
          src?.checkedOn instanceof Date
            ? src.checkedOn.toISOString().slice(0, 10)
            : String(src?.checkedOn ?? '').slice(0, 10);
        if (!ISO_DATE_RE.test(checkedIso) || checkedIso < MIN_SOURCE_CHECKED_ON) {
          errors.push(
            `Source "${sid}" used by "${id}" (${outcome}) has checkedOn="${checkedIso}", must be >= ${MIN_SOURCE_CHECKED_ON}`,
          );
        }
      }
    }
  }

  return errors;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const ruleStatus = JSON.parse(
    fs.readFileSync(path.join(siteRoot, 'src/data/rule-status.json'), 'utf8'),
  );
  const electionCopy = JSON.parse(
    fs.readFileSync(path.join(siteRoot, 'src/data/election-copy.json'), 'utf8'),
  );
  const sourcesMap = loadSourcesMap();
  const errors = validateElectionKit({ ruleStatus, electionCopy, sourcesMap });
  if (errors.length > 0) {
    console.error(`check-election FAILED (${errors.length} error(s)):`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(
    `check-election: OK (outcome=${ruleStatus.electionWatch.outcome}, ${Object.keys(electionCopy).length} surfaces verified).`,
  );
}
