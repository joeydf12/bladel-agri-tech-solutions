import Navigation from './Navigation';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';
import MobileContactBar from './MobileContactBar';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col pb-14 md:pb-0">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:text-agri-green focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg"
      >
        Ga naar inhoud
      </a>
      <ScrollToTop />
      <Navigation />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <MobileContactBar />
    </div>
  );
};

export default Layout;
