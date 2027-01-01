import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { setSide, sideFor } from '@/lib/side';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => { setIsOpen(false); }, [location.pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const side = sideFor(location.pathname);
  const home = side === 'garage' ? '/garage' : '/';
  const navigation = side === 'garage'
    ? [
        { name: 'Home', href: '/garage' },
        { name: 'APK & onderhoud', href: '/auto-apk' },
        { name: "Auto's te koop", href: '/garage/autos' },
        { name: 'Over ons', href: '/over-ons' },
        { name: 'Contact', href: '/contact' },
      ]
    : [
        { name: 'Home', href: '/' },
        { name: 'Diensten', href: '/diensten' },
        { name: 'Merken', href: '/merken' },
        { name: 'Te koop', href: '/tractoren-te-koop' },
        { name: 'Webshop', href: '/webshop' },
        { name: 'Over ons', href: '/over-ons' },
        { name: 'Contact', href: '/contact' },
      ];

  const isActive = (href: string) => location.pathname === href;

  return (
    <nav className="bg-white sticky top-0 z-50 border-b border-gray-200">
      <div className="bg-ink py-1.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-1" role="group" aria-label="Kies landbouw of autogarage">
          {([['landbouw', 'Landbouw', '/'], ['garage', 'Autogarage', '/garage']] as const).map(([key, label, to]) => (
            <Link
              key={key}
              to={to}
              onClick={() => { setSide(key); setIsOpen(false); }}
              aria-current={side === key ? 'true' : undefined}
              className={`flex-1 sm:flex-none text-center px-6 py-1.5 text-sm font-semibold rounded-full ${side === key ? 'bg-white text-ink' : 'text-white/75 hover:text-white'}`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <Link to={home} className="flex items-center space-x-3">
            <img
              src="/images/logo-klein.png"
              width={144}
              height={145}
              alt="VOF van Bladel Logo"
              className="h-10 sm:h-12 w-auto"
            />
            <div>
              <span className="font-display text-xl sm:text-2xl font-bold text-ink whitespace-nowrap">VOF van Bladel</span>
              <div className="text-xs text-gray-600 font-medium">Sinds 1983</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex space-x-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={`px-3 py-2 text-base whitespace-nowrap font-semibold rounded-lg transition-all duration-200 ${isActive(item.href)
                  ? 'text-agri-red'
                  : 'text-ink hover:text-agri-red'
                  }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="xl:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Menu sluiten' : 'Menu openen'}
              aria-expanded={isOpen}
              className="p-3 rounded-lg text-ink hover:text-agri-red hover:bg-gray-50 transition-colors duration-200"
            >
              {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="xl:hidden border-t border-gray-200">
            <div className="px-2 pt-4 pb-6 space-y-2 bg-gray-50">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 text-lg font-semibold rounded-lg transition-colors duration-200 ${isActive(item.href)
                    ? 'text-white bg-agri-red'
                    : 'text-agri-green hover:text-agri-red hover:bg-white'
                    }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
