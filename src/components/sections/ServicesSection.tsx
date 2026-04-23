import { Link } from "react-router-dom";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { Service, Translation } from "@/types";
import { Button } from "@/components/ui/Button";

interface ServicesSectionProps {
  services: Service[];
  dictionary: Translation;
}

export const ServicesSection = ({ services, dictionary }: ServicesSectionProps) => (
  <Section title={dictionary.services.title} subtitle={dictionary.services.subtitle}>
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {services.map((service) => (
        <Card key={service.id} className="flex h-full flex-col overflow-hidden p-0">
          <img
            src={service.imageUrl}
            alt={service.title}
            loading="lazy"
            className="h-48 w-full object-cover"
          />
          <div className="flex flex-1 flex-col justify-between p-5">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{service.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">{service.description}</p>
            </div>
            <Link to="/services" className="mt-4 inline-block">
              <Button variant="outline">{dictionary.common.readMore}</Button>
            </Link>
          </div>
        </Card>
      ))}
    </div>
  </Section>
);
