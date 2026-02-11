export const clinic = {
  // === IDENTIDAD ===
  name: "Fisioterapia Daniel Pescador",
  tagline: "Tu Fisioterapeuta de Confianza en Albacete",
  description: "Fisioterapia Daniel Pescador es una clínica de fisioterapia en Albacete especializada en terapia manual, fisioterapia deportiva y rehabilitación. Más de 5.000 pacientes satisfechos con valoración de 5 estrellas. Pide tu cita.",

  // === PALETA (Premium Dorado/Negro - del logo) ===
  colors: {
    primary: "#C4963C",      // Dorado cálido (logo)
    secondary: "#1A1A1A",    // Negro profundo (fondo logo)
    accent: "#D4AA5C",       // Dorado claro
    neutral: "#FAF8F5",      // Crema cálido
  },

  // === CONTACTO ===
  phone: "698 92 92 54",
  whatsapp: "+34698929254",
  whatsappMessage: "Hola Daniel, me gustaría pedir cita para una sesión de fisioterapia.",
  email: "info@fisioterapiadanielpescador.es",

  // === UBICACIÓN ===
  address: {
    street: "C. de San Agustín, 27",
    city: "Albacete",
    province: "Albacete",
    postalCode: "02001",
    country: "España",
  },
  googleMapsUrl: "https://maps.google.com/?q=Fisioterapia+Daniel+Pescador+Albacete",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3113.5!2d-1.8565!3d38.9960!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd665e54e43a9b37%3A0x0!2sC.+de+San+Agust%C3%ADn%2C+27%2C+02001+Albacete!5e0!3m2!1ses!2ses!4v1",
  coordinates: { lat: 38.9960, lng: -1.8565 },

  // === HORARIOS ===
  schedule: [
    { days: "Lunes - Viernes", hours: "9:00 - 21:00" },
    { days: "Sábado", hours: "Cerrado" },
    { days: "Domingo", hours: "Cerrado" },
  ],

  // === REDES SOCIALES ===
  social: {
    instagram: "https://www.instagram.com/fisioterapia_daniel_pescador/",
    facebook: null as string | null,
    linkedin: null as string | null,
    tiktok: null as string | null,
  },

  // === RESEÑAS GOOGLE ===
  reviews: {
    rating: 5.0,
    count: 5067,
    url: "#",
    featured: [
      {
        author: "Maria Collado Sotoca",
        rating: 5,
        text: "Supera expectativas, desde el minuto uno te hace sentir muy cómoda, trata cualquier dolencia con gran profesionalidad, se adapta a los horarios sin dificultad.",
        date: "hace 2 años",
      },
      {
        author: "Arantxa Ramirez",
        rating: 5,
        text: "Me faltarían calificativos para describir la profesionalidad de Daniel. Dispone de amplios conocimientos localizando el origen del problema y preocupándose de cada detalle.",
        date: "hace 1 año",
      },
      {
        author: "Abel Sedano",
        rating: 5,
        text: "Dani es súper recomendable! Al reservar la cita te da de una semana para otra. Las instalaciones están muy limpias, el trato es muy bueno, lo mejor es sin duda su profesionalidad.",
        date: "hace 2 años",
      },
      {
        author: "Ana",
        rating: 5,
        text: "No tengo más que buenas palabras para reseñar a Daniel. Es un profesional que no solo ha solucionado mi problema de menisco sino que además cada visita ha sido agradable y su cercanía me ha hecho sentir muy cómoda.",
        date: "hace 2 años",
      },
      {
        author: "Paula Carrion",
        rating: 5,
        text: "Me ha encantado! Llegué con la espalda hecha mixtos y la tengo de maravilla. He probado muchos fisios y todos me hacían mucho daño, Daniel es diferente.",
        date: "hace 5 años",
      },
      {
        author: "HSC",
        rating: 5,
        text: "Un gran profesional, se preocupa por sus pacientes no solamente en la consulta sino después vía telefónica. Gracias a las sesiones con él he mejorado muchísimo. Totalmente recomendable.",
        date: "hace 5 años",
      },
      {
        author: "Teresa Pacheco",
        rating: 5,
        text: "Un gusto ponerse en sus manos, muy buen fisio y muy buena persona. Se nota que le gusta su trabajo y le pone mucha dedicación, es muy atento y comprensivo.",
        date: "hace 3 años",
      },
      {
        author: "Sofía López Manrique",
        rating: 5,
        text: "Excelente profesional. Idóneo, culto y afable. Siempre busca alternativas de solución para subsanar problemas de salud y te hace seguimiento.",
        date: "hace 2 años",
      },
      {
        author: "Leticia del Valle",
        rating: 5,
        text: "Muy buen profesional, le encanta su trabajo y lo demuestra con su alto conocimiento para resolver cualquier cosa, prestando atención a sus pacientes y con un trato inmejorable.",
        date: "hace 4 años",
      },
    ],
  },

  // === SERVICIOS ===
  services: [
    {
      id: "fisioterapia-manual",
      name: "Fisioterapia Manual",
      description: "Técnicas manuales especializadas para tratar dolor muscular, articular y fascial. Movilizaciones, masoterapia y manipulaciones adaptadas a cada paciente.",
      benefits: ["Alivio del dolor", "Mayor movilidad", "Sin medicamentos"],
      icon: "Hand",
    },
    {
      id: "fisioterapia-deportiva",
      name: "Fisioterapia Deportiva",
      description: "Tratamiento y prevención de lesiones deportivas. Recuperación funcional para volver a tu actividad con garantías y en el menor tiempo posible.",
      benefits: ["Recuperación rápida", "Prevención de recaídas", "Readaptación al deporte"],
      icon: "Dumbbell",
    },
    {
      id: "rehabilitacion",
      name: "Rehabilitación Postoperatoria",
      description: "Recuperación integral tras intervenciones quirúrgicas. Protocolos personalizados para restaurar la función y la movilidad de forma progresiva.",
      benefits: ["Recuperación completa", "Protocolos individualizados", "Seguimiento continuo"],
      icon: "HeartPulse",
    },
    {
      id: "dolor-espalda",
      name: "Dolor de Espalda y Columna",
      description: "Tratamiento especializado de cervicalgias, lumbalgias, hernias discales y ciática. Abordaje integral para eliminar el dolor y prevenir recurrencias.",
      benefits: ["Elimina el dolor", "Mejora la postura", "Prevención a largo plazo"],
      icon: "Bone",
    },
    {
      id: "fisioterapia-traumatologica",
      name: "Fisioterapia Traumatológica",
      description: "Tratamiento de esguinces, fracturas, contusiones y lesiones musculares. Recuperación funcional completa para volver a tu vida normal.",
      benefits: ["Recuperación funcional", "Reducción de inflamación", "Fortalecimiento"],
      icon: "Shield",
    },
    {
      id: "lesiones-rodilla",
      name: "Lesiones de Rodilla",
      description: "Especialización en problemas de menisco, ligamentos cruzados, tendinopatías rotulianas y artrosis de rodilla. Tratamiento conservador y postquirúrgico.",
      benefits: ["Diagnóstico preciso", "Tratamiento específico", "Vuelta a la actividad"],
      icon: "Activity",
    },
    {
      id: "dolor-cronico",
      name: "Dolor Crónico",
      description: "Abordaje integral del dolor persistente con técnicas de terapia manual, educación terapéutica y ejercicio. Recupera tu calidad de vida sin depender de fármacos.",
      benefits: ["Menos medicación", "Mejor calidad de vida", "Tratamiento integral"],
      icon: "Sparkles",
    },
    {
      id: "valoracion-diagnostico",
      name: "Valoración y Diagnóstico",
      description: "Evaluación completa y personalizada de tu problema. Exploración detallada para identificar el origen de tu dolencia y diseñar el plan de tratamiento más eficaz.",
      benefits: ["Diagnóstico preciso", "Plan personalizado", "Objetivos claros"],
      icon: "ClipboardCheck",
    },
  ],

  // === PROCESO ===
  process: [
    {
      step: 1,
      title: "Contacta",
      description: "Llama o envía un WhatsApp para reservar tu primera cita",
    },
    {
      step: 2,
      title: "Valoración",
      description: "Evaluación completa para identificar el origen de tu problema",
    },
    {
      step: 3,
      title: "Tratamiento",
      description: "Plan de fisioterapia personalizado con las técnicas más efectivas",
    },
    {
      step: 4,
      title: "Recuperación",
      description: "Seguimiento continuo hasta tu recuperación total",
    },
  ],

  // === POR QUÉ ELEGIRNOS ===
  whyUs: [
    {
      title: "Profesionalidad Excepcional",
      description: "Amplio conocimiento y formación continua para ofrecerte el mejor tratamiento con las técnicas más avanzadas",
      icon: "Award",
    },
    {
      title: "Trato Cercano y Humano",
      description: "Cada paciente es único. Daniel se preocupa por ti dentro y fuera de consulta, con seguimiento personalizado",
      icon: "UserCheck",
    },
    {
      title: "5.000+ Reseñas · 5 Estrellas",
      description: "Más de cinco mil pacientes satisfechos nos avalan con la máxima valoración en Google",
      icon: "Star",
    },
    {
      title: "Seguimiento Post-Tratamiento",
      description: "No termina en la consulta. Daniel realiza seguimiento telefónico para asegurar tu evolución y bienestar",
      icon: "PhoneCall",
    },
  ],

  // === EQUIPO ===
  team: [
    {
      name: "Daniel Pescador",
      role: "Fisioterapeuta",
      image: "/images/team/daniel.jpg",
      bio: "Fisioterapeuta colegiado con amplia experiencia en terapia manual, fisioterapia deportiva y rehabilitación. Apasionado por su profesión, Daniel combina conocimiento técnico con un trato cercano y humano que le ha valido más de 5.000 reseñas de 5 estrellas.",
    },
  ],

  // === GALERÍA ===
  gallery: [] as { src: string; alt: string }[],

  // === FAQ ===
  faq: [
    {
      question: "¿Cuánto dura una sesión de fisioterapia?",
      answer: "Las sesiones tienen una duración aproximada de 50-60 minutos, tiempo suficiente para realizar una valoración completa y el tratamiento necesario. La primera sesión puede ser algo más larga por la evaluación inicial.",
    },
    {
      question: "¿Qué debo llevar a la primera sesión?",
      answer: "Es recomendable traer ropa cómoda, informes médicos o pruebas de imagen si las tienes (radiografías, resonancias, etc.) y tus datos de contacto. Toda la información ayuda a realizar un diagnóstico más preciso.",
    },
    {
      question: "¿Necesito prescripción médica para ir al fisioterapeuta?",
      answer: "No, puedes acudir directamente al fisioterapeuta sin necesidad de prescripción médica. El fisioterapeuta es un profesional sanitario capacitado para evaluar, diagnosticar y tratar de forma autónoma.",
    },
    {
      question: "¿Cuántas sesiones necesitaré?",
      answer: "El número de sesiones depende de cada caso. Tras la valoración inicial, se establece un plan de tratamiento con una estimación de sesiones necesarias. Muchos pacientes notan mejoría desde la primera sesión.",
    },
    {
      question: "¿Trabajáis con seguros médicos o mutuas?",
      answer: "Trabajamos de forma privada para poder dedicar el tiempo necesario a cada paciente sin limitaciones. Podemos facilitarte factura para que la presentes a tu aseguradora si lo permite tu póliza.",
    },
    {
      question: "¿Qué tipos de lesiones tratáis?",
      answer: "Tratamos una amplia variedad de patologías: dolor de espalda, lesiones deportivas, problemas de rodilla, rehabilitación postoperatoria, dolor crónico, cervicalgias, lumbalgias, tendinitis y mucho más.",
    },
    {
      question: "¿Hacéis seguimiento después del tratamiento?",
      answer: "Sí, una de nuestras señas de identidad es el seguimiento post-tratamiento. Daniel se preocupa por la evolución de cada paciente también fuera de consulta, realizando seguimiento telefónico cuando es necesario.",
    },
    {
      question: "¿Cómo puedo pedir cita?",
      answer: "Puedes pedir cita llamando al 698 92 92 54 o enviando un WhatsApp al mismo número. Nos adaptamos a tus horarios para encontrar el momento que mejor te convenga.",
    },
  ],

  // === SEO ===
  seo: {
    titleTemplate: "%s | Fisioterapia Daniel Pescador - Albacete",
    defaultTitle: "Fisioterapia Daniel Pescador | Tu Fisioterapeuta en Albacete",
    defaultDescription: "Clínica de fisioterapia en Albacete. Especialistas en terapia manual, fisioterapia deportiva y rehabilitación. 5 estrellas en Google con más de 5.000 reseñas. Cita: 698 92 92 54.",
    keywords: [
      "fisioterapeuta Albacete",
      "fisioterapia Albacete",
      "fisioterapia deportiva Albacete",
      "dolor de espalda Albacete",
      "rehabilitación Albacete",
      "fisioterapia manual Albacete",
      "lesiones deportivas Albacete",
      "fisioterapeuta Daniel Pescador",
      "clínica fisioterapia Albacete",
      "dolor crónico tratamiento",
      "lesiones rodilla Albacete",
      "fisioterapia traumatológica",
    ],
    ogImage: "/og-image.jpg",
  },

  // === LEGAL ===
  legal: {
    companyName: "Fisioterapia Daniel Pescador",
    cif: "",
    registeredAddress: "C. de San Agustín, 27, 02001 Albacete",
  },
}

export type Clinic = typeof clinic
