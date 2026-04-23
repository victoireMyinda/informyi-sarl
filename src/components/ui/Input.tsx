import { InputHTMLAttributes } from "react";
import { cx } from "@/utils/helpers";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  error?: string;
}

export const Input = ({ id, label, error, className, ...props }: InputProps) => (
  <div className="space-y-2">
    <label htmlFor={id} className="text-sm font-medium text-slate-700 dark:text-slate-200">
      {label}
    </label>
    <input
      id={id}
      className={cx(
        "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100",
        className
      )}
      {...props}
    />
    {error ? <p className="text-xs text-red-500">{error}</p> : null}
  </div>
);
