import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../../..');
const casesPath = path.join(repoRoot, 'docs/review/2026-11-16/live-checker-tests-2026-11-16.json');

interface LiveCase {
  url?: string;
  text?: string;
}

const rawCases = JSON.parse(fs.readFileSync(casesPath, 'utf8')) as Record<string, LiveCase>;
const CASES = Object.entries(rawCases).filter(
  ([id, c]) => !id.startsWith('_') && typeof c.url === 'string' && c.url.includes('#a='),
);

function normLines(text: string): string[] {
  return text
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trim().replace(/Checked \d{1,2} [A-Z][a-z]{2} 20\d\d/g, 'Checked <DATE>'))
    .filter((l) => l.length > 0);
}

function lineMultisetDiff(expected: string[], actual: string[]): { removed: string[]; added: string[] } {
  const counts = new Map<string, number>();
  for (const line of expected) counts.set(line, (counts.get(line) ?? 0) + 1);

  const added: string[] = [];
  for (const line of actual) {
    const n = counts.get(line) ?? 0;
    if (n > 0) {
      counts.set(line, n - 1);
    } else {
      added.push(line);
    }
  }

  const removed: string[] = [];
  for (const [line, n] of counts.entries()) {
    for (let i = 0; i < n; i++) removed.push(line);
  }
  return { removed, added };
}

const RD2_DUPLICATE_NOTE =
  "Homes with open-flued or flueless gas heaters, or an indoor open-flued water heater, can't get the weather sealing discount (carbon monoxide risk). The provider checks your appliances first.";

// Prompt 51 Part D: residential non-landlord results link to /victoria/concession-card-holders/
const P51_CONCESSIONS_LINK = 'Victorian energy concessions for card holders';

const EXPECTED_DIFFS: Record<string, { removed: string[]; added: string[] }> = {
  T1_3427_guri: { removed: [], added: [P51_CONCESSIONS_LINK] },
  T2a_3437_gisborne_insul: { removed: [], added: [P51_CONCESSIONS_LINK] },
  T2b_3438_newgisborne_insul: { removed: [], added: [P51_CONCESSIONS_LINK] },
  // Part D (IB-8 C4): RD-2 duplicate note removed from RD-1
  T3_3029_tarneit_new: {
    removed: [RD2_DUPLICATE_NOTE],
    added: [P51_CONCESSIONS_LINK],
  },
  // Part C (IB-8 C2): combined VEU + Solar Homes hot water figures omitted when no VEU HW line is Likely
  T4_3515_solstice: {
    removed: [
      'Combined VEU discount and Solar Homes hot water rebate (eligible standard product)',
      'Indicative discount (the provider confirms)',
      'up to $1,560',
      'Checked on 13 Nov 2026 · Energy Victoria (DEECA) ↗',
      'Combined VEU discount and Solar Homes hot water rebate (with eligible locally made product)',
      'Indicative discount (the provider confirms)',
      'up to $1,960',
      'Checked on 13 Nov 2026 · Energy Victoria (DEECA) ↗',
    ],
    added: [P51_CONCESSIONS_LINK],
  },
  // Part D (IB-8 C1 + C4): RD-1 status Likely -> Possibly, and RD-2 duplicate note removed from RD-1
  X_RD_other: {
    removed: ['Likely', RD2_DUPLICATE_NOTE],
    added: ['Possibly', P51_CONCESSIONS_LINK],
  },
  // Part D (IB-8 C4): RD-2 duplicate note removed from RD-1
  X_RD_house_gasheater: {
    removed: [RD2_DUPLICATE_NOTE],
    added: [P51_CONCESSIONS_LINK],
  },
  // Part D (IB-8 C4): RD-2 duplicate note removed from RD-1 (H1 not asked -> RD-2 fires)
  X_RD_apartment: {
    removed: [RD2_DUPLICATE_NOTE],
    added: [P51_CONCESSIONS_LINK],
  },
  X_insul_metro_3000: { removed: [], added: [P51_CONCESSIONS_LINK] },
  X_insul_bendigo_3550: { removed: [], added: [P51_CONCESSIONS_LINK] },
  X_insul_geelong_3220: { removed: [], added: [P51_CONCESSIONS_LINK] },
  X_insul_mildura_3500: { removed: [], added: [P51_CONCESSIONS_LINK] },
  // Part D (IB-8 C3): RH-3 adds per-unit single-split co-payment figure alongside multi-split co-payment
  X_multisplit_10kw: {
    removed: [],
    added: [
      'Single non-ducted split system, below 10 kW',
      'Minimum you pay',
      'at least $200 (including GST)',
      'Checked on 14 Nov 2026 · Department of Energy, Environment and Climate Action (DEECA) ↗',
    ],
  },
};

test.describe('Prompt 46 Part E — 16 live checker regression cases', () => {
  test('all 16 cases match stored baseline except intended Parts C and D diffs', async ({
    browser,
  }) => {
    expect(CASES).toHaveLength(16);

    for (const [id, c] of CASES) {
      const ctx = await browser.newContext();
      const page = await ctx.newPage();
      const u = new URL(c.url!);
      await page.goto(`${u.pathname}${u.hash}`);
      await expect(page.locator('[data-checker-result]')).toBeVisible();

      const actualText = await page.locator('[data-checker-result]').innerText();
      const diff = lineMultisetDiff(normLines(c.text ?? ''), normLines(actualText));
      const expected = EXPECTED_DIFFS[id] ?? { removed: [], added: [] };

      expect(
        { removed: [...diff.removed].sort(), added: [...diff.added].sort() },
        `Case ${id} diff mismatch`,
      ).toEqual({
        removed: [...expected.removed].sort(),
        added: [...expected.added].sort(),
      });

      await ctx.close();
    }
  });
});
