import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { getConsent, setConsent } from '@/lib/cookieConsent';

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(getConsent() === null);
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
      className="fixed bottom-0 inset-x-0 z-[100] bg-agri-green text-white shadow-2xl border-t-4 border-agri-red"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 md:py-5 flex flex-col md:flex-row items-center gap-3 md:gap-4">
        <p className="text-xs md:text-base flex-1 text-center md:text-left">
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
            className="bg-transparent border-white text-white hover:bg-white hover:text-agri-green"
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
