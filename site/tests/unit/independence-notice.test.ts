import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
  INDEPENDENCE_NOTICE_PAYMENT_LEADS_OFF,
  INDEPENDENCE_NOTICE_PAYMENT_LEADS_ON,
  getIndependenceNoticePaymentSentence,
  getIndependenceNoticeText,
} from '../../src/lib/independence-notice';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(__dirname, '../..');

describe('IndependenceNotice wording (Prompt 45)', () => {
  it('returns the exact reviewed present-tense wording when leads are enabled', () => {
    expect(getIndependenceNoticePaymentSentence(true)).toBe(
      'Installers pay us for enquiries, and we only show installers who pay us, not every installer in your area.',
    );
    expect(getIndependenceNoticePaymentSentence(true)).toBe(INDEPENDENCE_NOTICE_PAYMENT_LEADS_ON);
    expect(getIndependenceNoticeText(true)).toBe(
      "Not a government website. Independent guide run by Agenor Services Pty Ltd (ABN 29 644 447 263).Installers pay us for enquiries, and we only show installers who pay us, not every installer in your area. How we're paid.",
    );
  });

  it('returns the exact leads-off Option B wording when leads are disabled (default)', () => {
    expect(getIndependenceNoticePaymentSentence(false)).toBe(
      "Quote service not open yet, so no installer pays us. When it opens, installers will pay us for enquiries and we'll only show those who pay us.",
    );
    expect(getIndependenceNoticePaymentSentence(false)).toBe(INDEPENDENCE_NOTICE_PAYMENT_LEADS_OFF);
    expect(getIndependenceNoticeText(false)).toBe(
      "Not a government website. Independent guide run by Agenor Services Pty Ltd (ABN 29 644 447 263).Quote service not open yet, so no installer pays us. When it opens, installers will pay us for enquiries and we'll only show those who pay us. How we're paid.",
    );
    // Default flag in test env has PUBLIC_LEADS_ENABLED unset/false
    expect(getIndependenceNoticePaymentSentence()).toBe(INDEPENDENCE_NOTICE_PAYMENT_LEADS_OFF);
  });

  it('wires IndependenceNotice.astro to SITE.flags.leadsEnabled and preserves required landmark and link', () => {
    const astroSource = fs.readFileSync(
      path.join(siteRoot, 'src/components/IndependenceNotice.astro'),
      'utf8',
    );
    expect(astroSource).toContain('SITE.flags.leadsEnabled');
    expect(astroSource).toContain('getIndependenceNoticePaymentSentence(leadsEnabled)');
    expect(astroSource).toContain('aria-label="Independence disclosure"');
    expect(astroSource).toContain('href="/about/#how-we-are-paid"');
    expect(astroSource).toContain(
      '<strong>Not a government website.</strong> Independent guide run by {SITE.publisher.legalName} (ABN {SITE.publisher.abn}).',
    );
  });
});
