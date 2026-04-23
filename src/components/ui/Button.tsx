import { ButtonHTMLAttributes, ReactNode } from "react";
import { ButtonVariant } from "@/types";
import { cx } from "@/utils/helpers";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-brand-primary text-white hover:bg-sky-600",
  secondary: "bg-brand-dark text-white hover:bg-slate-800",
  outline:
    "border border-slate-300 bg-transparent text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-100 dark:hover:bg-slate-800"
};

export const Button = ({ children, variant = "primary", className, ...props }: ButtonProps) => (
  <button
    className={cx(
      "rounded-xl px-5 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900",
      variantClasses[variant],
      className
    )}
    {...props}
  >
    {children}
  </button>
);
