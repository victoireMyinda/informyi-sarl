import { LanguageCode, TeamMember } from "@/types";

interface LocalizedTeamMember {
  id: string;
  name: string;
  imageUrl: string;
  role: Record<LanguageCode, string>;
  description: Record<LanguageCode, string>;
}

const localizedTeamMembers: LocalizedTeamMember[] = [
  {
    id: "victoire-myinda",
    name: "Victoire MYINDA",
    imageUrl:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    role: { fr: "CEO", en: "CEO" },
    description: {
      fr: "Dirige la vision strategique et le developpement du groupe.",
      en: "Leads strategic vision and group development."
    }
  },
  {
    id: "robert-myinda",
    name: "Robert MYINDA",
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    role: { fr: "Direction Operations", en: "Operations Leadership" },
    description: {
      fr: "Pilote l'execution terrain et l'excellence operationnelle.",
      en: "Drives field execution and operational excellence."
    }
  },
  {
    id: "blandine-aembe",
    name: "Blandine AEMBE",
    imageUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
    role: { fr: "Finance", en: "Finance" },
    description: { fr: "Supervise les finances et la conformite.", en: "Oversees finance and compliance." }
  },
  {
    id: "sarah-mujinga",
    name: "Sarah MUJINGA",
    imageUrl:
      "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?auto=format&fit=crop&w=600&q=80",
    role: { fr: "Marketing", en: "Marketing" },
    description: { fr: "Developpe la strategie de marque.", en: "Builds brand and marketing strategy." }
  },
  {
    id: "dorcas-aembe",
    name: "Dorcas AEMBE",
    imageUrl:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=600&q=80",
    role: { fr: "Ressources Humaines", en: "Human Resources" },
    description: { fr: "Accompagne le capital humain.", en: "Develops people and talent strategy." }
  },
  {
    id: "christain-kivulu",
    name: "Christain KIVULU",
    imageUrl:
      "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=600&q=80",
    role: { fr: "Tech Lead", en: "Tech Lead" },
    description: { fr: "Conduit l'architecture technique.", en: "Leads technical architecture and delivery." }
  },
  {
    id: "bendicte-tshala",
    name: "Bendicte TSHALA",
    imageUrl:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
    role: { fr: "Partenariats", en: "Partnerships" },
    description: { fr: "Developpe le reseau de partenaires.", en: "Expands and manages partner network." }
  },
  {
    id: "jonathan-diaba",
    name: "Jonathan DIABA",
    imageUrl:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
    role: { fr: "Operations", en: "Operations" },
    description: { fr: "Coordonne les projets multisectoriels.", en: "Coordinates multisector projects." }
  },
  {
    id: "saint-paul-myinda",
    name: "Saint-paul MYINDA",
    imageUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    role: { fr: "Logistique", en: "Logistics" },
    description: { fr: "Optimise les chaines de transport.", en: "Optimizes transport and supply operations." }
  },
  {
    id: "marie-france-mbwaya",
    name: "Marie-france Mbwaya",
    imageUrl:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
    role: { fr: "Communication", en: "Communication" },
    description: { fr: "Pilote la communication corporate.", en: "Leads corporate communication." }
  }
];

export const getTeamMembers = (language: LanguageCode): TeamMember[] =>
  localizedTeamMembers.map((member) => ({
    id: member.id,
    name: member.name,
    role: member.role[language],
    description: member.description[language],
    imageUrl: member.imageUrl
  }));
