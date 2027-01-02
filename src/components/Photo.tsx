/** Afbeelding die bij Unsplash-foto's zelf een passende breedte kiest, met terugval als laden mislukt. */
const widths = [400, 560, 700, 800, 1200, 1600];

type Props = React.ImgHTMLAttributes<HTMLImageElement> & {
  src?: string | null;
  eager?: boolean;
  /** De grootste foto bovenaan de pagina: als eerste ophalen */
  priority?: boolean;
  hideOnError?: boolean;
};

const Photo = ({ src, eager, priority, hideOnError, sizes = '(min-width: 1024px) 50vw, 100vw', ...rest }: Props) => {
  const url = src || '/geen-foto.svg';
  const resize = (w: number) => {
    const u = new URL(url);
    const h = Number(u.searchParams.get('h'));
    const oldW = Number(u.searchParams.get('w'));
    u.searchParams.set('w', String(w));
    u.searchParams.set('q', '60');
    if (h && oldW) u.searchParams.set('h', String(Math.round((h * w) / oldW)));
    return u.toString();
  };
  const unsplash = url.startsWith('https://images.unsplash.com/');
  return (
    <img
      {...rest}
      // kleine letters: React 18 kent fetchPriority nog niet
      {...(priority ? { fetchpriority: 'high' } : {})}
      src={url}
      srcSet={unsplash ? widths.map((w) => `${resize(w)} ${w}w`).join(', ') : undefined}
      sizes={unsplash ? sizes : undefined}
      loading={eager || priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={(e) => {
        const img = e.currentTarget;
        if (hideOnError) {
          img.style.visibility = 'hidden';
          return;
        }
        if (img.getAttribute('src') === '/geen-foto.svg') return;
        img.removeAttribute('srcset');
        img.src = '/geen-foto.svg';
      }}
    />
  );
};

export default Photo;
