import { useMemo, useState } from 'react';
import { Check, X } from 'lucide-react';
import { DISTRIBUTION_PRODUCTS, DistributionProduct, PageView } from '../data/clkPharmaData';

interface DistribucionViewProps {
  onNavigate: (view: PageView) => void;
}

type FilterKey = 'all' | 'sanitizacion' | 'medicamentos' | 'insumos';

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'Todo el portafolio' },
  { key: 'sanitizacion', label: 'Sanitización (Ef-Chlor / Vegi-San)' },
  { key: 'medicamentos', label: 'Medicamentos' },
  { key: 'insumos', label: 'Insumos y Dermocosmética' },
];

export function DistribucionView({ onNavigate }: DistribucionViewProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [selectedProduct, setSelectedProduct] = useState<DistributionProduct | null>(null);

  const items = useMemo(() => {
    if (filter === 'all') return DISTRIBUTION_PRODUCTS;
    return DISTRIBUTION_PRODUCTS.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <div>
      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-28 pb-14 lg:pt-32 lg:pb-20">
          <p className="text-xs font-medium text-sky-800">
            Distribución Farmacéutica y Sanitaria · Vida sana para todos
          </p>
          <h1
            className="mt-3 font-display font-semibold tracking-tight text-slate-950 leading-[1.1] max-w-3xl [text-wrap:balance]"
            style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.25rem)' }}
          >
            Portafolio certificado de medicamentos, sanitizantes e insumos clínicos.
          </h1>
          <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-[65ch]">
            Distribuimos marcas especializadas en desinfección y purificación sanitaria como Ef-Chlor y Vegi-San junto a líneas farmacéuticas de marca, genéricos y productos sanitarios para hospitales y farmacias.
          </p>

          {/* Interactive Category Filter */}
          <div
            role="group"
            aria-label="Filtrar líneas de distribución"
            className="mt-8 inline-flex flex-wrap gap-1 p-1 bg-slate-100 rounded-xs"
          >
            {FILTERS.map((f) => {
              const isActive = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-xs transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-slate-950 text-white'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {items.map((product) => {
              const productImage =
                product.id === 'ef-chlor'
                  ? '/src/assets/images/ef-chlor.png'
                  : product.id === 'vegi-san'
                    ? '/src/assets/images/vegi-san.jpg'
                    : null;

              return (
              <article
                key={product.id}
                className="bg-white border border-slate-200 rounded-2xl p-8 flex flex-col justify-between"
              >
                <div>
                  {productImage && (
                    <div className="mb-6 aspect-[16/9] overflow-hidden rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center p-4">
                      <img
                        src={productImage}
                        alt={product.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  )}
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-slate-500">
                    <span className="font-medium text-sky-800">
                      {product.categoryLabel}
                    </span>
                    <span className="font-mono">{product.regulatoryCode}</span>
                  </div>

                  <h2 className="mt-3 font-display text-2xl font-semibold text-slate-950">
                    {product.name}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    {product.activeIngredient} · {product.presentation}
                  </p>

                  <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                    {product.summary}
                  </p>

                  <ul className="mt-5 pt-5 border-t border-slate-100 space-y-2 text-sm text-slate-700">
                    {product.applications.map((app) => (
                      <li key={app} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-sky-700 mt-0.5 shrink-0" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs font-mono text-slate-500">
                    Conservación: {product.storageReq}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="min-h-[38px] px-4 py-1.5 text-xs font-semibold text-white bg-sky-700 rounded-full hover:bg-sky-800 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Ver ficha técnica
                  </button>
                </div>
              </article>
              );
            })}
          </div>
        </div>
      </section>

      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="w-full max-w-xl rounded-3xl bg-white p-8 shadow-2xl border border-slate-200 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="Cerrar ficha técnica"
              className="absolute top-5 right-5 rounded-full p-2 text-slate-500 hover:bg-slate-100 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <p className="text-xs font-mono uppercase tracking-widest text-sky-700">
              {selectedProduct.categoryLabel} · {selectedProduct.regulatoryCode}
            </p>
            <h3 className="mt-2 font-serif text-3xl text-slate-950">
              {selectedProduct.name}
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              {selectedProduct.activeIngredient} · {selectedProduct.presentation}
            </p>
            <p className="mt-4 text-sm text-slate-700 leading-relaxed">
              {selectedProduct.summary}
            </p>
            <ul className="mt-5 space-y-2 text-sm text-slate-700 border-t border-slate-100 pt-4">
              {selectedProduct.applications.map((app) => (
                <li key={app} className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-sky-700 mt-0.5 shrink-0" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
              <span className="text-xs font-mono text-slate-500">
                Conservación: {selectedProduct.storageReq}
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedProduct(null);
                  onNavigate('contacto');
                }}
                className="rounded-full bg-sky-700 px-5 py-2 text-xs font-semibold text-white hover:bg-sky-800 transition-colors cursor-pointer"
              >
                Solicitar cotización
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
