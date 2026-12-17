import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  DIFFERENTIAL_FEATURES,
  HIGHLIGHT_PILLARS,
  PageView,
  SERVICES_METRICS,
  STORAGE_ZONES,
  STRATEGIC_GOALS,
} from '../data/clkPharmaData';
import { ImageWithFallback } from './ImageWithFallback';

interface ServiciosViewProps {
  onNavigate: (view: PageView) => void;
}

export function ServiciosView({ onNavigate }: ServiciosViewProps) {
  const [activeZoneId, setActiveZoneId] = useState<'ambiente' | 'frio' | 'cuarentena'>('ambiente');

  const activeZone =
    STORAGE_ZONES.find((z) => z.id === activeZoneId) ?? STORAGE_ZONES[0];

  return (
    <div>
      {/* 1. Servicios Hero Banner (Reverse-engineered from clkpharma.com/projects/ overlay header banner) */}
      <section className="relative bg-slate-950 text-white border-b border-slate-200 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="/src/assets/images/clk_hero_banner_1797454059070.jpg"
            alt="Centro logístico farmacéutico CLK Pharma"
            className="w-full h-full object-cover opacity-40"
            fallbackTitle="Servicios CLK Pharma"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/75 to-sky-950/60"
            aria-hidden="true"
          />
        </div>

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-28 pb-16 lg:pt-32 lg:pb-24">
          <p className="text-xs font-medium tracking-wide text-sky-300">
            CLK Pharma SRL · Santo Domingo · Gestión Estratégica Especializada
          </p>
          <h1
            className="mt-4 font-display font-semibold tracking-tight text-white leading-[1.08] max-w-3xl [text-wrap:balance]"
            style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
          >
            Servicios de distribución, almacenamiento regulado y asesoramiento farmacéutico.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-[64ch]">
            Garantizamos la integridad terapéutica desde el fabricante certificado hasta el punto de atención médica mediante logística controlada, trazabilidad por lote y acompañamiento farmacéutico continuo.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('contacto')}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 text-sm font-semibold text-white bg-sky-600 rounded-xs hover:bg-sky-500 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <span>Solicitar cotización o asesoría</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('distribucion')}
              className="inline-flex items-center min-h-[44px] py-2 text-sm font-medium text-slate-200 hover:text-white hover:underline underline-offset-8 decoration-sky-400 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ver catálogo de distribución
            </button>
          </div>
        </div>
      </section>

      {/* 4-column baseline strip directly below Hero */}
      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES_METRICS.map((metric) => (
              <div key={metric.label}>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-slate-950">
                    {metric.value}
                  </span>
                  <span className="font-mono text-xs font-medium text-sky-700">
                    {metric.unit}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-slate-600 leading-snug">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Características Diferenciales (3 alternating feature blocks) */}
      <section className="bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-medium text-sky-800">
              Propuesta Operativa
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 [text-wrap:balance]">
              Características Diferenciales
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Tres pilares operativos que respaldan cada entrega a hospitales, clínicas y farmacias minoristas.
            </p>
          </div>

          <div className="space-y-12">
            {DIFFERENTIAL_FEATURES.map((feature, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <article
                  key={feature.index}
                  className="bg-white border border-slate-200 rounded-xs overflow-hidden grid grid-cols-1 lg:grid-cols-12 lg:items-stretch"
                >
                  <div
                    className={`lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between ${
                      isReversed ? 'lg:order-2' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-mono text-sm font-semibold text-sky-700">
                          {feature.index}
                        </span>
                        <span className="text-xs text-slate-500">
                          {feature.subtitle}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-semibold text-slate-950">
                        {feature.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>

                    <ul className="mt-6 pt-6 border-t border-slate-100 space-y-2.5 text-sm text-slate-700">
                      {feature.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <Check className="h-4 w-4 text-sky-700 mt-0.5 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`lg:col-span-6 min-h-[280px] lg:min-h-[360px] bg-slate-100 ${
                      isReversed ? 'lg:order-1' : ''
                    }`}
                  >
                    <ImageWithFallback
                      src={feature.image}
                      alt={feature.imageAlt}
                      className="w-full h-full lg:h-full object-cover"
                      fallbackTitle={feature.title}
                      fallbackSubtitle={feature.subtitle}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Metas a Corto y Largo Plazo */}
      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium text-sky-800">
                Hoja de Ruta Institucional
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-950 [text-wrap:balance]">
                Metas a Corto y Largo Plazo
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Compromiso sostenido para ampliar el acceso a medicamentos esenciales y fortalecer la red de distribución sanitaria.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STRATEGIC_GOALS.map((goal) => (
              <div
                key={goal.index}
                className="border border-slate-200 bg-slate-50/70 rounded-xs p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-sky-700">
                      {goal.index}
                    </span>
                    <span className="text-slate-500">{goal.horizon}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-slate-950 leading-snug">
                    {goal.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {goal.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Almacenamiento & Control de Temperatura/Humedad (Interactive Zone Inspector) */}
      <section className="bg-slate-950 text-slate-100 border-b border-slate-800">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium tracking-wide text-sky-400">
                Buenas Prácticas de Almacenamiento (BPA / GDP)
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
                Almacenamiento estructurado con control continuo de temperatura y humedad
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed tracking-[0.01em]">
                Organizamos cada zona mediante estanterías selectivas, paletas sanitarias y un sistema de etiquetado claro por ubicación y lote, respaldado por inspecciones rutinarias para proteger productos perecederos y termosensibles.
              </p>

              {/* Interactive Zone Selector Tabs */}
              <div
                role="group"
                aria-label="Seleccionar zona de almacenamiento"
                className="mt-8 flex flex-wrap gap-1.5 p-1 bg-slate-900 border border-slate-800 rounded-xs"
              >
                {STORAGE_ZONES.map((zone) => {
                  const isActive = zone.id === activeZoneId;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setActiveZoneId(zone.id)}
                      className={`min-h-[38px] px-3.5 py-2 text-xs font-medium rounded-xs transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                        isActive
                          ? 'bg-sky-600 text-white'
                          : 'text-slate-300 hover:text-white hover:bg-slate-800'
                      }`}
                    >
                      {zone.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Zone Telemetry Specification Card */}
              <div className="mt-5 border border-slate-800 bg-slate-900/70 rounded-xs p-6">
                <div className="grid grid-cols-2 gap-6 pb-5 border-b border-slate-800">
                  <div>
                    <p className="text-xs text-slate-400">Rango térmico objetivo</p>
                    <p className="mt-1 font-mono tabular-nums text-xl sm:text-2xl font-semibold text-white">
                      {activeZone.tempRange}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Humedad relativa</p>
                    <p className="mt-1 font-mono tabular-nums text-xl sm:text-2xl font-semibold text-sky-400">
                      {activeZone.humidityRange}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                  {activeZone.description}
                </p>

                <dl className="mt-5 space-y-3 text-xs">
                  <div>
                    <dt className="text-slate-400">Infraestructura física</dt>
                    <dd className="mt-0.5 text-slate-100 font-medium">
                      {activeZone.rackingType}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-400">Sistema de etiquetado</dt>
                    <dd className="mt-0.5 text-slate-100 font-medium">
                      {activeZone.labelingProtocol}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-400">Frecuencia de inspección</dt>
                    <dd className="mt-0.5 font-mono text-sky-300">
                      {activeZone.inspectionCadence}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col">
              <div className="overflow-hidden rounded-xs border border-slate-800 bg-slate-900 aspect-[16/10] lg:aspect-auto lg:h-[520px]">
                <ImageWithFallback
                  src="/src/assets/images/clk_warehouse_storage_1797454061100.jpg"
                  alt="Almacén farmacéutico con estanterías organizadas, paletas y control ambiental"
                  className="w-full h-full object-cover"
                  fallbackTitle="Centro de Almacenamiento Certificado"
                  fallbackSubtitle="Estanterías de alta densidad, etiquetado FEFO y monitoreo térmico continuo."
                />
              </div>
              <p className="mt-3 text-xs text-slate-400">
                Instalaciones de almacenamiento farmacéutico en Santo Domingo · Rotación FEFO y registro ambiental auditable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Aspectos Destacados (4-pillar breakdown from clkpharma.com/projects/) */}
      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium text-sky-800">
              Estándar de Servicio
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 [text-wrap:balance]">
              Aspectos destacados
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Principios operativos que definen nuestra relación con farmacias, clínicas y redes de salud.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HIGHLIGHT_PILLARS.map((item) => (
              <div
                key={item.index}
                className="border border-slate-200 rounded-xs p-6 flex flex-col justify-between bg-white"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-sky-700">
                    {item.index}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-base font-semibold text-slate-950">
                ¿Necesita integrar a CLK Pharma como proveedor farmacéutico autorizado?
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Nuestro equipo comercial y farmacéutico responde en menos de 24 horas hábiles.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contacto')}
              className="min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-slate-950 rounded-xs hover:bg-sky-700 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contactar ahora
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
