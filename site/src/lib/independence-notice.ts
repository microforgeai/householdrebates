import { SITE } from '../data/site';

export const INDEPENDENCE_NOTICE_PAYMENT_LEADS_ON =
  'Installers pay us for enquiries, and we only show installers who pay us, not every installer in your area.';

export const INDEPENDENCE_NOTICE_PAYMENT_LEADS_OFF =
  "Quote service not open yet, so no installer pays us. When it opens, installers will pay us for enquiries and we'll only show those who pay us.";

export function getIndependenceNoticePaymentSentence(
  leadsEnabled: boolean = SITE.flags.leadsEnabled,
): string {
  return leadsEnabled
    ? INDEPENDENCE_NOTICE_PAYMENT_LEADS_ON
    : INDEPENDENCE_NOTICE_PAYMENT_LEADS_OFF;
}

export function getIndependenceNoticeText(
  leadsEnabled: boolean = SITE.flags.leadsEnabled,
): string {
  const lead = `Not a government website. Independent guide run by ${SITE.publisher.legalName} (ABN ${SITE.publisher.abn}).`;
  const payment = getIndependenceNoticePaymentSentence(leadsEnabled);
  return `${lead}${payment} How we're paid.`;
}
