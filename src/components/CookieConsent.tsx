import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { getConsent, setConsent } from '@/lib/cookieConsent';

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Zonder statistieken zijn er geen keuzecookies en is een melding niet nodig.
    setVisible(Boolean(import.meta.env.VITE_GA_MEASUREMENT_ID) && getConsent() === null);
  }, []);

  if (!visible) return null;

  const handleChoice = (accepted: boolean) => {
    setConsent(accepted ? 'accepted' : 'declined');
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Cookiemelding"
      className="fixed bottom-3 inset-x-3 md:left-auto md:max-w-md z-[100] rounded-2xl bg-ink text-white shadow-2xl"
    >
      <div className="p-4 flex flex-col gap-3">
        <p className="text-sm">
          Wij gebruiken alleen cookies die nodig zijn om de website te laten werken, en optioneel
          analytische cookies om te zien hoe de site gebruikt wordt. Lees meer in ons{' '}
          <Link to="/privacybeleid" className="underline font-semibold">
            privacybeleid
          </Link>
          .
        </p>
        <div className="flex gap-3 flex-shrink-0">
          <Button
            variant="outline"
            className="bg-transparent border-white text-white hover:bg-white hover:text-ink"
            onClick={() => handleChoice(false)}
          >
            Weigeren
          </Button>
          <Button
            className="bg-agri-red hover:bg-red-700 text-white"
            onClick={() => handleChoice(true)}
          >
            Accepteren
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
