import { Component, ReactNode } from 'react';

const RELOAD_KEY = 'vof-reload';

/**
 * Na een nieuwe versie van de site bestaan oude JS-bestanden niet meer. Een bezoeker die
 * de site nog open had, zou dan een wit scherm zien. Herlaad daarom één keer.
 */
class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    if (!/dynamically imported module|module script|Loading chunk/i.test(error.message)) return;
    try {
      const last = Number(sessionStorage.getItem(RELOAD_KEY) ?? 0);
      if (Date.now() - last < 30_000) return;
      sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
      window.location.reload();
    } catch {
      // Opslag geblokkeerd: dan blijft de knop hieronder staan.
    }
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="min-h-screen flex flex-col items-center justify-center gap-4 p-6 text-center">
        <h1 className="text-2xl font-bold">Er ging iets mis</h1>
        <p>Laad de pagina opnieuw. Lukt het niet, mail dan info@vofvanbladel.nl.</p>
        <button type="button" className="bg-agri-red text-white px-8 py-3 rounded-lg font-semibold" onClick={() => window.location.reload()}>
          Opnieuw laden
        </button>
      </main>
    );
  }
}

export default ErrorBoundary;
