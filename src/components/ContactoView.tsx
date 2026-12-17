import { FormEvent, useState } from 'react';
import { AlertCircle, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export function ContactoView() {
  const [topic, setTopic] = useState('Distribución y Compras');
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [ticketId, setTicketId] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: FormErrors = {};
    if (name.trim().length < 3) {
      next.name = 'Introduzca su nombre completo.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Introduzca un correo electrónico válido.';
    }
    if (phone.trim().length > 0 && !/^[+\d\s\-()]{7,18}$/.test(phone.trim())) {
      next.phone = 'Formato de teléfono inválido.';
    }
    if (message.trim().length < 15) {
      next.message = 'Describa su solicitud con al menos 15 caracteres.';
    }

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const subject = encodeURIComponent(`[CLK Pharma] ${topic} - ${name}`);
    const body = encodeURIComponent(
      `Nombre: ${name}\nEmpresa: ${organization || 'No especificada'}\nEmail: ${email}\nTeléfono: ${phone || 'No especificado'}\n\nMensaje:\n${message}`
    );
    window.location.href = `mailto:contacto@Clkpharma.com?subject=${subject}&body=${body}`;
    setTicketId(`CLK-2026-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <section className="bg-[#FAF8F7] border-b border-slate-200">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-28 pb-16 lg:pt-32 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-sky-800">
              Contacto Corporativo · CLK Pharma SRL
            </p>
            <h1
              className="mt-3 font-display font-semibold tracking-tight text-slate-950 leading-[1.1] [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.25rem)' }}
            >
              Hablemos sobre distribución y servicios farmacéuticos.
            </h1>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Nuestro equipo comercial y farmacéutico atiende solicitudes de farmacias, clínicas, hospitales y aliados fabricantes desde nuestras oficinas en Santo Domingo.
            </p>

            <div className="mt-8 pt-6 border-t border-slate-200 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-sky-700 mt-1 shrink-0" />
                <div>
                  <p className="font-semibold text-slate-950">Ubicación</p>
                  <p className="text-slate-600">
                    Santo Domingo, Distrito Nacional, República Dominicana
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-sky-700 mt-1 shrink-0" />
                <div>
                  <p className="font-semibold text-slate-950">Teléfonos</p>
                  <p className="font-mono tabular-nums text-slate-700">
                    809-532-9059 · 809-475-8071
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-sky-700 mt-1 shrink-0" />
                <div>
                  <p className="font-semibold text-slate-950">Correo electrónico</p>
                  <p className="font-mono text-slate-700">contacto@clkpharma.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xs p-6 sm:p-8">
            {ticketId ? (
              <div role="status" className="py-6">
                <div className="flex items-center gap-2 text-emerald-700 text-sm font-semibold">
                  <CheckCircle2 className="h-5 w-5" />
                  <span>Mensaje enviado correctamente</span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-semibold text-slate-950">
                  Solicitud {ticketId} registrada en {topic}
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Gracias, {name}. Nuestro equipo responderá a {email} a la mayor brevedad posible.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setTicketId(null);
                    setName('');
                    setOrganization('');
                    setEmail('');
                    setPhone('');
                    setMessage('');
                  }}
                  className="mt-6 min-h-[42px] px-5 py-2 text-xs font-semibold text-white bg-slate-950 rounded-xs hover:bg-sky-700 cursor-pointer"
                >
                  Enviar otra consulta
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <p className="text-xs font-medium text-slate-800 mb-2">
                    Área de consulta
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xs">
                    {[
                      'Distribución y Compras',
                      'Asesoría Farmacéutica',
                      'Alianzas Comerciales',
                    ].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setTopic(opt)}
                        className={`min-h-[38px] px-3 py-1.5 text-xs font-medium rounded-xs whitespace-nowrap cursor-pointer ${
                          topic === opt
                            ? 'bg-white text-slate-950 shadow-xs'
                            : 'text-slate-600 hover:text-slate-950'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-medium text-slate-800 mb-1.5">
                      Nombre completo *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nombre y apellidos"
                      className={`w-full min-h-[42px] px-3 py-2 text-sm border rounded-xs focus:outline-none focus:ring-2 focus:ring-sky-700 ${
                        errors.name ? 'border-rose-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-rose-700">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="c-org" className="block text-xs font-medium text-slate-800 mb-1.5">
                      Farmacia, clínica o empresa
                    </label>
                    <input
                      id="c-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Opcional"
                      className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-300 rounded-xs focus:outline-none focus:ring-2 focus:ring-sky-700"
                    />
                  </div>

                  <div>
                    <label htmlFor="c-email" className="block text-xs font-medium text-slate-800 mb-1.5">
                      Correo electrónico *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="correo@institucion.com"
                      className={`w-full min-h-[42px] px-3 py-2 text-sm border rounded-xs focus:outline-none focus:ring-2 focus:ring-sky-700 ${
                        errors.email ? 'border-rose-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-rose-700">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="c-phone" className="block text-xs font-medium text-slate-800 mb-1.5">
                      Teléfono
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="809-000-0000"
                      className={`w-full min-h-[42px] px-3 py-2 text-sm border rounded-xs focus:outline-none focus:ring-2 focus:ring-sky-700 ${
                        errors.phone ? 'border-rose-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-rose-700">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="c-msg" className="block text-xs font-medium text-slate-800 mb-1.5">
                    Mensaje *
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Indique los productos, volúmenes o requerimientos de asesoramiento..."
                    className={`w-full px-3 py-2.5 text-sm border rounded-xs focus:outline-none focus:ring-2 focus:ring-sky-700 ${
                      errors.message ? 'border-rose-600' : 'border-slate-300'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-rose-700">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-3 flex justify-end">
                  <button
                    type="submit"
                    className="min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-sky-700 rounded-xs hover:bg-sky-800 transition-colors cursor-pointer"
                  >
                    Enviar mensaje
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
