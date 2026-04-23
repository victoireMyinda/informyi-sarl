import { TextareaHTMLAttributes } from "react";
import { cx } from "@/utils/helpers";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string;
  label: string;
  error?: string;
}

export const TextArea = ({ id, label, error, className, ...props }: TextAreaProps) => (
  <div className="space-y-2">
    <label htmlFor={id} className="text-sm font-medium text-slate-700 dark:text-slate-200">
      {label}
    </label>
    <textarea
      id={id}
      className={cx(
        "min-h-32 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100",
        className
      )}
      {...props}
    />
    {error ? <p className="text-xs text-red-500">{error}</p> : null}
  </div>
);
