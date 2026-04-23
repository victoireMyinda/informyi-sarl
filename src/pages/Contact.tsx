import { ContactSection } from "@/components/sections/ContactSection";
import { Translation } from "@/types";
import { usePageMeta } from "@/hooks/usePageMeta";

interface ContactProps {
  dictionary: Translation;
}

export const Contact = ({ dictionary }: ContactProps) => {
  usePageMeta(
    `${dictionary.nav.contact} | ${dictionary.common.companyName}`,
    dictionary.contact.subtitle
  );

  return <ContactSection dictionary={dictionary} />;
};
