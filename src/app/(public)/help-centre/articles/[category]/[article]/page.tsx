import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PuckBuilderRenderer } from "@/components/payload/puck-builder-renderer";
import { getHelpCategoryPath } from "@/lib/help-centre/article-routing";
import { getHelpArticlePageData } from "@/lib/help-centre/articles";
import { siteConfig } from "@/lib/seo";

export const dynamic = "force-dynamic";

type HelpArticlePageProps = {
  params: Promise<{
    article: string;
    category: string;
  }>;
};

export async function generateMetadata({ params }: HelpArticlePageProps): Promise<Metadata> {
  const { article, category } = await params;
  const data = await getHelpArticlePageData(category, article);

  if (!data.article) {
    return {
      title: "Help article",
      robots: {
        follow: false,
        index: false,
      },
    };
  }

  return {
    title: data.article.title,
    description: data.article.summary || siteConfig.description,
  };
}

export default async function HelpArticlePage({ params }: HelpArticlePageProps) {
  const { article, category } = await params;
  const data = await getHelpArticlePageData(category, article);

  if (!data.article) {
    notFound();
  }

  const helpArticle = data.article;
  const helpCategory =
    data.category ??
    ({
      articles: [helpArticle],
      description: helpArticle.summary,
      heading: helpArticle.sectionHeading,
      path: getHelpCategoryPath(helpArticle.categorySlug),
      slug: helpArticle.categorySlug,
      title: helpArticle.sectionHeading,
    } as const);

  return (
    <PuckBuilderRenderer
      data={helpArticle.builderData}
      helpArticle={helpArticle}
      helpArticles={helpCategory.articles}
      helpCategories={data.categories}
      helpCategory={helpCategory}
      kind="article"
      menus={data.menus}
    />
  );
}
