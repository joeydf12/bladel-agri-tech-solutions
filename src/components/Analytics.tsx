import { useEffect } from 'react';
import { CONSENT_EVENT, getConsent, type ConsentStatus } from '@/lib/cookieConsent';

const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;

const loadGoogleAnalytics = () => {
  if (!GA_MEASUREMENT_ID || document.getElementById('ga4-script')) return;

  const script = document.createElement('script');
  script.id = 'ga4-script';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  // gtag.js verwerkt alleen het arguments-object, geen gewone array.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function gtag(..._args: any[]) {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  }
  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID);
};

// Laadt Google Analytics alleen als er een measurement ID is ingesteld (.env: VITE_GA_MEASUREMENT_ID)
// EN de bezoeker toestemming heeft gegeven via de cookiebanner.
const Analytics = () => {
  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;

    if (getConsent() === 'accepted') {
      loadGoogleAnalytics();
    }

    const handleConsentChange = (e: Event) => {
      const status = (e as CustomEvent<ConsentStatus>).detail;
      if (status === 'accepted') loadGoogleAnalytics();
    };

    window.addEventListener(CONSENT_EVENT, handleConsentChange);
    return () => window.removeEventListener(CONSENT_EVENT, handleConsentChange);
  }, []);

  return null;
};

export default Analytics;

declare global {
  interface Window {
    dataLayer: unknown[];
  }
}
