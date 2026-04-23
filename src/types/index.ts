export type LanguageCode = "fr" | "en";

export type ButtonVariant = "primary" | "secondary" | "outline";

export interface Service {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  description: string;
  imageUrl: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  publishedAt: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export interface Translation {
  common: {
    companyName: string;
    readMore: string;
    contactUs: string;
    send: string;
    loading: string;
  };
  nav: {
    home: string;
    about: string;
    services: string;
    team: string;
    partners: string;
    media: string;
    contact: string;
  };
  home: {
    heroTitle: string;
    heroSubtitle: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    aboutPreviewTitle: string;
    aboutPreviewText: string;
    statsTitle: string;
    teamPreviewTitle: string;
    partnersTitle: string;
    ctaTitle: string;
    ctaSubtitle: string;
  };
  about: {
    title: string;
    story: string;
    missionTitle: string;
    missionText: string;
    visionTitle: string;
    visionText: string;
    valuesTitle: string;
    ceoMessageTitle: string;
    ceoMessageText: string;
  };
  services: {
    title: string;
    subtitle: string;
  };
  team: {
    title: string;
    subtitle: string;
  };
  partners: {
    title: string;
    subtitle: string;
  };
  media: {
    title: string;
    subtitle: string;
  };
  contact: {
    title: string;
    subtitle: string;
    formName: string;
    formEmail: string;
    formMessage: string;
    formSuccess: string;
    formError: string;
  };
  footer: {
    description: string;
    rights: string;
  };
}
