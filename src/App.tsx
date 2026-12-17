import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { ContactoView } from './components/ContactoView';
import { DistribucionView } from './components/DistribucionView';
import { FarmacovigilanciaView } from './components/FarmacovigilanciaView';
import { Footer } from './components/Footer';
import { InicioView } from './components/InicioView';
import { Navbar } from './components/Navbar';
import { ServiciosView } from './components/ServiciosView';
import { PageView } from './data/clkPharmaData';

export default function App() {
  const [activeView, setActiveView] = useState<PageView>('inicio');

  const handleNavigate = (view: PageView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const titles: Record<PageView, string> = {
      servicios: 'Servicios — CLK Pharma',
      inicio: 'Inicio — CLK Pharma',
      distribucion: 'Distribución — CLK Pharma',
      farmacovigilancia: 'Farmacovigilancia — CLK Pharma',
      contacto: 'Contacto — CLK Pharma',
    };
    document.title = titles[activeView];
  }, [activeView]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar activeView={activeView} onNavigate={handleNavigate} />
      <main className="flex-1">
        {activeView === 'servicios' && <ServiciosView onNavigate={handleNavigate} />}
        {activeView === 'inicio' && <InicioView onNavigate={handleNavigate} />}
        {activeView === 'distribucion' && (
          <DistribucionView onNavigate={handleNavigate} />
        )}
        {activeView === 'farmacovigilancia' && <FarmacovigilanciaView />}
        {activeView === 'contacto' && <ContactoView />}
      </main>
      <Footer onNavigate={handleNavigate} />

      <a
        href="https://wa.me/18095329059"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-xs font-semibold text-white shadow-lg hover:bg-emerald-700 transition-colors"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
