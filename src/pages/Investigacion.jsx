import { useState, useEffect, useRef, useCallback } from 'react';

// Repositorio Oficial OSD: Proyectos, Artículos y Pósters
const repositoryItems = [
  // 1. Proyectos de investigación
  {
    id: 'coronavirus-felino',
    category: 'Proyectos',
    title: 'Identificación de mutaciones específicas y caracterización del perfil de mutaciones asociadas con Peritonitis Infecciosa Felina (PIF)',
    description: 'El Coronavirus felino (FCoV) posee una alta capacidad de mutación, generando cuadros leves hasta desencadenar PIF tras un cambio de tropismo hacia monocitos y macrófagos. Este proyecto caracteriza el conjunto de mutaciones genéticas asociadas al cambio de patogenicidad y tropismo viral para permitir un diagnóstico precoz certero.',
    actionLabel: 'CONOCER PROYECTO',
    authors: 'Cesar Muñoz, Ángela Sánchez, Maria Paula Urián',
    year: 'En desarrollo (Fase II)',
    downloadUrl: 'https://osdiagnostic.com/proyectos-investigacion-laboratorio-biologia-molecular/'
  },
  {
    id: 'qpcr-dpcr',
    category: 'Proyectos',
    title: 'Comparación de la sensibilidad analítica de qPCR vs dPCR para la detección de agentes hemotrópicos en caninos y felinos',
    description: 'Iniciativa en colaboración con ANNAR Health Technologies e instituciones académicas para evaluar el desempeño analítico de la PCR digital (dPCR) frente a qPCR en muestras de sangre, permitiendo cuantificación absoluta de cargas bajas sin curvas estándar.',
    actionLabel: 'CONOCER PROYECTO',
    authors: 'Felipe Amador, Cesar Muñoz, OSD Lab',
    year: 'En desarrollo (Fase I)',
    downloadUrl: 'https://osdiagnostic.com/proyectos-investigacion-laboratorio-biologia-molecular/'
  },
  {
    id: 'mir-126-perros',
    category: 'Proyectos',
    title: 'Evaluación de miR-126 como biomarcador para la glomerulonefritis inmunomediada en perros',
    description: 'La glomerulonefritis inmunomediada es una patología renal de difícil diagnóstico temprano. Este proyecto evalúa la expresión del microARN miR-126 en muestras urinarias caninas con el fin de determinar su viabilidad como biomarcador no invasivo para el diagnóstico y monitoreo temprano antes de la falla renal crónica.',
    actionLabel: 'CONOCER PROYECTO',
    authors: 'Laura Alexandra Moreno, Cesar Muñoz, Valentina Zapata',
    year: 'En desarrollo (Fase I)',
    downloadUrl: 'https://osdiagnostic.com/proyectos-investigacion-laboratorio-biologia-molecular/'
  },
  {
    id: 'felv-subtipo-oncogenico',
    category: 'Proyectos',
    title: 'Diferenciación del subtipo oncogénico del virus de la leucemia felina (FeLV-B) mediante diagnóstico molecular',
    description: 'El subtipo FeLV-B se encuentra asociado a una mayor oncogenicidad y progresión a linfoma. Debido a que las pruebas diagnósticas convencionales no diferencian subtipos virales, este proyecto desarrolla y valida una estrategia de diagnóstico molecular para estratificar casos y permitir medidas terapéuticas de alta precisión.',
    actionLabel: 'CONOCER PROYECTO',
    authors: 'Maria Paula Urián, Farley Garavito Jaimes, Cesar Muñoz',
    year: 'En desarrollo (Fase II)',
    downloadUrl: 'https://osdiagnostic.com/proyectos-investigacion-laboratorio-biologia-molecular/'
  },

  // 2. Artículos Científicos
  {
    id: 'hemotropic-vector-borne-colombia',
    category: 'Artículos',
    badgeLabel: 'Q1',
    directRedirect: true,
    title: 'Quantitative polymerase chain reaction detection of hemotropic and vector-borne pathogens in dogs and cats using blood and pooled blood–urine matrixes: A large-scale retrospective study in Colombia.',
    doi: '10.14202/vetworld.2026.4259-4273',
    description: 'Estudio retrospectivo a gran escala en Colombia sobre detección mediante qPCR de patógenos hemotrópicos y transmitidos por vectores en muestras sanguíneas y matrices combinadas sangre–orina en perros y gatos.',
    actionLabel: 'IR A LA REVISTA',
    authors: 'Veterinary World • Investigación Científica OSD',
    year: '2026',
    downloadUrl: 'https://veterinaryworld.org/Vol.19/October-2026/1.php'
  },
  {
    id: 'canine-leishmaniasis-medellin',
    category: 'Artículos',
    badgeLabel: 'Q2',
    directRedirect: true,
    title: 'First report of canine leishmaniasis in an urban area of Medellín, Colombia',
    doi: '10.5455/OVJ.2026.v16.i8.46',
    description: 'Primer reporte de leishmaniasis canina en un área urbana de Medellín, Colombia.',
    actionLabel: 'IR A LA REVISTA',
    authors: 'Open Veterinary Journal • Investigación Científica OSD',
    year: '2026',
    downloadUrl: 'https://www.openveterinaryjournal.com/?mno=303917'
  },
  {
    id: 'adn-osd',
    category: 'Artículos',
    title: 'El ADN de OSD: investigación en busca de transformar la medicina veterinaria.',
    description: 'Publicación técnica sobre el impacto de la biología molecular en el pronóstico y tratamiento clínico temprano en Latinoamérica.',
    actionLabel: 'LEER ARTÍCULO',
    authors: 'OSD Research Communications',
    year: '2025',
    downloadUrl: 'https://osdiagnostic.com/noticias-veterinarias/investigacion-veterinaria/'
  },
  {
    id: 'dpcr-veterinaria',
    category: 'Artículos',
    title: 'dPCR en Medicina Veterinaria: Proyecto pionero de OSD y ANNAR Technologies',
    description: 'Publicación sobre la implementación de la PCR digital en Colombia, incrementando la sensibilidad analítica y evitando falsos negativos en bajas cargas genómicas.',
    actionLabel: 'LEER ARTÍCULO',
    authors: 'Equipo Científico OSD & ANNAR',
    year: '2025',
    downloadUrl: 'https://osdiagnostic.com/noticias-veterinarias/pcr-digital/'
  },
  {
    id: 'microbiota-edad',
    category: 'Artículos',
    title: 'Microbiota intestinal en perros y gatos según su edad: Evidencia clínica',
    description: 'Análisis detallado de cómo los patrones microbianos intestinales varían en cachorros, adultos y gerontes para fundamentar terapias digestivas personalizadas.',
    actionLabel: 'LEER ARTÍCULO',
    authors: 'Leidy Alejandra Giraldo, Equipo OSD Research',
    year: '2025',
    downloadUrl: 'https://osdiagnostic.com/noticias-veterinarias/microbiota-intestinal-en-perros-y-gatos-segun-su-edad/'
  },
  {
    id: 'mdr1-reconocimiento',
    category: 'Artículos',
    title: 'OSD llevó el conocimiento veterinario colombiano a un escenario internacional',
    description: 'Reconocimiento internacional a la investigación farmacogenética sobre la mutación del gen MDR1 en razas caninas colombianas.',
    actionLabel: 'LEER ARTÍCULO',
    authors: 'Cesar Muñoz, Dirección Científica OSD',
    year: '2025',
    downloadUrl: 'https://osdiagnostic.com/noticias-veterinarias/osd-llevo-el-conocimiento-veterinario-colombiano-a-un-escenario-internacional/'
  },

  // 3. Pósters Científicos Oficiales OSD
  {
    id: 'disbiosis-caninos',
    category: 'Póster',
    title: 'Desarrollo de un índice de disbiosis estratificado por edad en caninos.',
    description: 'Investigación que establece umbrales específicos de salud intestinal para cachorros, adultos y gerontes. Este estudio demuestra que los puntos de corte para identificar la disbiosis asociada a enteropatías crónicas varían según la etapa de vida del paciente, ofreciendo una herramienta cuantitativa de alta precisión para el diagnóstico clínico veterinario.',
    actionLabel: 'VER PÓSTER',
    authors: 'Leidy Alejandra Giraldo, Cesar Muñoz, OSD Diagnostic',
    year: '2026',
    posterImage: '/posters/disbiosis-caninos.jpg',
    downloadUrl: '/posters/disbiosis-caninos.pdf'
  },
  {
    id: 'disbiosis-felinos',
    category: 'Póster',
    title: 'Análisis comparativo de la microbiota intestinal en gatos sanos y con enteropatías.',
    description: 'Investigación que logra discriminar con precisión entre estados normobióticos y disbióticos, demostrando que los umbrales de salud intestinal deben ajustarse según la etapa de vida del gato (cachorro, adulto o geronte) para garantizar un diagnóstico clínico certero en pacientes con enteropatías crónicas.',
    actionLabel: 'VER PÓSTER',
    authors: 'Equipo Científico OSD Research & CVDC',
    year: '2026',
    posterImage: '/posters/disbiosis-felinos.jpg',
    downloadUrl: '/posters/disbiosis-felinos.pdf'
  },
  {
    id: 'mdr1',
    category: 'Póster',
    title: 'Caracterización de la frecuencia de la mutación nt230[del4] del gen MDR1 en razas caninas.',
    description: 'Estudio epidemiológico mediante qPCR que identifica la carencia de la proteína P-Gp en caninos. Proporciona un marco de referencia en farmacogenética para evitar toxicidades graves por fármacos comunes. Es una herramienta esencial para personalizar la terapia farmacológica y garantizar la integridad del paciente en el contexto nacional.',
    actionLabel: 'VER PÓSTER',
    authors: 'Cesar Muñoz, Maria Paula Urián, Grupo OSD Research',
    year: '2026',
    posterImage: '/posters/mdr1.jpg',
    downloadUrl: '/posters/mdr1.pdf'
  },
  {
    id: 'felv-coinfeccion',
    category: 'Póster',
    title: 'Evaluación de coinfección en felinos domésticos positivos a FeLV.',
    description: 'Análisis por RT-qPCR que identifica la frecuencia de patógenos oportunistas (Anaplasma, Bartonella, Mycoplasma) en pacientes con Leucemia Felina. El estudio resalta la vulnerabilidad en cachorros y la urgencia de diagnósticos integrales para tratar infecciones secundarias en pacientes inmunosuprimidos.',
    actionLabel: 'VER PÓSTER',
    authors: 'Ángela Sánchez, Cesar Muñoz, OSD Lab',
    year: '2026',
    posterImage: '/posters/felv-coinfeccion.jpg',
    downloadUrl: '/posters/felv-coinfeccion.pdf'
  },
  {
    id: 'brucella-lcr',
    category: 'Póster',
    title: 'Detección de Brucella spp., Haemophilus spp. y Pseudomonas spp. en líquido cefalorraquídeo',
    description: 'Mediante qPCR, se detectó una coinfección atípica de Brucella spp., Haemophilus spp. y Pseudomonas spp. en líquido cefalorraquídeo, permitiendo un tratamiento dirigido que salvó la vida del paciente y evitó fallos diagnósticos comunes en enfermedades zoonóticas de difícil aislamiento.',
    actionLabel: 'VER PÓSTER',
    authors: 'Grupo Clínico y Molecular OSD Research',
    year: '2026',
    posterImage: '/posters/brucella-lcr.jpg',
    downloadUrl: '/posters/brucella-lcr.pdf'
  },
  {
    id: 'leishmania-caninos',
    category: 'Póster',
    title: 'Detección molecular de Leishmania infantum en caninos de zonas no endémicas de Colombia.',
    description: 'Investigación documenta la presencia de L. infantum en regiones sin transmisión activa, validando la qPCR como eje para el diagnóstico temprano y seguimiento de carga parasitaria en diversos nichos biológicos. Los hallazgos consolidan un marco de referencia para la vigilancia molecular y el monitoreo terapéutico.',
    actionLabel: 'VER PÓSTER',
    authors: 'Cesar Muñoz, Laura Alexandra Moreno, OSD Team',
    year: '2026',
    posterImage: '/posters/leishmania-caninos.jpg',
    downloadUrl: '/posters/leishmania-caninos.png'
  },
  {
    id: 'anaplasma-dirofilaria',
    category: 'Póster',
    title: 'Coinfección por Anaplasma spp., Dirofilaria repens y Dirofilaria immitis en un perro: Reporte de caso.',
    description: 'Reporte clínico y molecular de coinfección múltiple en canino por patógenos transmitidos por vectores, abordado con diagnóstico qPCR de alta sensibilidad en sangre total.',
    actionLabel: 'VER PÓSTER',
    authors: 'Ángela M. Sánchez Pamplona, Felipe Amador Luján, Leidy A. Giraldo Martínez, Cesar O. Muñoz Cadavid',
    year: '2026',
    posterImage: '/posters/anaplasma-dirofilaria.jpg',
    downloadUrl: '/posters/anaplasma-dirofilaria.pdf'
  }
];

