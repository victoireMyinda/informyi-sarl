import { Link } from "react-router-dom";
import { Translation } from "@/types";
import { Container } from "./Container";

interface FooterProps {
  dictionary: Translation;
}

export const Footer = ({ dictionary }: FooterProps) => (
  <footer className="border-t border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950">
    <Container className="space-y-6">
      <div className="space-y-2">
        <p className="text-lg font-bold text-brand-primary">{dictionary.common.companyName}</p>
        <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-300">
          {dictionary.footer.description}
        </p>
      </div>

      <div className="flex flex-col gap-3 border-t border-slate-200 pt-6 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p>
          {new Date().getFullYear()} {dictionary.common.companyName}. {dictionary.footer.rights}
        </p>
        <div className="flex gap-4">
          <Link to="/contact" className="hover:text-brand-primary">
            {dictionary.nav.contact}
          </Link>
          <Link to="/media" className="hover:text-brand-primary">
            {dictionary.nav.media}
          </Link>
        </div>
      </div>
    </Container>
  </footer>
);
