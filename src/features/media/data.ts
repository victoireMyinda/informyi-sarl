import { Article, LanguageCode } from "@/types";

interface LocalizedArticle {
  id: string;
  slug: string;
  imageUrl: string;
  publishedAt: string;
  title: Record<LanguageCode, string>;
  excerpt: Record<LanguageCode, string>;
  content: Record<LanguageCode, string>;
}

const localizedArticles: LocalizedArticle[] = [
  {
    id: "1",
    slug: "logistique-intelligente",
    imageUrl:
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "2026-01-15",
    title: {
      fr: "La logistique intelligente comme avantage concurrentiel",
      en: "Smart logistics as a competitive advantage"
    },
    excerpt: {
      fr: "Comment INFORMYI Trans optimise les flux et reduit les couts operationnels.",
      en: "How INFORMYI Trans optimizes flows and reduces operational costs."
    },
    content: {
      fr: "INFORMYI Trans met en place des processus data-driven pour fluidifier les operations et augmenter la fiabilite des livraisons. Cette approche renforce la competitivite des entreprises accompagnees.",
      en: "INFORMYI Trans deploys data-driven processes to streamline operations and improve delivery reliability. This approach strengthens the competitiveness of partner companies."
    }
  },
  {
    id: "2",
    slug: "innovation-tech-entreprises",
    imageUrl:
      "https://images.unsplash.com/photo-1581090700227-1e8d8dce92e1?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "2026-02-10",
    title: {
      fr: "Innovation technologique et transformation des entreprises",
      en: "Technology innovation and business transformation"
    },
    excerpt: {
      fr: "Des plateformes modernes pour mieux piloter la performance.",
      en: "Modern platforms to better manage performance."
    },
    content: {
      fr: "Avec INFORMYI Tech, les clients modernisent progressivement leurs outils internes, ce qui accelere la prise de decision et diminue les frictions dans les operations quotidiennes.",
      en: "With INFORMYI Tech, clients modernize internal tools progressively, accelerating decision-making and reducing friction in daily operations."
    }
  },
  {
    id: "3",
    slug: "immobilier-durable-afrique",
    imageUrl:
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "2026-03-06",
    title: {
      fr: "Immobilier durable: investir avec impact",
      en: "Sustainable real estate: investing with impact"
    },
    excerpt: {
      fr: "INFORMYI Immo allie rentabilite et responsabilite dans ses projets.",
      en: "INFORMYI Immo combines profitability and responsibility across projects."
    },
    content: {
      fr: "INFORMYI Immo privilegie des projets a forte valeur d'usage, integres aux enjeux sociaux et environnementaux. Cette vision renforce la durabilite des investissements.",
      en: "INFORMYI Immo prioritizes projects with strong practical value, aligned with social and environmental priorities. This vision enhances long-term investment sustainability."
    }
  }
];

export const getArticles = (language: LanguageCode): Article[] =>
  localizedArticles.map((article) => ({
    id: article.id,
    slug: article.slug,
    imageUrl: article.imageUrl,
    publishedAt: article.publishedAt,
    title: article.title[language],
    excerpt: article.excerpt[language],
    content: article.content[language]
  }));
