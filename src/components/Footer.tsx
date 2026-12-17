import { Phone } from 'lucide-react';
import { PageView } from '../data/clkPharmaData';

interface FooterProps {
  onNavigate: (view: PageView) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-sky-900 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand + Tagline */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('inicio')}
              className="inline-flex items-center rounded-2xl bg-white px-4 py-2 cursor-pointer"
            >
              <img
                src="/src/assets/images/clk-logo.png"
                alt="CLK Pharma"
                className="h-10 w-auto object-contain"
              />
            </button>
            <p className="mt-4 max-w-sm text-sm text-sky-100 leading-relaxed">
              Gestión estratégica especializada. Distribución farmacéutica, saneamiento y farmacovigilancia con trazabilidad certificada.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="tel:8095329059"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-sky-950 hover:bg-sky-50 transition-colors"
              >
                <Phone className="h-4 w-4 text-sky-700" />
                Llamar: 809-532-9059
              </a>
              <a
                href="https://www.instagram.com/clk_pharma?hvrq=dG03cjFoczZ2bWJ6"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de CLK Pharma"
                className="inline-flex items-center justify-center rounded-full bg-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://x.com/CLK_Pharma/media"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter) de CLK Pharma"
                className="inline-flex items-center justify-center rounded-full bg-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
              >
                X
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="text-xs font-mono uppercase tracking-widest text-sky-200">
              Navegación
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('inicio')}
                  className="text-sky-100 hover:text-white transition-colors cursor-pointer"
                >
                  Inicio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('distribucion')}
                  className="text-sky-100 hover:text-white transition-colors cursor-pointer"
                >
                  Distribución
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('farmacovigilancia')}
                  className="text-sky-100 hover:text-white transition-colors cursor-pointer"
                >
                  Farmacovigilancia
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('servicios')}
                  className="text-sky-100 hover:text-white transition-colors cursor-pointer"
                >
                  Servicios
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contacto')}
                  className="text-sky-100 hover:text-white transition-colors cursor-pointer"
                >
                  Contacto
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <p className="text-xs font-mono uppercase tracking-widest text-sky-200">
              Contacto Directo
            </p>
            <div className="mt-4 space-y-2.5 text-sm text-sky-100">
              <p>Santo Domingo, Distrito Nacional, Rep. Dom.</p>
              <p>Tel: 809-532-9059 – 809-475-8071</p>
              <p>
                <a
                  href="mailto:contacto@Clkpharma.com"
                  className="underline decoration-white/30 underline-offset-4 hover:text-white"
                >
                  contacto@Clkpharma.com
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-sky-200">
          <p>© {new Date().getFullYear()} CLK PHARMA SRL. Todos los derechos reservados.</p>
          <p className="font-mono">Buenas Prácticas de Almacenamiento y Distribución (BPA/GDP)</p>
        </div>
      </div>
    </footer>
  );
}
