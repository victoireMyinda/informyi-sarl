import { Link } from "react-router-dom";
import { Hero } from "@/components/sections/Hero";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { getServices } from "@/features/services/data";
import { getTeamMembers } from "@/features/team/data";
import { partners } from "@/features/partners/data";
import { LanguageCode, Translation } from "@/types";
import { usePageMeta } from "@/hooks/usePageMeta";

interface HomeProps {
  language: LanguageCode;
  dictionary: Translation;
}

export const Home = ({ language, dictionary }: HomeProps) => {
  const services = getServices(language).slice(0, 3);
  const teamMembers = getTeamMembers(language);
  const stats = [
    { label: "Sectors", value: "5+" },
    { label: "Projects", value: "120+" },
    { label: "Partners", value: "40+" },
    { label: "Experts", value: "25+" }
  ];

  usePageMeta(
    `${dictionary.nav.home} | ${dictionary.common.companyName}`,
    dictionary.home.heroSubtitle
  );

  return (
    <>
      <Hero dictionary={dictionary} />
      <ServicesSection services={services} dictionary={dictionary} />

      <Section title={dictionary.home.aboutPreviewTitle}>
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <p className="text-slate-600 dark:text-slate-300">{dictionary.home.aboutPreviewText}</p>
          <img
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80"
            alt="Corporate boardroom"
            loading="lazy"
            className="h-72 w-full rounded-2xl object-cover shadow-soft"
          />
        </div>
      </Section>

      <Section title={dictionary.home.statsTitle}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <Card key={item.label} className="text-center">
              <p className="text-3xl font-bold text-brand-primary">{item.value}</p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.label}</p>
            </Card>
          ))}
        </div>
      </Section>

      <TeamSection members={teamMembers} dictionary={dictionary} limit={4} />

      <Section title={dictionary.home.partnersTitle}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {partners.map((partner) => (
            <div
              key={partner}
              className="rounded-xl border border-slate-200 bg-white p-5 text-center text-sm font-semibold text-slate-700 shadow-soft dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              {partner}
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <Card className="bg-brand-primary text-white">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold">{dictionary.home.ctaTitle}</h3>
              <p className="text-sm text-sky-100">{dictionary.home.ctaSubtitle}</p>
            </div>
            <Link to="/contact">
              <Button variant="secondary">{dictionary.common.contactUs}</Button>
            </Link>
          </div>
        </Card>
      </Section>
    </>
  );
};
