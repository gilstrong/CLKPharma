export type PageView =
  | 'servicios'
  | 'inicio'
  | 'distribucion'
  | 'farmacovigilancia'
  | 'contacto';

export interface StorageZone {
  id: 'ambiente' | 'frio' | 'cuarentena';
  label: string;
  tempRange: string;
  humidityRange: string;
  rackingType: string;
  labelingProtocol: string;
  inspectionCadence: string;
  description: string;
}

export interface DistributionProduct {
  id: string;
  name: string;
  category: 'sanitizacion' | 'medicamentos' | 'insumos';
  categoryLabel: string;
  presentation: string;
  activeIngredient: string;
  summary: string;
  applications: string[];
  regulatoryCode: string;
  storageReq: string;
}

export const SERVICES_METRICS = [
  {
    value: '100',
    unit: '%',
    label: 'Autenticidad y trazabilidad directa con fabricantes certificados',
  },
  {
    value: '2–8',
    unit: '°C',
    label: 'Control térmico continuo en cadena de frío para perecederos',
  },
  {
    value: '45–60',
    unit: '% HR',
    label: 'Humedad relativa auditada en áreas de almacenamiento GDP',
  },
  {
    value: '24/7',
    unit: 'soporte',
    label: 'Cobertura farmacéutica y recepción de farmacovigilancia',
  },
];

export const DIFFERENTIAL_FEATURES = [
  {
    index: '01.',
    title: 'Calidad Garantizada',
    subtitle: 'Origen certificado y control de autenticidad',
    description:
      'Trabajamos directamente con fabricantes de renombre y plantas certificadas internacionalmente para garantizar la calidad, estabilidad y autenticidad de cada producto farmacéutico y sanitario que distribuimos.',
    image: '/src/assets/images/clk_quality_inspection_1797454061598.jpg',
    imageAlt: 'Verificación de sellos de autenticidad farmacéutica y registrador térmico digital',
    points: [
      'Verificación documental de certificados de análisis (CoA) por cada lote recibido',
      'Trazabilidad integral desde la planta de origen hasta la recepción hospitalaria',
      'Cero intermediarios no autorizados en la cadena de suministro',
    ],
  },
  {
    index: '02.',
    title: 'Accesibilidad',
    subtitle: 'Continuidad terapéutica y eficiencia logística',
    description:
      'Estructuramos acuerdos comerciales competitivos y esquemas de abastecimiento ágil para asegurar que los medicamentos esenciales e insumos médicos lleguen de forma accesible a farmacias, clínicas y pacientes.',
    image: '/src/assets/images/clk_hero_banner_1797454059070.jpg',
    imageAlt: 'Centro corporativo y logístico farmacéutico moderno con fachada acristalada',
    points: [
      'Condiciones competitivas para redes de farmacias minoristas y centros de salud',
      'Portafolio equilibrado entre especialidades de marca, genéricos y sanitizantes',
      'Planificación de inventario para prevenir desabastecimientos regionales',
    ],
  },
  {
    index: '03.',
    title: 'Atención Personalizada',
    subtitle: 'Equipo interdisciplinario de farmacéuticos',
    description:
      'Nuestro equipo de profesionales farmacéuticos está disponible de manera directa para responder consultas técnicas, orientar sobre conservación de productos y brindar asesoramiento personalizado a cada institución cliente.',
    image: '/src/assets/images/clk_pharmacist_advisory_1797454060801.jpg',
    imageAlt: 'Farmacéuticos revisando expedientes regulatorios y especificaciones de medicamentos',
    points: [
      'Asesoría técnica directa sobre equivalencias, dosificación y manejo en farmacia',
      'Acompañamiento regulatorio para compras institucionales y licitaciones',
      'Seguimiento post-entrega ante cualquier requerimiento de calidad o seguridad',
    ],
  },
];

