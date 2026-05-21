import type { DocumentViewServerProps } from "payload";

import { getHelpArticlePath, getHelpCategoryPath } from "@/lib/help-centre/article-routing";
import { getPublishedHelpCategories } from "@/lib/help-centre/articles";
import { articleToBuilderData } from "@/payload/builder/article/convert";
import { pageToBuilderData } from "@/payload/builder/convert";
import { applyDefaultBuilderRootProps, getBuilderMenus } from "@/payload/builder/metadata";
import type { BuilderHelpArticle, BuilderHelpCategory } from "@/payload/builder/types";

import { VisualBuilderClient } from "./VisualBuilderClient";

function getPublicSiteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL ?? "https://help.andersen-ev.com").replace(/\/+$/, "");
}

function getPreviewUrl(slug: unknown) {
  const path = typeof slug === "string" && slug !== "home" ? `/${slug}` : "/";

  return `${getPublicSiteUrl()}${path}`;
}

function recordValue(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null && !Array.isArray(value) ? (value as Record<string, unknown>) : null;
}

function stringValue(value: unknown, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

function getArticleCategory(article: Record<string, unknown>): BuilderHelpCategory {
  const category = recordValue(article.category);
  const slug = stringValue(category?.slug, "support");
  const title = stringValue(category?.title, "Support");
  const description = stringValue(category?.description);

  return {
    description,
    heading: title,
    id: typeof category?.id === "number" || typeof category?.id === "string" ? category.id : undefined,
    icon: stringValue(category?.icon, "support"),
    path: getHelpCategoryPath(slug),
    slug,
    title,
  };
}

function getArticleMeta(article: Record<string, unknown>, category: BuilderHelpCategory): BuilderHelpArticle {
  const title = stringValue(article.title, "Help article");
  const slug = stringValue(article.slug, "article");

  return {
    body: stringValue(article.body),
    builderData: null,
    categorySlug: category.slug,
    path: getHelpArticlePath(category.slug, slug),
    reviewStatus: stringValue(article.reviewStatus),
    sectionAnchor: category.slug,
    sectionHeading: category.heading || category.title,
    slug,
    sourceUrl: stringValue(article.sourceUrl),
    summary: stringValue(article.summary),
    title,
  };
}

function categoryArticlesForEditor(categories: { articles?: BuilderHelpArticle[]; slug: string }[], category: BuilderHelpCategory, article: BuilderHelpArticle) {
  const categoryArticles = categories.find((item) => item.slug === category.slug)?.articles ?? [];

  return categoryArticles.some((item) => item.slug === article.slug) ? categoryArticles : [article, ...categoryArticles];
}

export async function VisualBuilderView({ doc, initPageResult }: DocumentViewServerProps) {
  if (!initPageResult.req.user) {
    return (
      <div className="visual-builder-view">
        <div className="visual-builder-toolbar">
          <div>
            <p className="visual-builder-kicker">Andersen EV Visual Editor</p>
            <h1>Sign in required</h1>
          </div>
        </div>
      </div>
    );
  }

  const page = doc as {
    builderData?: unknown;
    body?: string;
    category?: unknown;
    id?: number | string;
    slug?: string;
    title?: string;
  };
  const isHelpArticle = Boolean(page.category) && typeof page.body === "string";
  const slug = page.slug ?? "home";
  const title = page.title ?? "Untitled page";
  const payload = initPageResult.req.payload;
  const [menus, helpCategories] = await Promise.all([
    getBuilderMenus(payload),
    getPublishedHelpCategories(payload),
  ]);

  if (isHelpArticle) {
    const article = page as Record<string, unknown>;
    const category = getArticleCategory(article);
    const articleMeta = getArticleMeta(article, category);
    const helpArticles = categoryArticlesForEditor(helpCategories, category, articleMeta);
    const categories = helpCategories.some((item) => item.slug === category.slug) ? helpCategories : [category, ...helpCategories];

    return (
      <VisualBuilderClient
        builderData={articleToBuilderData(article)}
        documentId={String(page.id)}
        documentKind="helpArticle"
        headerPath={articleMeta.path}
        helpArticle={articleMeta}
        helpArticles={helpArticles}
        helpCategories={categories}
        helpCategory={category}
        menus={menus}
        previewUrl={`${getPublicSiteUrl()}${articleMeta.path}`}
        showNewPageButton={false}
        title={title}
      />
    );
  }

  return (
    <VisualBuilderClient
      builderData={applyDefaultBuilderRootProps(pageToBuilderData(page))}
      documentId={String(page.id)}
      documentKind="page"
      headerPath={slug === "home" ? "/" : `/${slug}`}
      menus={menus}
      previewUrl={getPreviewUrl(slug)}
      title={title}
    />
  );
}
