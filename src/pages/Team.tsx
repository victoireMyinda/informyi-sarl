import { TeamSection } from "@/components/sections/TeamSection";
import { LanguageCode, Translation } from "@/types";
import { getTeamMembers } from "@/features/team/data";
import { usePageMeta } from "@/hooks/usePageMeta";

interface TeamProps {
  language: LanguageCode;
  dictionary: Translation;
}

export const Team = ({ language, dictionary }: TeamProps) => {
  const members = getTeamMembers(language);

  usePageMeta(`${dictionary.nav.team} | ${dictionary.common.companyName}`, dictionary.team.subtitle);

  return <TeamSection members={members} dictionary={dictionary} />;
};
