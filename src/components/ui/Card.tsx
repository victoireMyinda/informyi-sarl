import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cx } from "@/utils/helpers";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export const Card = ({ children, className }: CardProps) => (
  <motion.article
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.25 }}
    transition={{ duration: 0.35 }}
    className={cx(
      "rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-700 dark:bg-slate-900",
      className
    )}
  >
    {children}
  </motion.article>
);
