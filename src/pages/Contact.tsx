import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
import Faq from '@/components/Faq';
import { faq } from '@/data/faq';
import ContactButtons from '@/components/ContactButtons';
import OpenStatus from '@/components/OpenStatus';
import { images } from '@/config/images';
import { routeHref } from '@/lib/contact';
import { siteConfig, getPhoneHref } from '@/config/site';

const Contact = () => {
  const { contact, address, hours, legal } = siteConfig;
  const rows = [
    ['Maandag t/m vrijdag', hours.weekdays],
    ['Zaterdag', hours.saturday],
    ['Zondag', hours.sunday],
    ['Spoed', hours.emergency],
  ];

  return (
    <Layout>
      <Seo
        title="Contact en openingstijden, Herpt"
        description="Neem contact op met VOF van Bladel in Herpt voor reparatie, onderhoud, APK of vragen over tractoren en landbouwmachines."
        path="/contact"
      />
      <PageHero title="Contact" intro="Mail of kom langs in Herpt." image={images.hooi}>
        <ContactButtons />
      </PageHero>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 grid lg:grid-cols-2 gap-12">
        <div className="space-y-10">
          <section>
            <h2 className="text-3xl font-bold mb-3">Kom langs</h2>
            <p className="text-lg text-gray-700">{address.street}<br />{address.postalCode} {address.city}</p>
            <a href={routeHref} target="_blank" rel="noreferrer" className="inline-block mt-2 font-semibold text-agri-red underline underline-offset-4">
              Route plannen
            </a>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-3">Openingstijden</h2>
            <p className="mb-3"><OpenStatus /></p>
            <dl className="divide-y divide-gray-200 border-y border-gray-200 text-lg">
              {rows.map(([day, time]) => (
                <div key={day} className="flex justify-between gap-4 py-2">
                  <dt className="text-gray-600">{day}</dt>
                  <dd className="font-semibold text-right">{time}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-3">Gegevens</h2>
            <p className="text-lg text-gray-700">
              <a className="underline" href={`mailto:${contact.email}`}>{contact.email}</a><br />
              <a className="underline" href={`mailto:${contact.serviceEmail}`}>{contact.serviceEmail}</a>
              {contact.phone && <><br /><a className="underline" href={getPhoneHref(contact.phone)}>{contact.phone}</a></>}
              {contact.emergencyPhone && <><br />Spoed: <a className="underline" href={getPhoneHref(contact.emergencyPhone)}>{contact.emergencyPhone}</a></>}
              {legal.kvk && <><br />KvK {legal.kvk}</>}
              {legal.btw && <><br />BTW {legal.btw}</>}
            </p>
          </section>
        </div>

        <div className="lg:sticky lg:top-36 self-start w-full">
          <ContactForm />
        </div>
      </div>
      <Faq items={faq.contact} />
    </Layout>
  );
};

export default Contact;
