import { Render } from "@puckeditor/core/rsc";

import { articleBuilderConfig } from "@/payload/builder/article/config";
import { normalizeArticleBuilderData } from "@/payload/builder/article/convert";
import { normalizeBuilderData } from "@/payload/builder/convert";
import { builderConfig } from "@/payload/builder/puck-config";
import type { BuilderHelpArticle, BuilderHelpCategory, BuilderMenu } from "@/payload/builder/types";
import { SiteFooter } from "./site-footer";

export function PuckBuilderRenderer({
  data,
  helpArticle,
  helpArticles,
  helpCategories,
  helpCategory,
  hideHelpArticleSections = false,
  internalLinkBasePath = "",
  kind = "page",
  menus,
  routeSlug,
  showFooter = true,
}: {
  data: unknown;
  helpArticle?: BuilderHelpArticle | null;
  helpArticles?: BuilderHelpArticle[];
  helpCategories?: BuilderHelpCategory[];
  helpCategory?: BuilderHelpCategory | null;
  hideHelpArticleSections?: boolean;
  internalLinkBasePath?: string;
  kind?: "article" | "page";
  menus: BuilderMenu[];
  routeSlug?: string;
  showFooter?: boolean;
}) {
  const metadata = { helpArticle, helpArticles, helpCategories, helpCategory, hideHelpArticleSections, internalLinkBasePath, menus, routeSlug };

  if (kind === "article") {
    const articleBuilderData = normalizeArticleBuilderData(data, helpArticle ?? {});

    if (!articleBuilderData) {
      return null;
    }

    return (
      <>
        <Render config={articleBuilderConfig} data={articleBuilderData} metadata={metadata} />
        {showFooter ? <SiteFooter internalLinkBasePath={internalLinkBasePath} menus={menus} /> : null}
      </>
    );
  }

  const builderData = normalizeBuilderData(data);

  if (!builderData) {
    return null;
  }

  return (
    <>
      <Render
        config={builderConfig}
        data={builderData}
        metadata={metadata}
      />
      {showFooter ? <SiteFooter internalLinkBasePath={internalLinkBasePath} menus={menus} /> : null}
    </>
  );
}