export const STRATEGIC_GOALS = [
  {
    index: '01.',
    horizon: 'Corto plazo',
    title: 'Expansión en mercados locales y regionales',
    description:
      'Ampliar nuestra cobertura logística hacia nuevas provincias y corredores hospitalarios garantizando entregas constantes y tiempos de respuesta predecibles.',
  },
  {
    index: '02.',
    horizon: 'Mediano plazo',
    title: 'Alta calidad a precios competitivos',
    description:
      'Consolidar alianzas directas con laboratorios fabricantes para sostener estándares rigurosos de calidad sin trasladar sobrecostos al sistema de salud.',
  },
  {
    index: '03.',
    horizon: 'Largo plazo',
    title: 'Colaboración con organizaciones de salud y gobiernos',
    description:
      'Participar en programas públicos, redes hospitalarias e iniciativas de acceso sanitario para fortalecer la disponibilidad de medicamentos y saneamiento.',
  },
];

export const STORAGE_ZONES: StorageZone[] = [
  {
    id: 'ambiente',
    label: 'Temperatura Controlada',
    tempRange: '15,0 – 25,0 °C',
    humidityRange: '45 – 60 % HR',
    rackingType: 'Estanterías metálicas selectivas y paletas sanitarias de polietileno',
    labelingProtocol: 'Etiquetado FEFO (First Expired, First Out) con código de barras por ubicación y lote',
    inspectionCadence: 'Lectura automatizada cada 15 min + auditoría física diaria',
    description:
      'Áreas organizadas para maximizar la accesibilidad operativa, separando pasillos de tránsito y ubicaciones de picking con identificación clara de producto, lote y fecha de caducidad.',
  },
  {
    id: 'frio',
    label: 'Cadena de Frío',
    tempRange: '2,0 – 8,0 °C',
    humidityRange: '40 – 55 % HR',
    rackingType: 'Cámaras frigoríficas validadas con sensores redundantes y respaldo eléctrico',
    labelingProtocol: 'Registradores térmicos individuales en despacho y etiquetas de prioridad fría',
    inspectionCadence: 'Monitoreo continuo 24/7 con alerta inmediata ante desviación > 0,5 °C',
    description:
      'Resguardo estricto de productos biológicos, vacunas y perecederos sensibles a excursiones térmicas mediante monitoreo ambiental calificado y rutas de despacho isotérmicas.',
  },
  {
    id: 'cuarentena',
    label: 'Recepción y Cuarentena',
    tempRange: '15,0 – 22,0 °C',
    humidityRange: '≤ 60 % HR',
    rackingType: 'Zona segregada de acceso restringido previo a liberación técnica',
    labelingProtocol: 'Identificación visual explícita de estado (Cuarentena / Liberado / Rechazado)',
    inspectionCadence: 'Inspección documental y física del 100 % de los ingresos antes de estiba',
    description:
      'Área dedicada a la verificación de integridad de empaque, coincidencia documental con el fabricante y validación de condiciones de transporte previas al ingreso al inventario comercial.',
  },
];

export const HIGHLIGHT_PILLARS = [
  {
    index: '01.',
    title: 'Confiabilidad',
    description:
      'Priorizamos la entrega constante y oportuna de productos farmacéuticos a proveedores de atención médica, farmacias minoristas e instalaciones hospitalarias.',
  },
  {
    index: '02.',
    title: 'Garantía de calidad',
    description:
      'Mantenemos un compromiso inquebrantable con medidas estrictas de control para salvaguardar la integridad, eficacia y seguridad de cada producto distribuido.',
  },
  {
    index: '03.',
    title: 'Enfoque centrado en el cliente',
    description:
      'Construimos relaciones sólidas y duraderas comprendiendo las necesidades operativas, frecuencias de reposición y requerimientos específicos de cada cliente.',
  },
  {
    index: '04.',
    title: 'Cumplimiento normativo',
    description:
      'Nos adherimos estrictamente a las regulaciones sanitarias locales y estándares internacionales de buenas prácticas de almacenamiento, distribución y farmacovigilancia.',
  },
];

