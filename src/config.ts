export interface GalleryItem {
    title: string;
    category: string;
    image: string;
}

export interface ProductItem {
    id: string;
    name: string;
    price: string;
    desc: string;
    image: string;
}

export interface ServiceItem {
    id: string;
    icon: string;
    title: string;
    problem: string;
    agitation: string;
    solve: string;
    price: string;
}

export interface TestimonialItem {
    name: string;
    role: string;
    text: string;
    tags: string[];
}

export interface Config {
    branding: {
        name: string;
        slogan: string;
        logo: string;
        trade: string;
    };
    landingClientId: string;
    supabase: {
        url: string;
        anonKey: string;
    };
    analytics: {
        webhookUrl: string;
    };
    bookingUrl: string;
    paymentLink: string;
    googleMapsReviewUrl: string;
    dynamicContent: {
        city: string;
        localAnchor: string;
        stats: {
            projectsDone: number;
            experienceYears: number;
            happyClients: number;
        };
        specialization: {
            title: string;
            pain: string;
            ego: string;
            hook: string;
        };
        roadmap: Array<{
            step: string;
            title: string;
            desc: string;
        }>;
        pricing: {
            basic: string;
            comprehensive: string;
            retainer: string;
        };
    };
    services: ServiceItem[];
    testimonials: TestimonialItem[];
    demoUser: {
        name: string;
        email: string;
        whatsapp: string;
    };
    features: {
        showGallery: boolean;
        showProducts: boolean;
        showTestimonials: boolean;
        showFAQ: boolean;
        showStats: boolean;
    };
    gallery: GalleryItem[];
    products: ProductItem[];
}

export const config: Config = {
    branding: {
        name: "Electricista plomero ingeniero pisté",
        slogan: "Soluciones Integrales | Electricidad y Plomería Certificada",
        logo: "ING. PISTÉ",
        trade: "Ingeniería Eléctrica e Hidráulica",
    },

    landingClientId: "7fe2956a-1f52-46aa-ae20-d446242b8f1e",

    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL || "",
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || "",
    },
    analytics: {
        webhookUrl: import.meta.env.VITE_SPEED_WEBHOOK || "",
    },

    bookingUrl: "#contact",
    paymentLink: "#",
    googleMapsReviewUrl: "#",

    dynamicContent: {
        city: "Mérida",
        localAnchor: "San Antonio Cinta",
        stats: {
            projectsDone: 1200,
            experienceYears: 15,
            happyClients: 980
        },
        specialization: {
            title: "Ingeniería",
            pain: "Fugas de Dinero",
            ego: "Experto Certificado",
            hook: "¿RECIBO ALTO?"
        },
        roadmap: [
            {
                step: "01",
                title: "Diagnóstico Profundo",
                desc: "Revisamos tu instalación con equipos de medición para detectar fugas de corriente o agua invisibles."
            },
            {
                step: "02",
                title: "Estrategia de Ahorro",
                desc: "Diseñamos la solución: desde balanceo de cargas hasta instalación de paneles solares o reparación de tuberías."
            },
            {
                step: "03",
                title: "Resolución Garantizada",
                desc: "Ejecutamos la obra con materiales normados y te entregamos garantía por escrito del ahorro y funcionamiento."
            }
        ],
        pricing: {
            basic: "Diagnóstico desde $800 MXN",
            comprehensive: "Instalaciones: Cotización a medida",
            retainer: "Mantenimiento preventivo anual"
        }
    },

    services: [
        {
            id: "01",
            icon: "⚡",
            title: "Ahorro de Energía",
            problem: "¿Tu recibo de CFE llega excesivamente alto?",
            agitation: "Las fugas de corriente y el mal balanceo de cargas te hacen perder miles de pesos al año sin que lo notes.",
            solve: "Detección de fugas, balanceo de cargas e instalación de paneles solares.",
            price: "pricing.comprehensive"
        },
        {
            id: "02",
            icon: "💧",
            title: "Plomería Avanzada",
            problem: "¿Baja presión o fugas ocultas?",
            agitation: "El agua daña la estructura de tu casa silenciosamente. Una fuga no reparada puede costar una fortuna en reparaciones mayores.",
            solve: "Reparación de fugas, instalación de hidroneumáticos y mantenimiento de cisternas.",
            price: "pricing.basic"
        },
        {
            id: "03",
            icon: "🏗️",
            title: "Proyectos Eléctricos",
            problem: "¿Instalaciones viejas o peligrosas?",
            agitation: "El riesgo de corto circuito aumenta con instalaciones antiguas. Protege tu patrimonio y a tu familia.",
            solve: "Cableado nuevo, tableros de control y certificaciones para CFE.",
            price: "pricing.comprehensive"
        }
    ],

    testimonials: [
        {
            name: "Jesus Carbajal",
            role: "Ahorro Energético",
            text: "Pagaba $2300 de luz, ahora pago $1095. Excelente servicio, muy puntuales. El diagnóstico fue exacto y la solución inmediata.",
            tags: ["Ahorro Real", "Puntualidad"]
        },
        {
            name: "Jhoana González",
            role: "Instalación Solar",
            text: "Me instalaron paneles solares. Pagaba $12 mil, ahora $750. Recomendado ampliamente. El Ing. Pisté explicó todo el proceso con claridad.",
            tags: ["Paneles Solares", "Retorno de Inversión"]
        }
    ],

    demoUser: {
        name: "Ing. Pisté",
        email: "contacto@ingpiste.com",
        whatsapp: "+529991750850"
    },

    features: {
        showGallery: true,
        showProducts: false,
        showTestimonials: true,
        showFAQ: true,
        showStats: true
    },

    gallery: [
        {
            title: "Instalación de Tablero",
            category: "Electricidad",
            image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop"
        },
        {
            title: "Sistema Hidroneumático",
            category: "Plomería",
            image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=800&auto=format&fit=crop"
        },
        {
            title: "Paneles Solares",
            category: "Energía",
            image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=800&auto=format&fit=crop"
        },
        {
            title: "Iluminación LED",
            category: "Proyectos",
            image: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?q=80&w=800&auto=format&fit=crop"
        }
    ],

    products: []
};
