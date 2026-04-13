export const WAITLIST_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSf4IbAROzgmjtZOID1tKJJsLK0VI2t3SBGxQMeyulHMeATmlQ/viewform?usp=publish-editor';

export function isWaitlistLabel(label: string): boolean {
  const normalized = label.trim().toLowerCase();
  return normalized === 'join waitlist' || normalized === 'warteliste beitreten';
}
