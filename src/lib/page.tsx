import { ComponentType, lazy, useState } from 'react';

/**
 * Als lazy(), maar de huidige pagina kan vooraf geladen worden. Dan blijft de vooraf
 * gebouwde HTML staan tot React klaar is, zonder laadicoontje ertussen.
 */
export function page<P extends object>(load: () => Promise<{ default: ComponentType<P> }>) {
  let loaded: ComponentType<P> | undefined;
  const Lazy = lazy(load) as unknown as ComponentType<P>;
  const Page = (props: P) => {
    const [Component] = useState(() => loaded ?? Lazy);
    return <Component {...props} />;
  };
  Page.preload = async () => {
    loaded = (await load()).default;
  };
  return Page;
}
