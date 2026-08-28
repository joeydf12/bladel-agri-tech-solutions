import { Star } from 'lucide-react';

// LET OP: dit zijn tijdelijke voorbeeldreviews (verzonnen), geen echte klantreviews.
// Vervang deze door echte reviews van klanten (bijvoorbeeld overgenomen uit Google Reviews)
// zodra die er zijn.
const testimonials = [
  {
    name: 'Jan Verhoeven',
    role: 'Akkerbouwer, Herpt',
    quote:
      'Al jaren onze vaste garage voor onderhoud aan de tractor. Snel geholpen, eerlijk advies en altijd bereikbaar bij spoed.',
  },
  {
    name: 'Marieke de Groot',
    role: 'Loonwerkbedrijf de Groot',
    quote:
      'Deskundig team dat verstand heeft van zowel oudere als nieuwe machines. De APK-keuring was zo geregeld.',
  },
  {
    name: 'Peter Kuijpers',
    role: 'Melkveehouder',
    quote:
      'Tractor gekocht via VOF van Bladel, volledig gecontroleerd geleverd en tot nu toe geen problemen. Aanrader.',
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-agri-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-agri-green mb-6">Wat klanten zeggen</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ervaringen van boeren en loonwerkers uit de regio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white rounded-xl shadow-lg p-8 flex flex-col">
              <div className="flex text-agri-red mb-4" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 text-lg leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-6">
                <div className="font-bold text-agri-green">{t.name}</div>
                <div className="text-sm text-gray-500">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
