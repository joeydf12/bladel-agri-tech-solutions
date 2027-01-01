import { Link } from 'react-router-dom';
import { siteConfig, getPhoneHref } from '@/config/site';

const CtaBand = ({ title, text }: { title: string; text: string }) => (
  <section className="bg-agri-red text-white py-12 md:py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div>
        <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
        <p className="text-lg text-white/90 max-w-2xl">{text}</p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 shrink-0">
        <Link to="/contact" className="bg-white text-agri-red px-8 py-3 rounded-lg font-semibold text-lg text-center">Naar contact</Link>
        {siteConfig.contact.phone && (
          <a href={getPhoneHref(siteConfig.contact.phone)} className="border-2 border-white px-8 py-3 rounded-lg font-semibold text-lg text-center">Bel ons</a>
        )}
      </div>
    </div>
  </section>
);

export default CtaBand;
