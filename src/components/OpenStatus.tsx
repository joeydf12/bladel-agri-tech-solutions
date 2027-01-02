import { isHolidayToday, isOpenNow } from '@/lib/contact';

const OpenStatus = () => {
  // Niet in de vooraf gebouwde HTML: anders staat daar de status van het moment van bouwen
  if (typeof window === 'undefined') return null;
  const open = isOpenNow();
  return (
    <span className="inline-flex items-center gap-2 font-semibold">
      <span className={`h-2.5 w-2.5 rounded-full ${open ? 'bg-green-400' : 'bg-gray-300'}`} />
      {open ? 'Nu open' : isHolidayToday() ? 'Vandaag gesloten (feestdag)' : 'Nu gesloten'}
    </span>
  );
};

export default OpenStatus;
