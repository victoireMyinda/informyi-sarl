import { LanguageCode, Service } from "@/types";

interface LocalizedService {
  id: string;
  imageUrl: string;
  title: Record<LanguageCode, string>;
  description: Record<LanguageCode, string>;
}

const localizedServices: LocalizedService[] = [
  {
    id: "alimyi",
    imageUrl:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80",
    title: { fr: "INFORMYI Alimyi (Agro-food)", en: "INFORMYI Alimyi (Agro-food)" },
    description: {
      fr: "Transformation agroalimentaire et distribution intelligente pour renforcer la chaine de valeur.",
      en: "Agro-food transformation and intelligent distribution to strengthen the value chain."
    }
  },
  {
    id: "tech",
    imageUrl:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    title: { fr: "INFORMYI Tech (Technology)", en: "INFORMYI Tech (Technology)" },
    description: {
      fr: "Solutions digitales, automatisation et architecture logicielle pour accelerer la performance.",
      en: "Digital solutions, automation, and software architecture to accelerate performance."
    }
  },
  {
    id: "trans",
    imageUrl:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80",
    title: { fr: "INFORMYI Trans (Transport)", en: "INFORMYI Trans (Transport)" },
    description: {
      fr: "Transport fiable et logistique optimisee pour des operations fluides et traceables.",
      en: "Reliable transport and optimized logistics for smooth and traceable operations."
    }
  },
  {
    id: "immo",
    imageUrl:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
    title: { fr: "INFORMYI Immo (Real Estate)", en: "INFORMYI Immo (Real Estate)" },
    description: {
      fr: "Developpement immobilier responsable et gestion d'actifs performants.",
      en: "Responsible real-estate development and high-performing asset management."
    }
  },
  {
    id: "shop",
    imageUrl:
      "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80",
    title: { fr: "INFORMYI Shop (Finance)", en: "INFORMYI Shop (Finance)" },
    description: {
      fr: "Services financiers et accompagnement strategique pour securiser vos investissements.",
      en: "Financial services and strategic support to secure your investments."
    }
  }
];

export const getServices = (language: LanguageCode): Service[] =>
  localizedServices.map((item) => ({
    id: item.id,
    title: item.title[language],
    description: item.description[language],
    imageUrl: item.imageUrl
  }));
