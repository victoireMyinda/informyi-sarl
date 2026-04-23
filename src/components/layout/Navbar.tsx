import { Link, NavLink } from "react-router-dom";
import { LanguageCode, Translation } from "@/types";
import { Button } from "@/components/ui/Button";
import { useTheme } from "@/hooks/useTheme";
import { cx } from "@/utils/helpers";
import { useState } from "react";

interface NavbarProps {
  language: LanguageCode;
  dictionary: Translation;
  onLanguageToggle: () => void;
}

const navItems = [
  { path: "/", key: "home" as const },
  { path: "/about", key: "about" as const },
  { path: "/services", key: "services" as const },
  { path: "/team", key: "team" as const },
  { path: "/partners", key: "partners" as const },
  { path: "/media", key: "media" as const },
  { path: "/contact", key: "contact" as const }
];

export const Navbar = ({ language, dictionary, onLanguageToggle }: NavbarProps) => {
  const { theme, toggleTheme } = useTheme();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="text-lg font-bold text-brand-primary">
          {dictionary.common.companyName}
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cx(
                  "text-sm font-medium transition",
                  isActive
                    ? "text-brand-primary"
                    : "text-slate-700 hover:text-brand-primary dark:text-slate-200"
                )
              }
            >
              {dictionary.nav[item.key]}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button variant="outline" onClick={onLanguageToggle}>
            {language === "fr" ? "EN" : "FR"}
          </Button>
          <Button variant="outline" onClick={toggleTheme}>
            {theme === "light" ? "Dark" : "Light"}
          </Button>
        </div>

        <button
          aria-label="Toggle mobile menu"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm lg:hidden dark:border-slate-700"
          onClick={() => setIsMobileOpen((isOpen) => !isOpen)}
        >
          Menu
        </button>
      </div>

      {isMobileOpen ? (
        <div className="border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-950 lg:hidden">
          <nav className="space-y-3">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileOpen(false)}
                className={({ isActive }) =>
                  cx(
                    "block text-sm font-medium",
                    isActive
                      ? "text-brand-primary"
                      : "text-slate-700 hover:text-brand-primary dark:text-slate-200"
                  )
                }
              >
                {dictionary.nav[item.key]}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 flex gap-3">
            <Button variant="outline" onClick={onLanguageToggle}>
              {language === "fr" ? "EN" : "FR"}
            </Button>
            <Button variant="outline" onClick={toggleTheme}>
              {theme === "light" ? "Dark" : "Light"}
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
};
