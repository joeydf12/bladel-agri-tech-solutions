import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import Photo from '@/components/Photo';
import { images } from '@/config/images';

// Controleer deze lijsten met de eigenaren.
const blocks = [
  { title: 'Tractoren', image: images.hooi, to: '/reparatie-landbouwmachines', link: 'Meer over tractorreparatie',
    items: ['Motoronderhoud en reparaties', 'Transmissie en koppeling', 'Hydrauliek', 'Elektrische systemen', 'Preventief onderhoud'] },
  { title: 'Landbouwmachines', image: images.spuit, to: '/reparatie-landbouwmachines', link: 'Meer over landbouwmachines',
    items: ['Maaidorsers en combines', 'Ploegen en cultivators', 'Zaaimachines', 'Spuitmachines', 'Hooibouwmachines'] },
  { title: 'Tuin, park en grondverzet', image: images.oogst, to: '/tuin-park-grondverzet', link: 'Meer over tuin- en parkmachines',
    items: ['Grasmaaiers en zitmaaiers', 'Heggenscharen', 'Bladblazers', 'Motorzagen', 'Tuinfrezen', 'Grondverzetmachines'] },
  { title: 'Auto en APK', image: images.werkplaats, to: '/auto-apk', link: 'Meer over auto en APK',
    items: ['APK-keuring', "Personenauto's", "Bedrijfsauto's", 'Aanhangwagens'] },
];

const steps = [
  ['Contact', 'U mailt of komt langs en vertelt wat er aan de hand is.'],
  ['Diagnose', 'We bekijken de machine of auto.'],
  ['Offerte', 'U hoort vooraf wat het gaat kosten.'],
  ['Uitvoering', 'We repareren en laten weten wanneer het klaar is.'],
];

const Diensten = () => (
  <Layout>
    <Seo
      title="Reparatie, onderhoud en APK in Herpt"
      description="Reparatie en onderhoud van tractoren, landbouwmachines, tuin- en parkmachines en APK-keuringen bij VOF van Bladel in Herpt."
      path="/diensten"
    />
    <PageHero title="Diensten" intro="Reparatie, onderhoud en APK onder één dak." image={images.spuit} />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-14 md:space-y-24">
      {blocks.map((b, i) => (
        <section key={b.title} className="grid lg:grid-cols-2 gap-6 lg:gap-14 items-center">
          <Photo src={b.image} alt="" className={`w-full h-56 lg:h-80 object-cover rounded-2xl ${i % 2 ? 'lg:order-2' : ''}`} />
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{b.title}</h2>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-lg text-gray-700 mb-5">
              {b.items.map((item) => (
                <li key={item} className="border-l-4 border-agri-red pl-3">{item}</li>
              ))}
            </ul>
            <Link to={b.to} className="font-semibold text-agri-red underline underline-offset-4">{b.link}</Link>
          </div>
        </section>
      ))}
    </div>

    <section className="bg-steel py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-8">Zo gaat het</h2>
        <ol className="grid md:grid-cols-4 gap-6">
          {steps.map(([title, text], i) => (
            <li key={title} className="border-t-4 border-ink pt-4">
              <h3 className="text-2xl font-bold">{i + 1}. {title}</h3>
              <p className="text-gray-600">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <CtaBand title="Service nodig?" text="Vertel ons wat er aan de hand is, dan kijken we wanneer we kunnen helpen." />
  </Layout>
);

export default Diensten;
