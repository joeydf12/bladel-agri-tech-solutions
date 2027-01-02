import { matchPath, Route, Routes } from 'react-router-dom';
import { page } from '@/lib/page';
import type { ServiceKey } from '@/data/services';

// Elke pagina in een eigen bundel, zodat een bezoeker alleen downloadt wat nodig is.
const Index = page(() => import('./pages/Index'));
const Diensten = page(() => import('./pages/Diensten'));
const Merken = page(() => import('./pages/Merken'));
const Contact = page(() => import('./pages/Contact'));
const TractorenTeKoop = page<{ cars?: boolean }>(() => import('./pages/TractorenTeKoop'));
const Webshop = page(() => import('./pages/Webshop'));
const Privacybeleid = page(() => import('./pages/Privacybeleid'));
const NotFound = page(() => import('./pages/NotFound'));
const MachineDetail = page(() => import('./pages/MachineDetail'));
const ServicePage = page<{ service: ServiceKey }>(() => import('./pages/ServicePage'));
const Garage = page(() => import('./pages/Garage'));
const OverOns = page(() => import('./pages/OverOns'));
const Admin = page(() => import('./pages/Admin'));

const routes = [
  { path: '/', element: <Index />, preload: Index.preload },
  { path: '/diensten', element: <Diensten />, preload: Diensten.preload },
  { path: '/merken', element: <Merken />, preload: Merken.preload },
  { path: '/tractoren-te-koop', element: <TractorenTeKoop />, preload: TractorenTeKoop.preload },
  { path: '/machines/:id', element: <MachineDetail />, preload: MachineDetail.preload },
  { path: '/reparatie-landbouwmachines', element: <ServicePage key="landbouw" service="landbouw" />, preload: ServicePage.preload },
  { path: '/tuin-park-grondverzet', element: <ServicePage key="tuin" service="tuin" />, preload: ServicePage.preload },
  { path: '/auto-apk', element: <ServicePage key="auto" service="auto" />, preload: ServicePage.preload },
  { path: '/garage', element: <Garage />, preload: Garage.preload },
  { path: '/garage/autos', element: <TractorenTeKoop key="autos" cars />, preload: TractorenTeKoop.preload },
  { path: '/over-ons', element: <OverOns />, preload: OverOns.preload },
  { path: '/webshop', element: <Webshop />, preload: Webshop.preload },
  { path: '/contact', element: <Contact />, preload: Contact.preload },
  { path: '/privacybeleid', element: <Privacybeleid />, preload: Privacybeleid.preload },
  { path: '/admin', element: <Admin />, preload: Admin.preload },
  { path: '*', element: <NotFound />, preload: NotFound.preload },
];

export const preloadRoute = (pathname: string) => {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return routes.find((r) => r.path === '*' || matchPath(r.path, path))!.preload();
};

export const AppRoutes = () => (
  <Routes>
    {routes.map((r) => <Route key={r.path} path={r.path} element={r.element} />)}
  </Routes>
);
