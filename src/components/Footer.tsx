import { Link } from 'react-router-dom';
import { siteConfig, getPhoneHref } from '@/config/site';
import { routeHref } from '@/lib/contact';

const link = 'inline-block py-1 text-white/75 hover:text-white hover:underline';

const Footer = () => {
  const { contact, address, hours } = siteConfig;
  return (
    <footer className="bg-ink text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-3xl font-bold">{siteConfig.name}</p>
          <p className="text-white/75 mt-2">Familiebedrijf in Herpt sinds {siteConfig.since}.</p>
        </div>
        <div>
          <h2 className="text-xl font-bold mb-2">Contact</h2>
          <address className="not-italic text-white/75">
            {address.street}<br />{address.postalCode} {address.city}
          </address>
          <a href={routeHref} target="_blank" rel="noreferrer" className={link}>Route plannen</a><br />
          {contact.phone && <><a href={getPhoneHref(contact.phone)} className={link}>{contact.phone}</a><br /></>}
          <a href={`mailto:${contact.email}`} className={link}>{contact.email}</a>
        </div>
        <div>
          <h2 className="text-xl font-bold mb-2">Openingstijden</h2>
          <p className="text-white/75">
            Ma–vr {hours.weekdays}<br />
            Zaterdag: {hours.saturday.toLowerCase()}<br />
            Zondag: {hours.sunday.toLowerCase()}<br />
            Spoed: {hours.emergency}
          </p>
        </div>
        <nav aria-label="Onderaan">
          <h2 className="text-xl font-bold mb-2">Snel naar</h2>
          <ul>
            {[
              ['/diensten', 'Diensten'],
              ['/tractoren-te-koop', 'Machines te koop'],
              ['/garage', 'Autogarage'],
              ['/webshop', 'Webshop'],
              ['/merken', 'Merken'],
              ['/contact', 'Contact'],
            ].map(([to, label]) => (
              <li key={to}><Link to={to} className={link}>{label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      {/* extra ruimte onderaan zodat de ronde contactknop niets bedekt */}
      <div className="border-t border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-24 xl:pb-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/60">
          <span>© {new Date().getFullYear()} {siteConfig.name}</span>
          <Link to="/privacybeleid" className="hover:text-white underline">Privacybeleid</Link>
          <Link to="/admin" className="hover:text-white underline">Beheer</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
