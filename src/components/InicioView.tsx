import { ArrowRight } from 'lucide-react';
import { PageView } from '../data/clkPharmaData';

interface InicioViewProps {
  onNavigate: (view: PageView) => void;
}

const VALUES = ['Talento', 'Seguridad', 'Calidad', 'Humanismo'];

export function InicioView({ onNavigate }: InicioViewProps) {
  return (
    <div className="bg-white text-slate-950">
      {/* 1. Hero Banner */}
      <section className="relative min-h-[82vh] flex items-end overflow-hidden bg-slate-950 text-white">
        <img
          src="/src/assets/images/clk_hero_banner_1797454059070.jpg"
          alt="CLK Pharma"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-slate-950/30" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24 pt-32">
          <h1 className="max-w-4xl font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]">
            Gestión estratégica especializada
          </h1>
          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => onNavigate('distribucion')}
              className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-500 transition-colors cursor-pointer"
            >
              Distribución
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('servicios')}
              className="inline-flex items-center gap-2 rounded-full bg-white/15 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/25 transition-colors cursor-pointer"
            >
              Servicios
            </button>
          </div>
        </div>
      </section>

      {/* 2. Bienvenido a CLK Pharma + Cita */}
      <section className="py-20 sm:py-28 bg-[#FAF8F7]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-slate-950 leading-[1.12]">
            Bienvenido a <em className="italic text-sky-800">CLK Pharma</em>
          </h2>
          <p className="mt-6 mx-auto max-w-3xl text-lg sm:text-xl text-slate-700 leading-relaxed">
            Una empresa en la distribución farmacéutica comprometida con la excelencia en la gestión de la cadena de suministro para garantizar el acceso a productos farmacéuticos.
          </p>
          <blockquote className="mt-10 mx-auto max-w-3xl font-serif italic text-xl sm:text-2xl text-slate-600 leading-relaxed">
            «Trabajamos directamente con fabricantes certificados para garantizar la calidad y autenticidad de nuestros productos.».
          </blockquote>
        </div>
      </section>

      {/* 3. Sobre nosotros */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-slate-100 shadow-sm">
                <img
                  src="/src/assets/images/clk_quality_inspection_1797454061598.jpg"
                  alt="Sobre nosotros"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-slate-950">
                Sobre nosotros
              </h2>
              <ul className="mt-8 space-y-4">
                <li className="rounded-2xl bg-[#FAF8F7] p-5 text-base text-slate-700 leading-relaxed">
                  Colaboración con fabricantes y proveedores farmacéuticos para obtener medicamentos de alta calidad.
                </li>
                <li className="rounded-2xl bg-[#FAF8F7] p-5 text-base text-slate-700 leading-relaxed">
                  Establecimiento de acuerdos con farmacias minoristas y hospitales para la distribución de productos.
                </li>
                <li className="rounded-2xl bg-[#FAF8F7] p-5 text-base text-slate-700 leading-relaxed">
                  Implementación de un sistema de entrega eficiente y seguro.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Responsabilidad Social y Ambiental */}
      <section className="py-20 sm:py-28 bg-[#FAF8F7]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-slate-950">
            Responsabilidad Social y Ambiental
          </h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="overflow-hidden rounded-3xl bg-white flex flex-col">
              <div className="aspect-[16/10] overflow-hidden bg-slate-200">
                <img
                  src="/src/assets/images/clk_quality_inspection_1797454061598.jpg"
                  alt="Cumplimiento de regulaciones y estándares farmacéuticos"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-8">
                <p className="text-base text-slate-800 leading-relaxed">
                  Cumplimiento de regulaciones y estándares farmacéuticos para garantizar la seguridad del paciente.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl bg-white flex flex-col">
              <div className="aspect-[16/10] overflow-hidden bg-slate-200">
                <img
                  src="/src/assets/images/clk_pharmacist_advisory_1797454060801.jpg"
                  alt="Programas de donación de medicamentos"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-8">
                <p className="text-base text-slate-800 leading-relaxed">
                  Participación en programas de donación de medicamentos para comunidades necesitadas.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl bg-white flex flex-col">
              <div className="aspect-[16/10] overflow-hidden bg-slate-200">
                <img
                  src="/src/assets/images/clk_warehouse_storage_1797454061100.jpg"
                  alt="Tecnologías sostenibles en la cadena de suministro"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-8">
                <p className="text-base text-slate-800 leading-relaxed">
                  Uso de tecnologías sostenibles en la cadena de suministro y logística.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Productos y Servicios */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-slate-950">
                Productos y Servicios
              </h2>
              <div className="mt-8 space-y-6">
                <div className="rounded-2xl bg-[#FAF8F7] p-6">
                  <h3 className="font-display text-lg font-semibold text-slate-950">
                    Distribución de Medicamentos, Cosméticos y Productos Sanitarios
                  </h3>
                  <p className="mt-2 text-base text-slate-600 leading-relaxed">
                    Ofrecemos una amplia gama de medicamentos de marca y genéricos, incluyendo productos para diversas especialidades médicas.
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FAF8F7] p-6">
                  <h3 className="font-display text-lg font-semibold text-slate-950">
                    Asesoramiento Farmacéutico
                  </h3>
                  <p className="mt-2 text-base text-slate-600 leading-relaxed">
                    Contamos con un equipo interdisciplinario de farmacéuticos y profesionales de la salud para brindar asesoramiento y orientación a nuestros clientes.
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-slate-100 shadow-sm">
                <img
                  src="/src/assets/images/clk_pharmacist_advisory_1797454060801.jpg"
                  alt="Asesoramiento Farmacéutico"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Misión, Visión y Valores */}
      <section className="py-20 sm:py-28 bg-[#FAF8F7]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-slate-950">
            Misión, Visión y Valores
          </h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-3xl bg-white p-8 sm:p-10 shadow-xs">
              <p className="text-xs font-mono uppercase tracking-widest text-sky-700">
                Misión
              </p>
              <p className="mt-4 font-serif text-2xl text-slate-950 leading-snug">
                Proporcionar acceso a medicamentos seguros y de calidad, promoviendo la salud y el bienestar de las comunidades a las que servimos.
              </p>
            </div>
            <div className="rounded-3xl bg-white p-8 sm:p-10 shadow-xs">
              <p className="text-xs font-mono uppercase tracking-widest text-sky-700">
                Visión
              </p>
              <p className="mt-4 font-serif text-2xl text-slate-950 leading-snug">
                Ser líderes en la distribución farmacéutica, contribuyendo a la mejora de la salud global y la calidad de vida de las personas.
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-3xl bg-white p-8 shadow-xs">
            <p className="text-xs font-mono uppercase tracking-widest text-sky-700">
              Valores
            </p>
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {VALUES.map((val) => (
                <div key={val} className="rounded-2xl bg-[#FAF8F7] p-5 text-center">
                  <p className="font-display text-lg font-semibold text-slate-950">
                    {val}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
