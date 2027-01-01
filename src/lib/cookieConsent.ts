export type ConsentStatus = 'accepted' | 'declined';

const STORAGE_KEY = 'cookie-consent';
export const CONSENT_EVENT = 'cookie-consent-changed';

export const getConsent = (): ConsentStatus | null => {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(STORAGE_KEY) as ConsentStatus | null;
  } catch {
    return null;
  }
};

export const setConsent = (status: ConsentStatus) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, status);
  } catch {
    // Opslag geblokkeerd: de keuze geldt dan alleen voor dit bezoek.
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: status }));
};
