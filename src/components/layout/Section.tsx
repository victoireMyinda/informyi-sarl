import { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { cx } from "@/utils/helpers";

interface SectionProps {
  id?: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

export const Section = ({ id, title, subtitle, children, className }: SectionProps) => (
  <section id={id} className={cx("py-16 sm:py-20", className)}>
    <Container>
      {title || subtitle ? (
        <header className="mb-8 max-w-3xl space-y-3">
          {title ? (
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
              {title}
            </h2>
          ) : null}
          {subtitle ? <p className="text-slate-600 dark:text-slate-300">{subtitle}</p> : null}
        </header>
      ) : null}
      {children}
    </Container>
  </section>
);
