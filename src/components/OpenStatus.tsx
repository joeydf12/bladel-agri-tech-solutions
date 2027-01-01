import { isOpenNow } from '@/lib/contact';

const OpenStatus = () => {
  const open = isOpenNow();
  return (
    <span className="inline-flex items-center gap-2 font-semibold">
      <span className={`h-2.5 w-2.5 rounded-full ${open ? 'bg-green-400' : 'bg-gray-300'}`} />
      {open ? 'Nu open' : 'Nu gesloten'}
    </span>
  );
};

export default OpenStatus;
