import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageView } from '../data/clkPharmaData';

interface NavbarProps {
  activeView: PageView;
  onNavigate: (view: PageView) => void;
}

const NAV_ITEMS: { id: PageView; label: string }[] = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'distribucion', label: 'Distribución' },
  { id: 'farmacovigilancia', label: 'Farmacovigilancia' },
  { id: 'servicios', label: 'Servicios' },
];

export function Navbar({ activeView, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (view: PageView) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 lg:px-8 pointer-events-none">
      <div className="mx-auto max-w-6xl pointer-events-auto">
        <div className="flex h-14 items-center justify-between gap-4 rounded-full bg-slate-950/85 px-5 text-white backdrop-blur-md shadow-xl border border-white/10">
          {/* Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleSelect('inicio')}
            className="flex items-center rounded-full bg-white px-3 py-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 shrink-0"
          >
            <img
              src="/src/assets/images/clk-logo.png"
              alt="CLK Pharma"
              className="h-7 w-auto object-contain"
            />
          </button>

          {/* Desktop Navigation */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-1 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-4 py-1.5 rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    isActive
                      ? 'bg-white/15 text-white font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleSelect('contacto')}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-sky-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-sky-500 transition-colors cursor-pointer"
            >
              Contacto
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="md:hidden inline-flex items-center justify-center rounded-full p-2 text-slate-200 hover:bg-white/10 cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="mt-2 rounded-3xl bg-slate-950/95 p-5 text-white backdrop-blur-md shadow-2xl border border-white/10 md:hidden">
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className={`text-left px-4 py-3 rounded-2xl font-serif text-xl transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-white/15 text-white italic'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleSelect('contacto')}
                className="mt-3 w-full rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-500 transition-colors cursor-pointer"
              >
                Contacto
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
