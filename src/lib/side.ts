export type Side = 'landbouw' | 'garage';

let last: Side = 'landbouw';

/** Welke kant van de site is actief? Gedeelde pagina's (contact, over ons) houden de laatste keuze. */
export const sideFor = (path: string): Side => {
  if (path.startsWith('/garage') || path === '/auto-apk') last = 'garage';
  else if (path !== '/contact' && path !== '/over-ons' && path !== '/privacybeleid' && !path.startsWith('/machines/')) last = 'landbouw';
  return last;
};

export const setSide = (side: Side) => {
  last = side;
};
