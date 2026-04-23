import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { TeamMember, Translation } from "@/types";

interface TeamSectionProps {
  members: TeamMember[];
  dictionary: Translation;
  limit?: number;
}

export const TeamSection = ({ members, dictionary, limit }: TeamSectionProps) => {
  const displayedMembers = limit ? members.slice(0, limit) : members;

  return (
    <Section title={dictionary.team.title} subtitle={dictionary.team.subtitle}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {displayedMembers.map((member) => (
          <Card key={member.id} className="p-0">
            <img
              src={member.imageUrl}
              alt={member.name}
              loading="lazy"
              className="h-56 w-full rounded-t-2xl object-cover"
            />
            <div className="space-y-2 p-5">
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">{member.name}</h3>
              <p className="text-sm font-medium text-brand-primary">{member.role}</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">{member.description}</p>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
};
