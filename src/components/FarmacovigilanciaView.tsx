import { FormEvent, useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

const FV_PILLARS = [
  {
    index: '01.',
    title: 'Compromiso con la Seguridad',
    description:
      'Monitoreamos de forma continua el perfil de seguridad de cada producto comercializado, colaborando estrechamente con autoridades sanitarias, médicos y farmacéuticos.',
  },
  {
    index: '02.',
    title: 'Relevancia de la Farmacovigilancia',
    description:
      'La detección temprana de eventos adversos e interacciones inesperadas permite actualizar advertencias clínicas y proteger la seguridad del paciente en la práctica real.',
  },
  {
    index: '03.',
    title: 'Gestión Estructurada de Reportes',
    description:
      'Cada notificación es evaluada bajo criterios de causalidad internacional, documentada con trazabilidad por lote y escalada según los plazos regulatorios vigentes.',
  },
];

export function FarmacovigilanciaView() {
  const [productName, setProductName] = useState('');
  const [batchCode, setBatchCode] = useState('');
  const [severity, setSeverity] = useState<'leve' | 'moderada' | 'grave'>('leve');
  const [reporterEmail, setReporterEmail] = useState('');
  const [eventDescription, setEventDescription] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [caseNumber, setCaseNumber] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      productName.trim().length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reporterEmail.trim()) ||
      eventDescription.trim().length < 20
    ) {
      setErrorMsg(
        'Complete el nombre del producto, un correo electrónico válido y una descripción clínica de al menos 20 caracteres.'
      );
      return;
    }

    setErrorMsg(null);
    const id = Math.floor(10000 + Math.random() * 90000);
    setCaseNumber(`FV-CLK-2026-${id}`);
  };

  return (
    <div>
      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-28 pb-14 lg:pt-32 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-sky-800">
                Seguridad del Paciente · Unidad de Farmacovigilancia
              </p>
              <h1
                className="mt-3 font-display font-semibold tracking-tight text-slate-950 leading-[1.1] [text-wrap:balance]"
                style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.25rem)' }}
              >
                Farmacovigilancia y reporte seguro de reacciones adversas.
              </h1>
              <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-[62ch]">
                Evaluamos, prevenimos y comunicamos cualquier efecto adverso asociado al uso de medicamentos y productos sanitarios distribuidos por CLK Pharma SRL.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden rounded-xs border border-slate-200 bg-slate-100">
                <ImageWithFallback
                  src="/src/assets/images/clk_quality_inspection_1797454061598.jpg"
                  alt="Inspección de lote farmacéutico y trazabilidad de seguridad"
                  className="w-full h-full object-cover"
                  fallbackTitle="Control y Trazabilidad"
                  fallbackSubtitle="Gestión confidencial de notificaciones de farmacovigilancia."
                />
              </div>
            </div>
          </div>

          <div className="mt-14 pt-12 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-6">
            {FV_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="border border-slate-200 bg-slate-50 rounded-xs p-6"
              >
                <span className="font-mono text-xs font-semibold text-sky-700">
                  {pillar.index}
                </span>
                <h2 className="mt-2 font-display text-lg font-semibold text-slate-950">
                  {pillar.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Adverse Event Reporting Form */}
      <section className="bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-white border border-slate-200 rounded-xs p-6 sm:p-10">
            <p className="text-xs font-medium text-sky-800">
              Canal Confidencial de Notificación
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-slate-950">
              Reporte de reacciones adversas o incidentes de calidad
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Dirigido a profesionales sanitarios, farmacias y pacientes. Toda información se procesa bajo estricta confidencialidad médica.
            </p>

            {caseNumber ? (
              <div role="status" className="mt-8 border border-slate-200 bg-slate-50 p-6 rounded-xs">
                <div className="flex items-center gap-2 text-emerald-700 font-semibold text-sm">
                  <CheckCircle2 className="h-5 w-5" />
                  <span>Notificación recibida por Farmacovigilancia</span>
                </div>
                <p className="mt-2 font-mono text-lg font-semibold text-slate-950">
                  Caso {caseNumber}
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Nuestro equipo técnico evaluará el reporte asociado a <strong className="text-slate-900">{productName}</strong> y le contactará a {reporterEmail} en caso de requerir datos clínicos adicionales.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCaseNumber(null);
                    setProductName('');
                    setBatchCode('');
                    setEventDescription('');
                  }}
                  className="mt-5 min-h-[40px] px-4 py-2 text-xs font-semibold text-white bg-slate-950 rounded-xs hover:bg-sky-700 cursor-pointer"
                >
                  Registrar otro reporte
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                {errorMsg && (
                  <div className="flex items-start gap-2 p-3.5 border border-rose-300 bg-rose-50 text-rose-800 text-xs rounded-xs">
                    <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="fv-product" className="block text-xs font-medium text-slate-800 mb-1.5">
                      Medicamento o producto *
                    </label>
                    <input
                      id="fv-product"
                      type="text"
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      placeholder="Nombre comercial o principio activo"
                      className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-300 rounded-xs focus:outline-none focus:ring-2 focus:ring-sky-700"
                    />
                  </div>
                  <div>
                    <label htmlFor="fv-batch" className="block text-xs font-medium text-slate-800 mb-1.5">
                      Número de lote (si está disponible)
                    </label>
                    <input
                      id="fv-batch"
                      type="text"
                      value={batchCode}
                      onChange={(e) => setBatchCode(e.target.value)}
                      placeholder="Ej. L26-0841"
                      className="w-full min-h-[42px] px-3 py-2 text-sm font-mono border border-slate-300 rounded-xs focus:outline-none focus:ring-2 focus:ring-sky-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="fv-email" className="block text-xs font-medium text-slate-800 mb-1.5">
                      Correo electrónico del notificante *
                    </label>
                    <input
                      id="fv-email"
                      type="email"
                      value={reporterEmail}
                      onChange={(e) => setReporterEmail(e.target.value)}
                      placeholder="profesional@clinica.do"
                      className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-300 rounded-xs focus:outline-none focus:ring-2 focus:ring-sky-700"
                    />
                  </div>
                  <div>
                    <span className="block text-xs font-medium text-slate-800 mb-1.5">
                      Clasificación inicial de gravedad
                    </span>
                    <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-xs">
                      {(['leve', 'moderada', 'grave'] as const).map((level) => (
                        <button
                          key={level}
                          type="button"
                          onClick={() => setSeverity(level)}
                          className={`min-h-[34px] text-xs font-medium capitalize rounded-xs cursor-pointer ${
                            severity === level
                              ? 'bg-slate-950 text-white'
                              : 'text-slate-600 hover:text-slate-950'
                          }`}
                        >
                          {level}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="fv-desc" className="block text-xs font-medium text-slate-800 mb-1.5">
                    Descripción de la reacción adversa o incidencia *
                  </label>
                  <textarea
                    id="fv-desc"
                    rows={4}
                    value={eventDescription}
                    onChange={(e) => setEventDescription(e.target.value)}
                    placeholder="Describa síntomas observados, fecha de inicio, dosis administrada y evolución..."
                    className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-xs focus:outline-none focus:ring-2 focus:ring-sky-700"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500">
                    Línea directa: 809-532-9059 · contacto@clkpharma.com
                  </span>
                  <button
                    type="submit"
                    className="min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-sky-700 rounded-xs hover:bg-sky-800 transition-colors cursor-pointer"
                  >
                    Enviar reporte
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