export const DISTRIBUTION_PRODUCTS: DistributionProduct[] = [
  {
    id: 'ef-chlor',
    name: 'Ef-Chlor',
    category: 'sanitizacion',
    categoryLabel: 'Sanitización y Purificación',
    presentation: 'Tabletas efervescentes de NaDCC (varias concentraciones)',
    activeIngredient: 'Dicloroisocianurato de sodio (NaDCC)',
    summary:
      'Tabletas efervescentes de alta estabilidad diseñadas para la desinfección segura de agua potable, superficies clínicas, equipos hospitalarios e higiene sanitaria.',
    applications: [
      'Potabilización de agua en comunidades, centros de salud y emergencias',
      'Desinfección de superficies hospitalarias y laboratorios sin residuos corrosivos',
      'Dosificación exacta mediante tabletas predosificadas de rápida disolución',
    ],
    regulatoryCode: 'Registro Sanitario Vigente · OMS / NSF',
    storageReq: '15 – 25 °C · Ambiente seco protegido de la humedad',
  },
  {
    id: 'vegi-san',
    name: 'Vegi-San',
    category: 'sanitizacion',
    categoryLabel: 'Sanitización Alimentaria',
    presentation: 'Tabletas / solución sanitizante de grado alimentario',
    activeIngredient: 'Complejo clorinado de liberación controlada',
    summary:
      'Solución especializada para el lavado y desinfección de frutas, verduras y superficies en contacto con alimentos en cocinas hospitalarias, hoteles y hogares.',
    applications: [
      'Eliminación de carga microbiana sin alterar sabor, aroma ni textura',
      'Uso seguro en servicios de nutrición clínica y comedores institucionales',
      'Fácil verificación de concentración mediante dosificación estandarizada',
    ],
    regulatoryCode: 'Apto para contacto alimentario · Grado Sanitario',
    storageReq: '15 – 25 °C · Envase hermético original',
  },
  {
    id: 'rx-marca-genericos',
    name: 'Especialidades Farmacéuticas Rx y Genéricos',
    category: 'medicamentos',
    categoryLabel: 'Medicamentos',
    presentation: 'Comprimidos, inyectables, suspensiones y tópicos',
    activeIngredient: 'Múltiples especialidades terapéuticas certificadas',
    summary:
      'Portafolio integral de medicamentos de marca y genéricos intercambiables procedentes de fabricantes certificados para cardiología, infectología, endocrinología y atención primaria.',
    applications: [
      'Abastecimiento continuo a farmacias comunitarias y farmacias hospitalarias',
      'Gestión estricta de fechas de caducidad bajo rotación FEFO',
      'Soporte técnico de equivalencia farmacéutica por nuestro equipo clínico',
    ],
    regulatoryCode: 'Autorización MSP / Buenas Prácticas GDP',
    storageReq: '15 – 25 °C o 2 – 8 °C según monografía',
  },
  {
    id: 'insumos-cosmetica',
    name: 'Productos Sanitarios y Dermocosmética',
    category: 'insumos',
    categoryLabel: 'Insumos y Dermocosmética',
    presentation: 'Dispositivos médicos descartables y cuidado dermatológico',
    activeIngredient: 'Material médico estéril y formulaciones hipoalergénicas',
    summary:
      'Línea complementaria de productos sanitarios, material de curación, soluciones antisépticas y dermocosmética clínica respaldada por proveedores auditados.',
    applications: [
      'Suministro consolidado para clínicas ambulatorias y consultorios',
      'Control de integridad de empaque estéril en recepción y despacho',
      'Disponibilidad inmediata para reposición semanal programada',
    ],
    regulatoryCode: 'Certificación ISO 13485 / Registro Sanitario',
    storageReq: '15 – 25 °C · Zona limpia clasificada',
  },
];
