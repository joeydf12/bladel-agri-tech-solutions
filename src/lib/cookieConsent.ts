export type ConsentStatus = 'accepted' | 'declined';

const STORAGE_KEY = 'cookie-consent';
export const CONSENT_EVENT = 'cookie-consent-changed';

export const getConsent = (): ConsentStatus | null => {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem(STORAGE_KEY) as ConsentStatus | null;
};

export const setConsent = (status: ConsentStatus) => {
  window.localStorage.setItem(STORAGE_KEY, status);
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: status }));
};
