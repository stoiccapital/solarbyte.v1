export const WAITLIST_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSf4IbAROzgmjtZOID1tKJJsLK0VI2t3SBGxQMeyulHMeATmlQ/viewform?usp=publish-editor';

export const STRIPE_CHECKOUT_URL_DE = 'https://buy.stripe.com/6oU5kF6IWg3X2oceBsgIo00';
export const STRIPE_CHECKOUT_URL_EN = 'https://buy.stripe.com/6oU14p1oCeZT9QE50SgIo01';

export function getPrimaryCtaUrl(locale: 'de' | 'en' = 'de'): string {
  return locale === 'en' ? STRIPE_CHECKOUT_URL_EN : STRIPE_CHECKOUT_URL_DE;
}

export function isWaitlistLabel(label: string): boolean {
  const normalized = label.trim().toLowerCase();
  return normalized === 'join waitlist' || normalized === 'warteliste beitreten';
}

export function isPrimaryCtaLabel(label: string): boolean {
  const normalized = label.trim().toLowerCase();
  return (
    normalized === 'get started' ||
    normalized === 'jetzt loslegen' ||
    normalized === 'jetzt kaufen' ||
    normalized === 'jetzt starten' ||
    normalized === 'loslegen'
  );
}
