import { Section } from "@/components/layout/Section";
import { partners } from "@/features/partners/data";
import { Translation } from "@/types";
import { usePageMeta } from "@/hooks/usePageMeta";

interface PartnersProps {
  dictionary: Translation;
}

export const Partners = ({ dictionary }: PartnersProps) => {
  usePageMeta(
    `${dictionary.nav.partners} | ${dictionary.common.companyName}`,
    dictionary.partners.subtitle
  );

  return (
    <Section title={dictionary.partners.title} subtitle={dictionary.partners.subtitle}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {partners.map((partner) => (
          <div
            key={partner}
            className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm font-semibold text-slate-700 shadow-soft dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {partner}
          </div>
        ))}
      </div>
    </Section>
  );
};
