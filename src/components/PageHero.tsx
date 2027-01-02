import Photo from '@/components/Photo';
import Breadcrumbs from '@/components/Breadcrumbs';
import { images } from '@/config/images';

interface Props {
  title: string;
  crumb?: string;
  intro?: string;
  image?: string;
  children?: React.ReactNode;
}

const PageHero = ({ title, crumb, intro, image = images.hooi, children }: Props) => (
  <section className="relative isolate bg-ink text-white">
    <Photo src={image} alt="" priority hideOnError sizes="100vw" className="absolute inset-0 -z-10 h-full w-full object-cover" />
    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
    <Breadcrumbs items={[{ label: crumb ?? title }]} />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-20">
      <h1 className="text-4xl md:text-6xl font-bold max-w-3xl">{title}</h1>
      {intro && <p className="mt-3 text-lg md:text-xl text-white/85 max-w-2xl">{intro}</p>}
      {children && <div className="mt-6">{children}</div>}
    </div>
  </section>
);

export default PageHero;
