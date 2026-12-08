import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { CATEGORY_LABEL, pick, type Article } from "@/content/articles";

/** Article teaser: picture, category, title. Used by the index, author pages and "keep reading". */
export function ArticleCard({
  article,
  locale,
  readLabel,
}: {
  article: Article;
  locale: AppLocale;
  readLabel: string;
}) {
  return (
    <Link
      href={{ pathname: "/blog/[slug]", params: { slug: pick(article.slug, locale) } }}
      className="group art-card"
    >
      <div className="art-pic">
        <Image
          src={article.image}
          alt={pick(article.imageAlt, locale)}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="art-img"
        />
      </div>
      <div className="art-body">
        <p className="art-cat">{CATEGORY_LABEL[article.category][locale]}</p>
        <p className="art-title">{pick(article.title, locale)}</p>
        <p className="art-more">{readLabel} →</p>
      </div>
    </Link>
  );
}
