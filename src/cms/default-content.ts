import { getWhatsAppLink } from "@/src/config/whatsapp";
import type { CmsContent } from "@/src/cms/types";

const base = {
  name: "AionSite",
  description:
    "AionSite es una agencia mexicana de diseño y desarrollo web que vende sitios web, tiendas en línea, SEO técnico, automatizaciones e integraciones con IA para negocios.",
  email: "contacto@aionsite.com.mx",
  whatsappLink: getWhatsAppLink(),
  navigation: [
    { name: "Servicios", href: "#servicios" },
    { name: "Proyectos", href: "/proyectos/" },
    { name: "Blog", href: "/blog" },
    { name: "Conóceme", href: "/conoceme" },
    { name: "Paquetes", href: "/#calculator-section" },
    { name: "Contacto", href: "#contacto" },
  ],
  logoLight: "/logo-aionsite.webp",
};

export const defaultCmsContent: CmsContent = {
  base,
  sections: {
    header: {
      id: "header",
      enabled: true,
      order: 0,
      data: {
        name: base.name,
        navigation: base.navigation,
        whatsappLink: base.whatsappLink,
      },
    },
    hero: {
      id: "hero",
      enabled: true,
      order: 1,
      data: {
        badgeText: "AionSite: sitios web, ecommerce, SEO e IA",
        title: "Convierte tu presencia digital en más conversaciones con clientes.",
        subtitle:
          "AionSite crea sitios web, tiendas online, SEO y automatizaciones para que tu negocio se encuentre, se entienda y reciba contactos.",
        primaryCTA: "Cotizar un sitio con AionSite",
        secondaryCTA: "Ver servicios de AionSite",
        trustBar: ["Diseño y desarrollo web", "Tiendas online y catálogos", "SEO para aparecer en Google", "Automatización e IA"],
      },
    },
    services: {
      id: "services",
      enabled: true,
      order: 2,
      data: [
        {
          title: "SEO técnico para negocios",
          description:
            "Posicionamos tu negocio en Google cuando tus clientes tienen intención de compra: estructura, metadatos, schema markup y arquitectura de contenido.",
          icon: "TrendingUp",
        },
        {
          title: "Ecommerce modular",
          description:
            "Tiendas en línea que crecen contigo, con módulos de catálogo, pagos, inventario e integraciones a medida, sin pagar por funciones que no usas.",
          icon: "ShoppingBag",
        },
        {
          title: "IA para empresas locales",
          description:
            "Chatbots y asistentes virtuales entrenados con la información de tu negocio que atienden clientes, responden preguntas y cualifican prospectos las 24 horas.",
          icon: "Bot",
        },
        {
          title: "Automatización empresarial",
          description:
            "Conectamos tus herramientas y automatizamos procesos repetitivos: seguimiento de leads, notificaciones, reportes e integraciones entre sistemas.",
          icon: "Zap",
        },
      ],
    },
    sideImageContent: {
      id: "sideImageContent",
      enabled: true,
      order: 3,
      data: {
        title: "Lleva tu presencia digital a un nuevo nivel",
        description:
          "Combinamos estrategia, diseño y desarrollo para que tu sitio no solo se vea bien, sino que también convierta visitas en oportunidades reales para tu negocio.",
        buttonText: "Solicitar propuesta",
        buttonLink: getWhatsAppLink(),
        image: "/portfolio/lg.webp",
        reverse: false,
      },
    },
    stats: {
      id: "stats",
      enabled: true,
      order: 4,
      data: [
        { value: "99%", label: "Satisfacción" },
        { value: "+30", label: "Proyectos" },
        { value: "2x", label: "Conversión" },
      ],
    },
    portfolio: {
      id: "portfolio",
      enabled: true,
      order: 5,
      data: [
        {
          title: "Search Atlas",
          category: "Trabajo",
          image: "/portfolio/sa.webp",
          url: "https://searchatlas.com/",
          type: "Nuxt/Next",
        },
        {
          title: "LinkGraph",
          category: "Trabajo",
          image: "/portfolio/lg.webp",
          url: "https://www.linkgraph.com/",
          type: "Nuxt/Next",
        },
        {
          title: "Bisas Carmen",
          category: "Comercio electrónico",
          image: "/portfolio/brisa-carmen.webp",
          url: "https://restaurante.aionsite.com.mx/",
          type: "CMS",
        },
        {
          title: "Molotes",
          category: "Cliente",
          image: "/portfolio/molotes.webp",
          url: "https://molotes.aionsite.com.mx/",
          type: "CMS",
        },
        {
          title: "Lobby PM",
          category: "Cliente",
          image: "/portfolio/lobbypm.webp",
          url: "https://lobbypm.aionsite.com.mx/",
          type: "CMS",
        },
        {
          title: "Fateh",
          category: "Trabajo",
          image: "/portfolio/fateh.webp",
          url: "https://www.fateh.net/",
          type: "Custom code",
        },
        {
          title: "Sea shells and sunflowers",
          category: "Trabajo",
          image: "/portfolio/seas.webp",
          url: "https://www.seashellsandsunflowers.com/",
          type: "CMS",
        },
        {
          title: "Analog medium",
          category: "Trabajo",
          image: "/portfolio/analog.webp",
          url: "https://www.analogmedium.com/",
          type: "CMS",
        },
        {
          title: "AtMedica",
          category: "Trabajo",
          image: "/portfolio/atmedica.webp",
          url: "https://www.atmedica.com/",
          type: "CMS",
        },
        {
          title: "Oasis Kratom",
          category: "Trabajo",
          image: "/portfolio/oasiskratom.webp",
          url: "https://oasiskratomcom.kinsta.cloud/",
          type: "CMS",
        },
        {
          title: "Signal Genesys",
          category: "Trabajo",
          image: "/portfolio/sg.webp",
          url: "https://signalgenesys.com/",
          type: "CMS",
        },
        {
          title: "Rand Mc Nally",
          category: "Trabajo",
          image: "/portfolio/randmcnally.webp",
          url: "https://randmcnally.com/",
          type: "CMS",
        },
        {
          title: "JS Fly",
          category: "Trabajo",
          image: "/portfolio/jsfly.webp",
          url: "https://www.jsflyfishing.com/",
          type: "CMS",
        },
        {
          title: "No Glory",
          category: "Editorial",
          image: "/portfolio/no-glory.webp",
          url: "https://www.noglory.org/",
          type: "CMS",
          description:
            "Revista digital de estilo de vida con contenidos sobre tecnología, bienes raíces, productividad y cultura contemporánea.",
          tags: ["WordPress", "Blog", "Contenido editorial", "SEO"],
        },
      ],
    },
    process: {
      id: "process",
      enabled: true,
      order: 6,
      data: [
        {
          step: "01",
          title: "Diagnóstico",
          description: "Entendemos tus objetivos y analizamos tu competencia.",
        },
        {
          step: "02",
          title: "Propuesta",
          description: "Definimos la estrategia y el alcance del proyecto.",
        },
        {
          step: "03",
          title: "Diseño",
          description: "Creamos una interfaz premium alineada a tu marca.",
        },
        {
          step: "04",
          title: "Desarrollo",
          description: "Construimos tu sitio con las mejores tecnologías.",
        },
        {
          step: "05",
          title: "Lanzamiento",
          description: "Optimizamos y ponemos tu sitio en marcha.",
        },
      ],
    },
    pricing: {
      id: "pricing",
      enabled: true,
      order: 7,
      data: [
        {
          name: "Sitio web básico",
          price: "Desde $2,000",
          features: [
          "2 páginas: Inicio y Contacto",
            "Diseño adaptable",
            "Formulario de contacto",
            "SEO básico",
          ],
          recommended: false,
        },
        {
          name: "Sitio completo",
          price: "Desde $4,000",
          features: [
            "4 páginas personalizadas",
            "Diseño adaptable",
            "Formulario de contacto",
            "SEO básico",
          ],
          recommended: true,
        },
        {
          name: "Ecommerce",
          price: "Desde $6,500",
          features: [
            "Hasta 8 páginas para vender en línea",
            "Catálogo editable de productos",
            "Carrito e integración de pago",
            "SEO básico para productos principales",
          ],
          recommended: false,
        },
      ],
    },
    testimonials: {
      id: "testimonials",
      enabled: true,
      order: 8,
      data: [
        {
          name: "Luis Mendoza",
          company: "Casa Brava",
          text: "Antes no teníamos presencia en Google. Hoy nos encuentran solos. El sitio quedó exactamente como lo imaginaba y el proceso fue muy claro desde el inicio.",
        },
        {
          name: "Karla Ramírez",
          company: "Molotes",
          text: "Necesitaba algo sencillo pero que se viera profesional. Lo entregaron rápido, se ve increíble en el celular y ya varios clientes nos han dicho que lo encontraron por internet.",
        },
        {
          name: "Iván Torres",
          company: "Lobby PM",
          text: "Lo que más me gustó fue que no me vendieron más de lo que necesitaba. Entendieron el negocio y propusieron lo correcto. Muy buena experiencia.",
        },
      ],
    },
    faq: {
      id: "faq",
      enabled: true,
      order: 9,
      data: [
        {
          question: "¿En cuánto tiempo pueden entregar mi sitio web?",
          answer:
            "Depende del alcance. Una página de conversión puede estar lista en 3 a 5 días hábiles, mientras que un sitio corporativo completo suele tomar de 2 a 4 semanas.",
        },
        {
          question: "¿Cómo manejan pagos y anticipo?",
          answer:
            "Trabajamos con anticipo para iniciar y pagos por etapas según avance. Así tienes visibilidad del progreso y control del presupuesto durante todo el proyecto.",
        },
        {
          question: "¿Ustedes pueden gestionar dominio y hosting?",
          answer:
            "Sí. Podemos encargarnos de la configuración completa de dominio, hosting y correo profesional, o trabajar con proveedores que tú ya utilices.",
        },
        {
          question: "¿Podré editar textos e imágenes después de publicar?",
          answer:
            "Sí. Entregamos una estructura editable para que tu equipo pueda actualizar contenido sin depender de desarrollo para cambios básicos.",
        },
        {
          question: "¿Incluyen soporte, mantenimiento y SEO después del lanzamiento?",
          answer:
            "Sí. El mantenimiento mensual incluye soporte técnico, mejoras continuas, optimización de rendimiento y acompañamiento SEO. Cuesta $600 al mes si tu sitio lo hizo AionSite; si viene de otro proveedor, el primer mes cuesta $1,300 porque incluye conocer tu sistema y después $600 al mes.",
        },
      ],
    },
    urgencyBanner: {
      id: "urgencyBanner",
      enabled: false,
      order: 9,
      data: {
        title: "⚡ Oportunidad limitada: Consultoría gratuita por tiempo limitado",
        subtitle: "Solo quedan 2 cupos disponibles para este mes. Nuestros próximos proyectos están programados hasta junio. No pierdas la oportunidad de tener un sitio web que genere clientes automáticamente.",
        buttonText: "Reservar mi cupo GRATIS ahora",
        buttonLink: getWhatsAppLink("Hola AionSite, quiero reservar mi cupo para la consultoria gratuita antes de que se acaben."),
        deadline: "Disponible solo hasta el 15 de mayo",
      },
    },
    contactForm: {
      id: "contactForm",
      enabled: true,
      order: 10,
      data: {
        title: "Cuéntame qué quieres mejorar en tu negocio",
        subtitle: "Te orientamos sobre la solución adecuada y te enviamos una propuesta clara en menos de 24 horas.",
        email: base.email,
        responseText: "Respuesta en menos de 24 horas",
        whatsappLink: base.whatsappLink,
      },
    },
    finalCTA: {
      id: "finalCTA",
      enabled: true,
      order: 11,
      data: {
        title: "¿Listo para llevar tu negocio al siguiente nivel?",
        subtitle: "Hablemos de tu proyecto y creemos algo increíble juntos.",
        buttonText: "Iniciar conversación por WhatsApp",
        responseText: "Respuesta en menos de 24 horas",
        whatsappLink: base.whatsappLink,
      },
    },
    footer: {
      id: "footer",
      enabled: true,
      order: 12,
      data: {
        name: base.name,
        description: base.description,
        email: base.email,
        navigation: base.navigation,
        whatsappLink: base.whatsappLink,
      },
    },
    whatsappFloatingButton: {
      id: "whatsappFloatingButton",
      enabled: true,
      order: 13,
      data: {
        whatsappLink: base.whatsappLink,
        tooltip: "¿En qué podemos ayudarte?",
      },
    },
    blog: {
      id: "blog",
      enabled: true,
      order: 13,
      data: {
        hero: {
          badgeText: "Blog & Recursos",
          title: "Conocimiento que impulsa tu negocio digital.",
          subtitle:
            "Estrategias, tendencias y consejos prácticos de diseño web para que tu marca destaque y convierta más.",
        },
        article: {
          headings: [
            { level: 2, id: "por-que-diseno-importa", text: "Por qué el diseño importa" },
            { level: 3, id: "primera-impresion", text: "La primera impresión" },
            { level: 3, id: "confianza-y-conversion", text: "Confianza y conversión" },
            { level: 2, id: "elementos-clave", text: "Elementos clave de un sitio exitoso" },
            { level: 3, id: "velocidad", text: "Velocidad de carga" },
            { level: 3, id: "seo-tecnico", text: "SEO técnico" },
            { level: 2, id: "siguiente-paso", text: "El siguiente paso" },
          ],
          blocks: [
            {
              type: "h2",
              id: "por-que-diseno-importa",
              text: "Por qué el diseño importa",
            },
            {
              type: "p",
              text: "En un mercado donde la atención dura segundos, tu sitio web es el primer vendedor de tu negocio. Un diseño bien ejecutado no solo comunica quién eres: genera confianza, reduce fricción y guía al visitante hacia la acción que necesitas.",
            },
            {
              type: "h3",
              id: "primera-impresion",
              text: "La primera impresión",
            },
            {
              type: "p",
              text: "Los usuarios forman una opinión sobre un sitio en menos de 50 milisegundos. Eso significa que el color, la tipografía, el espaciado y la jerarquía visual comunican antes de que se lea una sola palabra. El diseño no es decoración: es comunicación.",
            },
            {
              type: "quote",
              text: "Un buen diseño web no se nota. Lo que se nota es cuando algo no funciona.",
            },
            {
              type: "h3",
              id: "confianza-y-conversion",
              text: "Confianza y conversión",
            },
            {
              type: "p",
              text: "La coherencia visual, los testimonios bien colocados, los llamados a acción claros y la velocidad de carga son los pilares que transforman visitas en oportunidades reales de negocio. Sin ellos, tienes tráfico pero no resultados.",
            },
            {
              type: "h2",
              id: "elementos-clave",
              text: "Elementos clave de un sitio exitoso",
            },
            {
              type: "p",
              text: "Más allá del aspecto visual, hay factores técnicos que determinan si tu sitio convierte o no. Aquí los más importantes que trabajamos en cada proyecto.",
            },
            {
              type: "h3",
              id: "velocidad",
              text: "Velocidad de carga",
            },
            {
              type: "p",
              text: "Google penaliza los sitios lentos y los usuarios los abandonan. Un tiempo de carga superior a 3 segundos incrementa la tasa de rebote hasta un 53%. Optimizamos imágenes, código y servidores para que tu sitio cargue en menos de 1.5 segundos.",
            },
            {
              type: "h3",
              id: "seo-tecnico",
              text: "SEO técnico",
            },
            {
              type: "p",
              text: "No basta con aparecer en Google: hay que aparecer cuando tu cliente tiene intención de compra. Estructuramos cada página con metadatos, schema markup, URLs limpias y arquitectura de contenido que posiciona orgánicamente.",
            },
            {
              type: "h2",
              id: "siguiente-paso",
              text: "El siguiente paso",
            },
            {
              type: "p",
              text: "Si llegaste hasta aquí, ya tienes la información. Ahora el movimiento que marca la diferencia es decidir actuar. Cuéntanos tu proyecto y en menos de 24 horas tendrás una propuesta concreta.",
            },
          ],
        },
        form: {
          title: "¿Tienes un proyecto?",
          subtitle: "Cuéntanos qué necesitas y te respondemos en menos de 24 horas.",
        },
      },
    },
  },
  sectionSequence: [
    "header",
    "hero",
    "services",
    "sideImageContent",
    "stats",
    "portfolio",
    "process",
    "pricing",
    "testimonials",
    "faq",
    "finalCTA",
    "blog",
    "footer",
    "whatsappFloatingButton",
  ],
};