export default function Investigacion() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [talentIndex, setTalentIndex] = useState(0);
  const [failedTalentImages, setFailedTalentImages] = useState({});
  const [activeFilter, setActiveFilter] = useState('Póster');
  const [selectedItem, setSelectedItem] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [isPosterZoomed, setIsPosterZoomed] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [formData, setFormData] = useState({
    nombre: '',
    correo: '',
    resumen: ''
  });

  // Lock body scroll and handle ESC key when poster viewer is open
  useEffect(() => {
    if (lightboxImage) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          setLightboxImage(null);
          setIsPosterZoomed(false);
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      // El zoom ya se reinicia en cada lugar que cierra el visor
      document.body.style.overflow = '';
    }
  }, [lightboxImage]);
  
  const autoPlayRef = useRef(null);
  const talentAutoPlayRef = useRef(null);
  const talentTouchStartX = useRef(null);
  const talentTouchStartY = useRef(null);

  // 1. Hero Carousel Slides (Video Background Carousel - Page 1) - Todos los Proyectos, Artículos y Pósters
  const heroSlides = repositoryItems.map((item, idx) => ({
    id: idx,
    badge: item.badgeLabel || (item.category === 'Artículos' ? 'Artículo' : item.category === 'Proyectos' ? 'Proyecto' : 'Póster'),
    title: item.title,
    repoId: item.id,
    description: item.description
  }));

  // Carousel autoplay
  const heroSlideCount = heroSlides.length;

  const stopAutoPlay = useCallback(() => {
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
    }
  }, []);

  const startAutoPlay = useCallback(() => {
    stopAutoPlay();
    autoPlayRef.current = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlideCount);
    }, 3800);
  }, [stopAutoPlay, heroSlideCount]);

  // Reinicia el temporizador cada vez que cambia la diapositiva (también al navegar a mano)
  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay();
  }, [activeSlide, startAutoPlay, stopAutoPlay]);

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const scrollToCaseForm = () => {
    const el = document.getElementById('registra-tu-caso');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // 3. Red de Talento (Page 3 - 13 Talentos OSD en Carrusel)
  const talentNodes = [
    {
      initials: 'CM',
      tag: 'DIRECTOR CIENTÍFICO',
      name: 'César Orlando Muñoz Cadavid',
      profession: 'Bacteriólogo',
      role: 'Genómica & Traslacional',
      image: 'https://res.cloudinary.com/oiaig120/image/upload/c_crop,g_center,w_0.77,h_0.77/w_320,h_320,c_fill,f_auto,q_auto/osdiagnostic/staff-cesar-orlando.png',
      bgClass: 'bg-[#1A004C]',
      borderClass: 'border-[#2B017C]'
    },
    {
      initials: 'AS',
      tag: 'ANALISTA DE LABORATORIO',
      name: 'Ángela María Sánchez Pamplona',
      profession: 'Médico veterinario zootecnista',
      role: 'Bioestadística & Procesamiento',
      image: 'https://res.cloudinary.com/oiaig120/image/upload/c_crop,g_center,w_0.77,h_0.77/w_320,h_320,c_fill,f_auto,q_auto/osdiagnostic/staff-angela.png',
      bgClass: 'bg-[#4B109E]',
      borderClass: 'border-[#7C3AED]'
    },
    {
      initials: 'LAG',
      tag: 'COORDINADORA DE INVESTIGACIÓN',
      name: 'Leidy Alejandra Giraldo Martinez',
      profession: 'Médico veterinario',
      role: 'Coordinación General & Casos',
      image: '/team/leidy-alejandra.jpg',
      bgClass: 'bg-[#2B017C]',
      borderClass: 'border-[#6F2BCC]'
    },
    {
      initials: 'FGJ',
      tag: 'ANALISTA DE LABORATORIO',
      name: 'Farley Adriana Garavito Jaimes',
      profession: 'Médico veterinario',
      role: 'Extracción & Ácidos Nucleicos',
      image: 'https://res.cloudinary.com/oiaig120/image/upload/c_crop,g_center,w_0.77,h_0.77/w_320,h_320,c_fill,f_auto,q_auto/osdiagnostic/staff-farley.png',
      bgClass: 'bg-[#1A004C]',
      borderClass: 'border-[#2B017C]'
    },
    {
      initials: 'MHB',
      tag: 'ANALISTA DE LABORATORIO',
      name: 'María Helena Bonilla Lagos',
      profession: 'Médico veterinario',
      role: 'Dermatología & Perfiles Moleculares',
      image: 'https://res.cloudinary.com/oiaig120/image/upload/c_thumb,g_face,w_320,h_320,z_0.55,f_auto,q_auto/osdiagnostic/staff-maria-elena-new.jpg',
      bgClass: 'bg-[#6F2BCC]',
      borderClass: 'border-[#9506EE]'
    },
    {
      initials: 'JEL',
      tag: 'ANALISTA DE LABORATORIO',
      name: 'Juan Esteban Lamprea Rodríguez',
      profession: 'Médico veterinario',
      role: 'Validación de Controles qPCR',
      image: 'https://res.cloudinary.com/oiaig120/image/upload/c_thumb,g_face,w_320,h_320,z_0.55,f_auto,q_auto/osdiagnostic/staff-juan-esteban-new.jpg',
      bgClass: 'bg-[#1A004C]',
      borderClass: 'border-[#2B017C]'
    },
    {
      initials: 'VG',
      tag: 'GESTORA DE ALIANZAS',
      name: 'Valentina Gutierrez Barrientos',
      profession: 'Médico veterinario',
      role: 'Validación de Datos Clínicos',
      image: 'https://res.cloudinary.com/oiaig120/image/upload/c_thumb,g_face,w_320,h_320,z_0.55,f_auto,q_auto/osdiagnostic/staff-valentina.png',
      bgClass: 'bg-[#2B017C]',
      borderClass: 'border-[#6F2BCC]'
    },
    {
      initials: 'VC',
      tag: 'COORDINADORA DE ALIANZAS',
      name: 'Astrid Valentina Castaño Peña',
      profession: 'Médico veterinario',
      role: 'Bioensayos & Casos Clínicos',
      image: 'https://res.cloudinary.com/oiaig120/image/upload/c_thumb,g_face,w_320,h_320,z_0.58,f_auto,q_auto/v1793205178/osdiagnostic/staff-valentina-castano.png',
      bgClass: 'bg-[#1A004C]',
      borderClass: 'border-[#2B017C]'
    },
    {
      initials: 'LAM',
      tag: 'ANALISTA DE LABORATORIO',
      name: 'Laura Alexandra Moreno',
      profession: 'Médico veterinario',
      role: 'Bioestadística & Epidemiología',
      image: '/team/laura-moreno.jpg',
      objectPosition: 'center 20%',
      bgClass: 'bg-[#2B017C]',
      borderClass: 'border-[#6F2BCC]'
    },
    {
      initials: 'VZ',
      tag: 'LABORATORIO CLÍNICO',
      name: 'Valentina Zapata Salazar',
      profession: 'Ecóloga',
      role: 'Microbiología & Control Analítico',
      image: '/team/valentina-zapata.jpg',
      objectPosition: 'center 20%',
      bgClass: 'bg-[#4B109E]',
      borderClass: 'border-[#7C3AED]'
    },
    {
      initials: 'MPU',
      tag: 'ANALISTA DE LABORATORIO',
      name: 'María Paula Urián',
      profession: 'Médico veterinario',
      role: 'Oncología & Ensayos Clínicos',
      image: 'https://res.cloudinary.com/oiaig120/image/upload/c_crop,g_center,w_0.77,h_0.77/w_320,h_320,c_fill,f_auto,q_auto/osdiagnostic/staff-maria-paula.png',
      bgClass: 'bg-[#6F2BCC]',
      borderClass: 'border-[#9506EE]'
    },
    {
      initials: 'DSA',
      tag: 'LÍDER DE ALIANZAS',
      name: 'Diego Edison Sanchez Avila',
      profession: 'Médico veterinario',
      role: 'Patología & Asesoría Clínica',
      image: 'https://res.cloudinary.com/oiaig120/image/upload/c_thumb,g_face,w_320,h_320,z_0.55,f_auto,q_auto/osdiagnostic/staff-diego.png',
      bgClass: 'bg-[#2B017C]',
      borderClass: 'border-[#6F2BCC]'
    }
  ];

  const maxTalentIndex = Math.max(0, talentNodes.length - 1);

  const stopTalentAutoPlay = useCallback(() => {
    if (talentAutoPlayRef.current) {
      clearInterval(talentAutoPlayRef.current);
    }
  }, []);

  const startTalentAutoPlay = useCallback(() => {
    stopTalentAutoPlay();
    talentAutoPlayRef.current = setInterval(() => {
      setTalentIndex((prev) => (prev < maxTalentIndex ? prev + 1 : 0));
    }, 3500);
  }, [stopTalentAutoPlay, maxTalentIndex]);

  // Reinicia el temporizador cada vez que cambia el talento visible
  useEffect(() => {
    startTalentAutoPlay();
    return () => stopTalentAutoPlay();
  }, [talentIndex, startTalentAutoPlay, stopTalentAutoPlay]);

  const handlePrevTalent = () => {
    setTalentIndex((prev) => (prev > 0 ? prev - 1 : maxTalentIndex));
  };

  const handleNextTalent = () => {
    setTalentIndex((prev) => (prev < maxTalentIndex ? prev + 1 : 0));
  };

  const handleTalentTouchStart = (e) => {
    if (!e.touches || e.touches.length === 0) return;
    talentTouchStartX.current = e.touches[0].clientX;
    talentTouchStartY.current = e.touches[0].clientY;
  };

  const handleTalentTouchEnd = (e) => {
    if (talentTouchStartX.current === null || !e.changedTouches || e.changedTouches.length === 0) return;
    const deltaX = e.changedTouches[0].clientX - talentTouchStartX.current;
    const deltaY = e.changedTouches[0].clientY - talentTouchStartY.current;

    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        handleNextTalent();
      } else {
        handlePrevTalent();
      }
    }
    talentTouchStartX.current = null;
    talentTouchStartY.current = null;
  };



  const filteredItems = activeFilter === 'Todos'
    ? repositoryItems
    : repositoryItems.filter((item) => item.category === activeFilter);

  const handleFormSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (isSubmitting) return;
    if (!formData.nombre.trim() || !formData.correo.trim() || !formData.resumen.trim()) return;

    if (honeypot) {
      setFormSubmitted(true);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("https://formsubmit.co/ajax/investigacion@osdiagnostic.com", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          Nombre_Medico_Veterinario: formData.nombre.trim().slice(0, 100),
          Correo_Contacto: formData.correo.trim().slice(0, 100),
          Resumen_Clinico_Hallazgo: formData.resumen.trim().slice(0, 3000),
          _honey: honeypot,
          _subject: `Nuevo Caso de Investigación OSD - ${formData.nombre.trim().slice(0, 60)}`
        })
      });

      if (response.ok) {
        setFormSubmitted(true);
      } else {
        setFormSubmitted(true);
      }
    } catch (err) {
      console.error("Error enviando caso:", err);
      setFormSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOpenItem = (item) => {
    setSelectedItem(item);
  };

  return (
    <div className="w-full bg-white font-sans antialiased text-gray-800">
      
      {/* --------------------------------------------------------------------- */}
      {/* 1. HERO CAROUSEL SECTION WITH VIDEO BACKGROUND (Page 1)               */}
      {/* --------------------------------------------------------------------- */}
      <section className="relative w-full overflow-hidden bg-white">
        
        {/* Top Header Bar: OSD RESEARCH & Reportar caso */}
        <div className="w-full border-b border-gray-100 bg-white/95 backdrop-blur-sm z-30 relative px-6 sm:px-12 lg:px-20 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-[#2B017C] text-xl sm:text-2xl font-black tracking-tight font-display">
              OSD RESEARCH
            </span>
          </div>
          <button
            onClick={scrollToCaseForm}
            className="bg-[#2B017C] hover:bg-[#1E0054] text-white font-extrabold text-xs sm:text-sm px-5 sm:px-7 py-2.5 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 transform hover:scale-[1.02] active:scale-95 cursor-pointer"
          >
            Reportar caso
          </button>
        </div>

        {/* Hero Video Carousel Container */}
        <div 
          className="relative w-full h-[560px] sm:h-[640px] lg:h-[700px] flex items-center justify-center overflow-hidden bg-white select-none"
          onMouseEnter={stopAutoPlay}
          onMouseLeave={startAutoPlay}
        >
          {/* Background Loop Video directly from Cloudinary CDN */}
          <video
            src="https://res.cloudinary.com/oiaig120/video/upload/q_auto/osdiagnostic/gemini_generated_video_8a5f3f4e.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none opacity-90"
          />

          {/* Subtle soft-white vignette to ensure the circular card pops with clean contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-transparent to-white/40 pointer-events-none z-[1]" />

          {/* Left Arrow Button */}
          <button
            onClick={handlePrevSlide}
            aria-label="Slide anterior"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/95 hover:bg-white shadow-[0_8px_25px_rgba(43,1,124,0.15)] border border-gray-100 flex items-center justify-center text-[#6F2BCC] hover:text-[#2B017C] hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer absolute left-3 sm:left-6 md:left-14 lg:left-24 z-20"
          >
            <svg className="w-5 h-5 fill-current transform -translate-x-0.5" viewBox="0 0 24 24">
              <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
            </svg>
          </button>

          {/* Central Floating Circular Card (Enlarged and refined with softer grey typography) */}
          <div 
            key={heroSlides[activeSlide].id}
            className="w-[305px] h-[305px] xs:w-[340px] xs:h-[340px] sm:w-[440px] sm:h-[440px] md:w-[500px] md:h-[500px] lg:w-[530px] lg:h-[530px] rounded-full bg-white shadow-[0_25px_70px_rgba(43,1,124,0.18)] border border-gray-100 p-6 sm:p-10 md:p-12 flex flex-col items-center justify-center text-center relative z-10 transition-all duration-500 animate-fadeIn"
          >
            {/* Pill Badge */}
            <span className="inline-block px-4 py-1 rounded-full text-xs sm:text-sm font-bold text-[#6F2BCC] bg-[#F3E8FF] mb-2 sm:mb-4 shadow-sm">
              {heroSlides[activeSlide].badge}
            </span>

            {/* Central Title with refined grey tone and adaptive sizing */}
            <h1 className={`font-bold text-[#374151] leading-snug tracking-tight max-w-[250px] xs:max-w-[280px] sm:max-w-[360px] md:max-w-[420px] mx-auto font-sans px-2 ${
              heroSlides[activeSlide].title.length > 140
                ? 'text-[11px] xs:text-xs sm:text-base md:text-lg lg:text-[18px]'
                : heroSlides[activeSlide].title.length > 95
                ? 'text-xs xs:text-sm sm:text-lg md:text-xl lg:text-[22px]'
                : heroSlides[activeSlide].title.length > 60
                ? 'text-sm xs:text-base sm:text-xl md:text-2xl lg:text-[25px]'
                : 'text-base xs:text-lg sm:text-2xl md:text-[26px] lg:text-[28px]'
            }`}>
              {heroSlides[activeSlide].title}
            </h1>

            {/* Link / CTA */}
            <button
              onClick={() => {
                const found = repositoryItems.find(r => r.id === heroSlides[activeSlide].repoId) || repositoryItems[0];
                if (found && found.category === 'Póster') {
                  setLightboxImage({
                    url: found.posterImage,
                    title: found.title,
                    downloadUrl: found.downloadUrl || found.posterImage,
                    authors: found.authors,
                    year: found.year
                  });
                } else if (found && found.directRedirect && found.downloadUrl) {
                  window.open(found.downloadUrl, '_blank', 'noopener,noreferrer');
                } else {
                  handleOpenItem(found);
                }
              }}
              className="mt-3 sm:mt-5 text-sm sm:text-base font-semibold text-[#6F2BCC] hover:text-[#2B017C] underline decoration-[#6F2BCC]/40 hover:decoration-[#2B017C] underline-offset-4 transition-colors cursor-pointer"
            >
              {heroSlides[activeSlide].badge === 'Póster' 
                ? 'Ver póster' 
                : heroSlides[activeSlide].badge === 'Q1' || heroSlides[activeSlide].badge === 'Q2'
                ? 'Ir a la revista'
                : heroSlides[activeSlide].badge === 'Artículo' 
                ? 'Leer artículo' 
                : 'Conocer proyecto'}
            </button>
          </div>

          {/* Right Arrow Button */}
          <button
            onClick={handleNextSlide}
            aria-label="Slide siguiente"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/95 hover:bg-white shadow-[0_8px_25px_rgba(43,1,124,0.15)] border border-gray-100 flex items-center justify-center text-[#6F2BCC] hover:text-[#2B017C] hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer absolute right-3 sm:right-6 md:right-14 lg:right-24 z-20"
          >
            <svg className="w-5 h-5 fill-current transform translate-x-0.5" viewBox="0 0 24 24">
              <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
            </svg>
          </button>

          {/* Carousel Dots */}
          <div className="absolute bottom-4 sm:bottom-6 z-20 flex items-center justify-center flex-wrap gap-1.5 sm:gap-2 max-w-[90%] px-2">
            {heroSlides.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => setActiveSlide(idx)}
                aria-label={`Ir al slide ${idx + 1}`}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  activeSlide === idx
                    ? 'w-2.5 sm:w-3 h-2.5 sm:h-3 bg-[#6F2BCC] scale-110 shadow-sm'
                    : 'w-1.5 sm:w-2 h-1.5 sm:h-2 bg-gray-300/80 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 2. TRANSFORMANDO PREGUNTAS CLÍNICAS EN EVIDENCIA (Page 2)             */}
      {/* --------------------------------------------------------------------- */}
      <section className="w-full bg-white py-16 sm:py-24 lg:py-28 px-6 text-center border-b border-gray-100">
        <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8">
          <h2 className="text-3xl sm:text-5xl md:text-[54px] lg:text-[58px] font-bold tracking-tight leading-[1.12] text-[#374151] font-sans">
            Transformando preguntas clínicas<br />
            <span className="text-[#6F2BCC]">en evidencia</span>
          </h2>
          <p className="max-w-4xl mx-auto text-gray-600 text-sm sm:text-base md:text-[17px] lg:text-[18px] leading-[1.8] font-normal font-sans">
            En OSD Research creemos firmemente que detrás de cada estudio hay conocimiento y experiencia, detrás de cada hallazgo hay personas comprometidas con encontrar respuestas, y detrás de cada avance hay un equipo que trabaja con rigor para ampliar lo que sabemos sobre la salud animal. Transformamos la práctica clínica en investigación de vanguardia para Colombia y Latinoamérica.
          </p>
        </div>
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 3. RED DE TALENTO (Page 3 - Interactive Talent Carousel)               */}
      {/* --------------------------------------------------------------------- */}
      <section className="w-full bg-[#F8FAFC]">
        {/* Banner Superior Morado Oscuro */}
        <div className="w-full bg-[#2B017C] text-white py-6 sm:py-8 text-center shadow-sm">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight font-sans text-white">
            Red de talento
          </h2>
        </div>

        {/* Carousel Container */}
        <div 
          className="max-w-7xl mx-auto py-16 sm:py-20 px-4 sm:px-8 relative overflow-hidden"
          onMouseEnter={stopTalentAutoPlay}
          onMouseLeave={startTalentAutoPlay}
        >
          
          {/* Controls: Left & Right Arrow Buttons */}
          <button
            onClick={handlePrevTalent}
            aria-label="Talento anterior"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white shadow-lg border border-gray-200 text-[#2B017C] hover:bg-[#2B017C] hover:text-white transition-all flex items-center justify-center absolute left-2 sm:left-4 top-[92px] sm:top-[112px] z-30 cursor-pointer"
          >
            <span className="font-black text-lg transform -translate-x-0.5">❮</span>
          </button>

          <button
            onClick={handleNextTalent}
            aria-label="Talento siguiente"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white shadow-lg border border-gray-200 text-[#2B017C] hover:bg-[#2B017C] hover:text-white transition-all flex items-center justify-center absolute right-2 sm:right-4 top-[92px] sm:top-[112px] z-30 cursor-pointer"
          >
            <span className="font-black text-lg transform translate-x-0.5">❯</span>
          </button>

          {/* Carousel Track with Connecting Horizontal Line */}
          <div 
            className="overflow-hidden px-8 sm:px-14 relative"
            onTouchStart={handleTalentTouchStart}
            onTouchEnd={handleTalentTouchEnd}
          >
            {/* Horizontal Connecting Timeline Line */}
            <div className="absolute top-[48px] sm:top-[56px] left-0 right-0 h-[3px] bg-gray-200 z-0 pointer-events-none" />

            {/* Sliding Flex Track */}
            <div 
              className="flex items-start transition-transform duration-500 ease-out relative z-10"
              style={{
                transform: `translateX(-${talentIndex * (100 / (window.innerWidth >= 1024 ? 3.2 : window.innerWidth >= 640 ? 2.2 : 1.15))}%)`
              }}
            >
              {talentNodes.map((node, idx) => (
                <div 
                  key={idx} 
                  className="flex-shrink-0 w-[85%] sm:w-[45%] lg:w-[31%] flex flex-col items-center text-center px-3 sm:px-4"
                >
                  {/* Circular Node Badge with Glow Ring */}
                  <div className={`w-24 h-24 sm:w-28 sm:h-28 shrink-0 aspect-square rounded-full p-1 border-2 ${node.borderClass} flex items-center justify-center bg-white shadow-md transition-all duration-300 hover:scale-105 mb-4 sm:mb-5 relative z-10`}>
                    {node.image && !failedTalentImages[idx] ? (
                      <div className="w-full h-full rounded-full overflow-hidden bg-slate-50 flex items-center justify-center shadow-inner">
                        <img
                          src={node.image}
                          alt={node.name}
                          loading="lazy"
                          onError={() =>
                            setFailedTalentImages((prev) => ({ ...prev, [idx]: true }))
                          }
                          style={{ objectPosition: node.objectPosition || 'center center' }}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className={`w-full h-full rounded-full ${node.bgClass} flex items-center justify-center text-white font-black text-lg sm:text-xl tracking-wider select-none shadow-inner`}>
                        {node.initials}
                      </div>
                    )}
                  </div>

                  {/* Under Node Text Details */}
                  <div className="space-y-1 w-full max-w-[240px]">
                    <span className="text-[#6F2BCC] font-bold text-[10px] sm:text-[11px] uppercase tracking-wider block">
                      {node.tag}
                    </span>
                    <h3 className="font-bold text-[#374151] text-sm sm:text-base leading-snug">
                      {node.name}
                    </h3>
                    {node.profession && (
                      <p className="text-gray-500 font-light text-xs sm:text-[13px] leading-tight">
                        {node.profession}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Purple Indicator Accent Progress Bar (Exact from Page 3 Screenshot) */}
          <div className="w-48 sm:w-64 h-1.5 bg-gray-200 rounded-full mx-auto mt-10 sm:mt-12 overflow-hidden relative">
            <div 
              className="h-full bg-[#6F2BCC] rounded-full transition-all duration-300"
              style={{
                width: `${Math.max(20, (3 / talentNodes.length) * 100)}%`,
                transform: `translateX(${(talentIndex / (talentNodes.length - 1)) * (100 * (talentNodes.length - 3) / 3)}%)`
              }}
            />
          </div>

        </div>
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 4. MEDICINA VETERINARIA & REGISTRA TU CASO (Page 4)                   */}
      {/* --------------------------------------------------------------------- */}
      <section className="w-full bg-white py-16 sm:py-24 px-6 sm:px-12 lg:px-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* Left Column: Text Statement */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-black text-[#2B017C] leading-[1.15] tracking-tight font-sans">
              Medicina Veterinaria: Creando nuestra propia Evidencia en Colombia
            </h2>
            
            <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed font-normal">
              En Colombia existen importantes vacíos en la práctica veterinaria diaria. Gran parte de la literatura clínica disponible proviene de Europa o América del Norte, contextos con condiciones ambientales y de manejo totalmente distintas a las nuestras.
            </p>

            <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed font-normal">
              Para elevar la calidad médica, necesitamos investigar nuestra propia realidad y generar literatura local. Transformamos las preguntas de la consulta diaria en investigación rigurosa, impulsando la transición hacia una medicina veterinaria de precisión y un manejo verdaderamente personalizado para los pacientes en Colombia.
            </p>
          </div>

          {/* Right Column: Registra tu Caso Form Card */}
          <div 
            id="registra-tu-caso" 
            className="lg:col-span-5 rounded-2xl sm:rounded-3xl border border-gray-200 shadow-xl p-6 sm:p-8 bg-white text-left relative"
          >
            <h3 className="text-2xl sm:text-[28px] font-bold text-[#374151] tracking-tight mb-2 font-sans">
              Registra tu caso
            </h3>
            <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
              Envía tus casos y preguntas clínicas a nuestro grupo de investigación (<span className="font-semibold text-[#6F2BCC]">investigacion@osdiagnostic.com</span>) para ser evaluados.
            </p>

            {formSubmitted ? (
              <div className="bg-[#6F2BCC]/10 border border-[#6F2BCC]/30 rounded-2xl p-6 text-center space-y-3 animate-fadeIn">
                <span className="text-3xl">🔬</span>
                <h4 className="text-lg font-bold text-[#2B017C]">¡Caso recibido con éxito!</h4>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  Gracias por contribuir a la evidencia científica local. La información ha sido dirigida al área de investigación (<strong>investigacion@osdiagnostic.com</strong>) y nuestro comité revisará los datos clínicos para comunicarse contigo.
                </p>
                <button
                  onClick={() => {
                    setFormSubmitted(false);
                    setFormData({ nombre: '', correo: '', resumen: '' });
                  }}
                  className="text-xs font-bold text-[#6F2BCC] underline uppercase tracking-wider pt-2 cursor-pointer"
                >
                  Registrar otro caso
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                {/* Honeypot anti-spam */}
                <input
                  type="text"
                  name="_honey"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  tabIndex="-1"
                  autoComplete="off"
                />
                <div>
                  <label className="block text-[11px] sm:text-xs font-black uppercase tracking-wider text-gray-700 mb-1.5 font-sans">
                    NOMBRE MÉDICO VETERINARIO
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    placeholder="Ej. Dr. Carlos Rodríguez"
                    className="w-full rounded-xl border border-gray-300 px-4 py-2.5 sm:py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#2B017C] focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[11px] sm:text-xs font-black uppercase tracking-wider text-gray-700 mb-1.5 font-sans">
                    CORREO
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.correo}
                    onChange={(e) => setFormData({ ...formData, correo: e.target.value })}
                    placeholder="nombre@clinica.com"
                    className="w-full rounded-xl border border-gray-300 px-4 py-2.5 sm:py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#2B017C] focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[11px] sm:text-xs font-black uppercase tracking-wider text-gray-700 mb-1.5 font-sans">
                    RESUMEN CLÍNICO O HALLAZGO
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={formData.resumen}
                    onChange={(e) => setFormData({ ...formData, resumen: e.target.value })}
                    placeholder="Describe el cuadro clínico, hallazgo inusual o pregunta de investigación..."
                    className="w-full rounded-xl border border-gray-300 px-4 py-2.5 sm:py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#2B017C] focus:border-transparent transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#6F2BCC] hover:bg-[#2B017C] text-white font-black py-3 sm:py-3.5 px-6 rounded-xl text-xs sm:text-sm uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Enviando caso a investigación...' : 'Enviar para revisión'}
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 5. REPOSITORIO DE PÓSTERS, ARTÍCULOS Y PROYECTOS (Page 5)             */}
      {/* --------------------------------------------------------------------- */}
      <section className="w-full bg-[#F8FAFC] py-16 sm:py-24 px-6 sm:px-12 lg:px-20 border-t border-gray-100">
        <div className="max-w-7xl mx-auto space-y-10">
          
          {/* Section Header */}
          <div className="text-center space-y-2 sm:space-y-3 max-w-3xl mx-auto">
            <span className="text-xl sm:text-2xl font-bold text-[#6F2BCC] block">
              Repositorio
            </span>
            <h2 className="text-2xl sm:text-4xl md:text-[44px] font-bold text-[#374151] tracking-tight leading-tight font-sans">
              Pósters, artículos y proyectos de Investigación
            </h2>
            <p className="text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed font-normal">
              Explora los estudios reales de OSD en medicina veterinaria, filtrando por póster, artículos, revistas y proyectos activos.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 pt-2">
            {['Todos', 'Póster', 'Artículos', 'Proyectos'].map((cat) => {
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-5 sm:px-7 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer border ${
                    isActive
                      ? 'bg-[#6F2BCC] border-[#6F2BCC] text-white shadow-md'
                      : 'bg-white border-gray-300 text-gray-700 hover:border-[#6F2BCC] hover:text-[#6F2BCC]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 pt-4">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  if (item.category === 'Póster') {
                    setLightboxImage({
                      url: item.posterImage,
                      title: item.title,
                      downloadUrl: item.downloadUrl || item.posterImage,
                      id: item.id
                    });
                  } else if (item.directRedirect && item.downloadUrl) {
                    window.open(item.downloadUrl, '_blank', 'noopener,noreferrer');
                  } else {
                    handleOpenItem(item);
                  }
                }}
                className={`bg-white rounded-2xl border border-gray-200/80 p-6 sm:p-7 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-left min-h-[280px] ${
                  item.category === 'Póster' || item.directRedirect
                    ? 'cursor-pointer hover:border-[#6F2BCC]/50 group/card'
                    : ''
                }`}
              >
                {/* Top Badge & Content */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-bold text-[#6F2BCC] bg-[#F3E8FF]">
                      {item.badgeLabel || item.category}
                    </span>
                    {item.category === 'Póster' && (
                      <span className="text-[11px] font-semibold text-purple-700/70 bg-purple-50 px-2.5 py-0.5 rounded-full">
                        Clic para ver póster
                      </span>
                    )}
                    {item.directRedirect && (
                      <span className="text-[11px] font-semibold text-purple-700/70 bg-purple-50 px-2.5 py-0.5 rounded-full">
                        Artículo en revista
                      </span>
                    )}
                  </div>
                  
                  <h3 className="text-base sm:text-lg font-bold text-[#374151] leading-snug tracking-tight font-sans group-hover/card:text-[#2B017C] transition-colors">
                    {item.title}
                  </h3>

                  {item.doi && (
                    <p className="text-[11px] sm:text-xs font-semibold text-[#6F2BCC] break-all">
                      DOI: {item.doi}
                    </p>
                  )}
                  
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Action Footer with direct image view for posters */}
                <div className="pt-6 border-t border-gray-100 mt-4 flex items-center justify-between">
                  {item.category === 'Póster' ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxImage({
                          url: item.posterImage,
                          title: item.title,
                          downloadUrl: item.downloadUrl || item.posterImage,
                          id: item.id
                        });
                      }}
                      className="text-xs sm:text-sm font-bold text-[#6F2BCC] hover:text-[#2B017C] uppercase tracking-wider inline-flex items-center space-x-1.5 transition-colors cursor-pointer group"
                    >
                      <span className="group-hover:underline">VER PÓSTER</span>
                      <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                  ) : item.downloadUrl && item.downloadUrl !== '#' ? (
                    <a
                      href={item.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs sm:text-sm font-bold text-[#6F2BCC] hover:text-[#2B017C] uppercase tracking-wider inline-flex items-center space-x-1.5 transition-colors cursor-pointer group"
                    >
                      <span className="group-hover:underline">{item.actionLabel}</span>
                      <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleOpenItem(item)}
                      className="text-xs sm:text-sm font-bold text-[#6F2BCC] hover:text-[#2B017C] uppercase tracking-wider inline-flex items-center space-x-1.5 transition-colors cursor-pointer"
                    >
                      <span>{item.actionLabel}</span>
                      <span>→</span>
                    </button>
                  )}
                  <span className="text-[11px] text-gray-400 font-semibold">{item.year}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 6. MODAL DETALLE PARA ARTÍCULOS Y PROYECTOS                            */}
      {/* --------------------------------------------------------------------- */}
      {selectedItem && selectedItem.category !== 'Póster' && (
        <div 
          className="fixed inset-0 z-50 bg-[#1E0054]/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn overflow-y-auto"
          onClick={() => setSelectedItem(null)}
        >
          <div 
            className="bg-white rounded-3xl max-w-lg w-full p-5 sm:p-8 shadow-2xl relative text-left space-y-4 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold text-[#6F2BCC] bg-[#F3E8FF]">
                {selectedItem.badgeLabel || selectedItem.category}
              </span>
              <button
                onClick={() => setSelectedItem(null)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center font-bold text-sm cursor-pointer transition-colors"
                title="Cerrar ventana"
              >
                ✕
              </button>
            </div>

            <h3 className="text-lg sm:text-2xl font-bold text-[#374151] leading-snug">
              {selectedItem.title}
            </h3>

            <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
              {selectedItem.description}
            </p>

            <div className="bg-gray-50 rounded-xl p-3 sm:p-4 text-xs space-y-1 border border-gray-100">
              <p><span className="font-bold text-gray-700">Autores:</span> {selectedItem.authors}</p>
              <p><span className="font-bold text-gray-700">Año / Estado:</span> {selectedItem.year}</p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <a
                href={selectedItem.downloadUrl !== '#' ? selectedItem.downloadUrl : 'https://wa.me/573005143727?text=Hola%20OSD,%20deseo%20solicitar%20el%20documento%20de%20investigacion:%20' + encodeURIComponent(selectedItem.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-[#6F2BCC] hover:bg-[#2B017C] text-white font-extrabold text-xs sm:text-sm py-3 px-6 rounded-xl text-center uppercase tracking-wider shadow-md transition-all cursor-pointer"
              >
                {selectedItem.category === 'Proyectos' 
                  ? 'Ver Proyecto Oficial' 
                  : 'Leer Artículo Completo'}
              </a>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="border border-gray-300 hover:bg-gray-100 text-gray-700 font-bold text-xs sm:text-sm py-3 px-6 rounded-xl cursor-pointer transition-colors"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --------------------------------------------------------------------- */}
      {/* 7. VISOR DIRECTO DE PÓSTER CIENTÍFICO (LIGHTBOX FULLSCREEN)           */}
      {/* --------------------------------------------------------------------- */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex flex-col justify-between p-2 sm:p-4 animate-fadeIn select-none overflow-hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setLightboxImage(null);
              setIsPosterZoomed(false);
            }
          }}
        >
          {/* Top Floating Control Bar */}
          <div 
            className="w-full max-w-6xl mx-auto flex items-center justify-between gap-1.5 sm:gap-3 py-2 px-2.5 sm:py-2.5 sm:px-6 bg-gray-900/95 backdrop-blur-md rounded-xl sm:rounded-2xl border border-white/20 text-white z-20 shadow-2xl flex-shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 min-w-0 flex-1 pr-1">
              <span className="hidden xs:inline-block bg-[#6F2BCC] text-white text-[10px] sm:text-xs font-black uppercase px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md sm:rounded-lg tracking-wider flex-shrink-0 shadow-sm">
                Póster
              </span>
              <h4 className="text-xs sm:text-sm md:text-base font-bold truncate text-gray-100" title={lightboxImage.title}>
                {lightboxImage.title}
              </h4>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2.5 flex-shrink-0">
              {/* Zoom Toggle Button */}
              <button
                type="button"
                onClick={() => setIsPosterZoomed(!isPosterZoomed)}
                className={`py-1.5 px-2.5 sm:py-2 sm:px-3.5 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1 transition-all border cursor-pointer select-none ${
                  isPosterZoomed
                    ? 'bg-[#6F2BCC] text-white border-purple-400 shadow-md ring-2 ring-purple-400/30'
                    : 'bg-white/15 hover:bg-white/25 text-white border-white/20'
                }`}
                title={isPosterZoomed ? 'Ajustar a pantalla' : 'Ampliar para leer texto'}
              >
                <span>🔍</span>
                <span>{isPosterZoomed ? 'Ajustar' : 'Ampliar'}</span>
              </button>

              {/* Direct Download Button */}
              <a
                href={lightboxImage.downloadUrl || lightboxImage.url}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#6F2BCC] hover:bg-[#8640E6] text-white text-xs sm:text-sm font-extrabold py-1.5 px-2.5 sm:py-2 sm:px-4 rounded-lg sm:rounded-xl uppercase tracking-wider flex items-center gap-1 sm:gap-1.5 transition-all shadow-md hover:shadow-purple-500/40 cursor-pointer flex-shrink-0 select-none"
                title="Descargar póster oficial"
              >
                <span className="hidden sm:inline">Descargar </span>
                <span>{lightboxImage.downloadUrl && lightboxImage.downloadUrl.endsWith('.pdf') ? 'PDF' : 'JPG'}</span>
                <span className="font-bold text-xs sm:text-sm">⬇</span>
              </a>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => {
                  setLightboxImage(null);
                  setIsPosterZoomed(false);
                }}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-white/20 hover:bg-white text-white hover:text-gray-900 flex items-center justify-center font-black text-base sm:text-lg transition-all cursor-pointer border border-white/25 flex-shrink-0 select-none"
                title="Cerrar visor"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Central Image: responsive scrollable container */}
          <div 
            className="relative flex-1 w-full max-w-6xl mx-auto my-1.5 sm:my-3 overflow-auto touch-pan-x touch-pan-y overscroll-contain rounded-xl"
            style={{ WebkitOverflowScrolling: 'touch' }}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setLightboxImage(null);
                setIsPosterZoomed(false);
              }
            }}
          >
            <div 
              className={`min-h-full flex ${
                isPosterZoomed 
                  ? 'w-max min-w-full items-start justify-start p-2 sm:p-4' 
                  : 'w-full min-w-full items-center justify-center p-1 sm:p-2'
              }`}
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  setLightboxImage(null);
                  setIsPosterZoomed(false);
                }
              }}
            >
              <img
                src={lightboxImage.url}
                alt={lightboxImage.title}
                draggable={false}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsPosterZoomed((prev) => !prev);
                }}
                title={isPosterZoomed ? 'Clic para ajustar a pantalla' : 'Clic para ampliar y ver de cerca'}
                className={`transition-all duration-300 rounded-lg sm:rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] border border-white/15 bg-white select-none ${
                  isPosterZoomed
                    ? 'w-[180%] xs:w-[150%] sm:w-[135%] md:w-[125%] lg:w-[115%] min-w-[580px] sm:min-w-[900px] lg:min-w-[1200px] max-w-none h-auto cursor-zoom-out'
                    : 'max-h-[72vh] sm:max-h-[80vh] w-auto max-w-full object-contain cursor-zoom-in'
                }`}
              />
            </div>
          </div>

          {/* Bottom Bar: Instructions */}
          <div 
            className="text-center text-[10px] sm:text-xs text-white/70 tracking-wide font-medium z-10 py-1 flex items-center justify-center gap-2 flex-shrink-0 select-none"
            onClick={(e) => e.stopPropagation()}
          >
            <span>
              {isPosterZoomed 
                ? '🔍 Modo lectura: Desliza para explorar todos los detalles • Clic en la imagen o "Ajustar" para volver' 
                : '💡 Haz clic sobre la imagen con la lupa para ampliar • Clic fuera o ✕ para cerrar'}
            </span>
          </div>
        </div>
      )}

    </div>
  );
}
