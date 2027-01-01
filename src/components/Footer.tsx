import { MapPin, Phone, Mail, Clock, Tractor, Award, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { Lock } from 'lucide-react';
import { siteConfig, getPhoneHref } from '@/config/site';
import { routeHref } from '@/lib/contact';

const Footer = () => {
  return (
    <footer className="bg-agri-green text-white">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="relative">
                <Tractor className="h-10 w-10 text-agri-red" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full"></div>
              </div>
              <div>
                <span className="text-2xl font-bold">VOF van Bladel</span>
                <div className="text-sm text-gray-300">Sinds 1983</div>
              </div>
            </div>
            <p className="text-gray-300 mb-6 text-lg leading-relaxed">
              Al meer dan 40 jaar uw betrouwbare partner voor tractoren, landbouwmachines
              en professioneel onderhoud. Gevestigd in Herpt, werkend voor de hele regio.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-center space-x-2">
                <Award className="h-5 w-5 text-agri-red" />
                <span className="text-sm">Erkend dealer 12+ merken</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-agri-red" />
                <span className="text-sm">APK-keuring erkend</span>
              </div>
            </div>

            <p className="text-gray-300 font-semibold">
              Familiebedrijf met traditie en vakmanschap
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-agri-red">Contact</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-agri-red mt-1 flex-shrink-0" />
                <div>
                  <div className="font-semibold">{siteConfig.address.street}</div>
                  <div className="text-gray-300">{siteConfig.address.postalCode} {siteConfig.address.city}</div>
                  <a href={routeHref} target="_blank" rel="noreferrer" className="underline text-gray-300 hover:text-white">Route plannen</a>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-agri-red" />
                <div>
                  <div className="font-semibold">Telefoon</div>
                  {siteConfig.contact.phone ? (
                    <a href={getPhoneHref(siteConfig.contact.phone)} className="text-gray-300 text-sm hover:text-white">
                      {siteConfig.contact.phone}
                    </a>
                  ) : (
                    <div className="text-gray-300 text-sm">{siteConfig.contact.phoneDisplay}</div>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-agri-red" />
                <div>
                  <div className="font-semibold">Email</div>
                  <a href={`mailto:${siteConfig.contact.email}`} className="text-gray-300 text-sm hover:text-white">
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links & Hours */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-agri-red">Informatie</h3>

            <div className="mb-6">
              <div className="flex items-center space-x-3 mb-3">
                <Clock className="h-5 w-5 text-agri-red" />
                <span className="font-semibold">Openingstijden</span>
              </div>
              <div className="text-gray-300 text-sm space-y-1 ml-8">
                <div>Ma-Vr: 7:30 - 17:00</div>
                <div>Zaterdag: Op afspraak</div>
                <div>Zondag: Gesloten</div>
                <div className="text-agri-red font-semibold mt-2">Spoed: 24/7 bereikbaar</div>
              </div>
            </div>

            <div className="space-y-2">
              <Link to="/diensten" className="block text-gray-300 hover:text-white transition-colors duration-200">
                → Onze diensten
              </Link>
              <Link to="/reparatie-landbouwmachines" className="block text-gray-300 hover:text-white">→ Tractoren en landbouwmachines</Link>
              <Link to="/tuin-park-grondverzet" className="block text-gray-300 hover:text-white">→ Tuin, park en grondverzet</Link>
              <Link to="/auto-apk" className="block text-gray-300 hover:text-white">→ Auto en APK</Link>
              <Link to="/merken" className="block text-gray-300 hover:text-white transition-colors duration-200">
                → Erkende merken
              </Link>
              <Link to="/webshop" className="block text-gray-300 hover:text-white transition-colors duration-200">
                → Webshop / assortiment
              </Link>
              <Link to="/contact" className="block text-gray-300 hover:text-white transition-colors duration-200">
                → Contact opnemen
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-12 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="text-center lg:text-left">
              <p className="text-gray-300">
                © {new Date().getFullYear()} {siteConfig.name}. Alle rechten voorbehouden.
              </p>
              <Link to="/privacybeleid" className="text-gray-400 hover:text-white text-sm underline">
                Privacybeleid
              </Link>
            </div>
            <div className="flex flex-wrap justify-center lg:justify-end gap-4 text-sm text-gray-300">
              <span className="bg-agri-red px-3 py-1 rounded-full text-white font-semibold">Sinds {siteConfig.since}</span>
              <span>Erkend dealer</span>
              <span>APK-keuringen</span>
              <span>24/7 service</span>
            </div>
          </div>
          <div className="flex justify-center mt-6">
            <Link to="/admin">
              <Button variant="secondary" size="sm" className="flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Administrator login
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
