/** Veelgestelde vragen als gewone tekst: leesbaar voor bezoekers, zoekmachines en AI-assistenten. */
const Faq = ({ items }: { items: [string, string][] }) => (
  <section className="max-w-3xl mx-auto px-4 pb-12 md:pb-16">
    <h2 className="text-3xl font-bold mb-4">Veelgestelde vragen</h2>
    <div className="divide-y divide-gray-200 border-y border-gray-200">
      {items.map(([question, answer]) => (
        <div key={question} className="py-4">
          <h3 className="text-xl font-bold mb-1">{question}</h3>
          <p className="text-lg text-gray-700">{answer}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Faq;
