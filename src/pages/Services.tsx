import { ServicesSection } from "@/components/sections/ServicesSection";
import { LanguageCode, Translation } from "@/types";
import { getServices } from "@/features/services/data";
import { usePageMeta } from "@/hooks/usePageMeta";

interface ServicesProps {
  language: LanguageCode;
  dictionary: Translation;
}

export const Services = ({ language, dictionary }: ServicesProps) => {
  const services = getServices(language);

  usePageMeta(
    `${dictionary.nav.services} | ${dictionary.common.companyName}`,
    dictionary.services.subtitle
  );

  return <ServicesSection services={services} dictionary={dictionary} />;
};
