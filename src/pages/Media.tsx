import { Link } from "react-router-dom";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/layout/Section";
import { LanguageCode, Translation } from "@/types";
import { getArticles } from "@/features/media/data";
import { formatDate } from "@/utils/helpers";
import { usePageMeta } from "@/hooks/usePageMeta";

interface MediaProps {
  language: LanguageCode;
  dictionary: Translation;
}

export const Media = ({ language, dictionary }: MediaProps) => {
  const articles = getArticles(language);

  usePageMeta(`${dictionary.nav.media} | ${dictionary.common.companyName}`, dictionary.media.subtitle);

  return (
    <Section title={dictionary.media.title} subtitle={dictionary.media.subtitle}>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {articles.map((article) => (
          <Card key={article.id} className="flex h-full flex-col overflow-hidden p-0">
            <img
              src={article.imageUrl}
              alt={article.title}
              loading="lazy"
              className="h-52 w-full object-cover"
            />
            <div className="flex flex-1 flex-col justify-between p-5">
              <div className="space-y-2">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {formatDate(article.publishedAt, language)}
                </p>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {article.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">{article.excerpt}</p>
              </div>
              <Link to={`/media/${article.slug}`} className="mt-4 text-sm font-semibold text-brand-primary">
                {dictionary.common.readMore}
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
};
