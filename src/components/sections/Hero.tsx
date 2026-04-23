import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Translation } from "@/types";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";

interface HeroProps {
  dictionary: Translation;
}

export const Hero = ({ dictionary }: HeroProps) => (
  <section className="bg-slate-50 py-16 dark:bg-slate-900 sm:py-20">
    <Container>
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="space-y-6"
        >
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-5xl">
            {dictionary.home.heroTitle}
          </h1>
          <p className="max-w-2xl text-base text-slate-600 dark:text-slate-300 sm:text-lg">
            {dictionary.home.heroSubtitle}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/services">
              <Button>{dictionary.home.heroPrimaryCta}</Button>
            </Link>
            <Link to="/about">
              <Button variant="outline">{dictionary.home.heroSecondaryCta}</Button>
            </Link>
          </div>
        </motion.div>

        <motion.img
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45 }}
          src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1400&q=80"
          alt="Corporate team discussion"
          loading="lazy"
          className="h-72 w-full rounded-3xl object-cover shadow-soft sm:h-96"
        />
      </div>
    </Container>
  </section>
);
