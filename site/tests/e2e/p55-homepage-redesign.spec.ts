import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const EXPECTED_PIN_GUIDES = [
  { key: 'split', href: '/victoria/air-conditioner-rebate/' },
  { key: 'hotwater', href: '/victoria/heat-pump-rebate/' },
  { key: 'insulation', href: '/victoria/ceiling-insulation-rebate/' },
  { key: 'draught', href: '/victoria/draught-proofing-rebate/' },
  { key: 'induction', href: '/victoria/gas-cooktop-to-induction/' },
  { key: 'solar', href: '/victoria/solar-panel-rebate/' },
  { key: 'battery', href: '/victoria/battery-rebate/' },
  { key: 'business', href: '/victoria/business-energy-upgrades/' },
];

test.describe('Prompt 55 — Homepage redesign (zero-JS house, grouped rows, axe)', () => {
  test('8 cutaway house pins are selectable by keyboard with JS disabled and each panel links to its guide', async ({
    browser,
  }) => {
    const ctx = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      javaScriptEnabled: false,
    });
    const page = await ctx.newPage();
    await page.goto('/');

    const radios = page.locator('.p55-pin-radio');
    await expect(radios).toHaveCount(8);

    // Default first pin panel visible
    await expect(page.locator('[data-pin-panel="split"]')).toBeVisible();

    // Navigate through all 8 pins with ArrowRight / clicking radio labels with JS disabled
    for (let i = 0; i < EXPECTED_PIN_GUIDES.length; i++) {
      const { key, href } = EXPECTED_PIN_GUIDES[i];
      if (i > 0) {
        await page.locator(`#p55-pin-${EXPECTED_PIN_GUIDES[i - 1].key}`).focus();
        await page.keyboard.press('ArrowRight');
      }
      const panel = page.locator(`[data-pin-panel="${key}"]`);
      await expect(panel).toBeVisible();
      await expect(panel.locator('a.p55-readout__link')).toHaveAttribute('href', href);
    }

    // Postcode form works without JS via GET /victoria/eligibility-checker/?pc=3000
    await page.locator('#home-postcode-input').fill('3000');
    await page.locator('.p55-postcode-form__btn').click();
    await expect(page).toHaveURL(/\/victoria\/eligibility-checker\/\?pc=3000/);

    await ctx.close();
  });

  test('passes axe in light and dark mode at 375x812 and 1280x800 with zero horizontal overflow', async ({
    browser,
  }) => {
    for (const scheme of ['light', 'dark'] as const) {
      for (const vp of [
        { width: 375, height: 812 },
        { width: 1280, height: 800 },
      ]) {
        const ctx = await browser.newContext({ viewport: vp, colorScheme: scheme });
        const page = await ctx.newPage();
        await page.goto('/');

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
        );
        expect(overflow, `overflow at ${scheme} ${vp.width}x${vp.height}`).toBe(false);

        const axe = await new AxeBuilder({ page }).analyze();
        expect(
          axe.violations,
          `axe violations at ${scheme} ${vp.width}x${vp.height}: ${JSON.stringify(axe.violations.map((v) => v.id))}`,
        ).toEqual([]);

        await ctx.close();
      }
    }
  });
});
