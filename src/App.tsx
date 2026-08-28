import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import LocalBusinessSchema from "./components/LocalBusinessSchema";
import CookieConsent from "./components/CookieConsent";
import Analytics from "./components/Analytics";

// Elke pagina in een eigen bundel laden i.p.v. alles in één groot JS-bestand,
// zodat een bezoeker alleen downloadt wat voor die pagina nodig is.
const Index = lazy(() => import("./pages/Index"));
const Diensten = lazy(() => import("./pages/Diensten"));
const Merken = lazy(() => import("./pages/Merken"));
const Contact = lazy(() => import("./pages/Contact"));
const TractorenTeKoop = lazy(() => import("./pages/TractorenTeKoop"));
const Webshop = lazy(() => import("./pages/Webshop"));
const Privacybeleid = lazy(() => import("./pages/Privacybeleid"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Admin = lazy(() => import("./pages/Admin"));

const queryClient = new QueryClient();

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-agri-green"></div>
  </div>
);

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <LocalBusinessSchema />
        <Analytics />
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/diensten" element={<Diensten />} />
              <Route path="/merken" element={<Merken />} />
              <Route path="/tractoren-te-koop" element={<TractorenTeKoop />} />
              <Route path="/webshop" element={<Webshop />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacybeleid" element={<Privacybeleid />} />
              <Route path="/admin" element={<Admin />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
          <CookieConsent />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
