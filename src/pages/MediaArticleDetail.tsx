import { Link, Navigate, useParams } from "react-router-dom";
import { Section } from "@/components/layout/Section";
import { LanguageCode, Translation } from "@/types";
import { getArticles } from "@/features/media/data";
import { formatDate } from "@/utils/helpers";
import { usePageMeta } from "@/hooks/usePageMeta";

interface MediaArticleDetailProps {
  language: LanguageCode;
  dictionary: Translation;
}

export const MediaArticleDetail = ({ language, dictionary }: MediaArticleDetailProps) => {
  const { slug } = useParams();
  const article = getArticles(language).find((item) => item.slug === slug);
  const pageTitle = article
    ? `${article.title} | ${dictionary.common.companyName}`
    : `${dictionary.nav.media} | ${dictionary.common.companyName}`;
  const pageDescription = article?.excerpt ?? dictionary.media.subtitle;

  usePageMeta(pageTitle, pageDescription);

  if (!article) {
    return <Navigate to="/media" replace />;
  }

  return (
    <Section>
      <article className="mx-auto max-w-4xl space-y-6">
        <Link to="/media" className="text-sm font-semibold text-brand-primary">
          {dictionary.nav.media}
        </Link>
        <img
          src={article.imageUrl}
          alt={article.title}
          loading="lazy"
          className="h-72 w-full rounded-2xl object-cover shadow-soft sm:h-96"
        />
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {formatDate(article.publishedAt, language)}
        </p>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">{article.title}</h1>
        <p className="leading-7 text-slate-600 dark:text-slate-300">{article.content}</p>
      </article>
    </Section>
  );
};
