import { Card } from "@/components/ui/Card";
import { Section } from "@/components/layout/Section";
import { LanguageCode, Translation } from "@/types";
import { usePageMeta } from "@/hooks/usePageMeta";

interface AboutProps {
  language: LanguageCode;
  dictionary: Translation;
}

export const About = ({ language, dictionary }: AboutProps) => {
  usePageMeta(`${dictionary.nav.about} | ${dictionary.common.companyName}`, dictionary.about.story);

  const values =
    language === "fr"
      ? ["Excellence", "Integrite", "Innovation", "Collaboration"]
      : ["Excellence", "Integrity", "Innovation", "Collaboration"];

  return (
    <>
      <Section title={dictionary.about.title}>
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <p className="text-slate-600 dark:text-slate-300">{dictionary.about.story}</p>
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80"
            alt="Team collaboration"
            loading="lazy"
            className="h-72 w-full rounded-2xl object-cover shadow-soft sm:h-96"
          />
        </div>
      </Section>

      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              {dictionary.about.missionTitle}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{dictionary.about.missionText}</p>
          </Card>
          <Card>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              {dictionary.about.visionTitle}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{dictionary.about.visionText}</p>
          </Card>
        </div>
      </Section>

      <Section title={dictionary.about.valuesTitle}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <Card key={value} className="text-center">
              <p className="font-semibold text-slate-900 dark:text-slate-100">{value}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section title={dictionary.about.ceoMessageTitle}>
        <Card>
          <p className="text-slate-600 dark:text-slate-300">{dictionary.about.ceoMessageText}</p>
        </Card>
      </Section>
    </>
  );
};
