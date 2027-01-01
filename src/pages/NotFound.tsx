import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Layout from '@/components/Layout';

const NotFound = () => (
  <Layout>
    <Helmet>
      <title>Pagina niet gevonden | VOF van Bladel</title>
      <meta name="robots" content="noindex" />
    </Helmet>
    <div className="max-w-2xl mx-auto px-4 py-20 md:py-32">
      <h1 className="text-4xl md:text-6xl font-bold">Deze pagina bestaat niet</h1>
      <p className="text-lg text-gray-700 mt-4 mb-8">Misschien is de machine verkocht of is het adres verkeerd getypt.</p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Link to="/" className="bg-agri-red text-white px-8 py-3 rounded-lg font-semibold text-lg text-center">Naar de homepage</Link>
        <Link to="/tractoren-te-koop" className="border-2 border-ink px-8 py-3 rounded-lg font-semibold text-lg text-center">Bekijk het aanbod</Link>
      </div>
    </div>
  </Layout>
);

export default NotFound;
