import type { ArticleBuilderData } from "./types";

type UnknownRecord = Record<string, unknown>;

type HelpArticleLike = {
  body?: unknown;
  builderData?: unknown;
  sourceUrl?: unknown;
  summary?: unknown;
  title?: unknown;
};

const articleComponentTypes = new Set([
  "ArticleAccordion",
  "ArticleButton",
  "ArticleCallout",
  "ArticleChecklist",
  "ArticleColumns",
  "ArticleDivider",
  "ArticleGallery",
  "ArticleHeader",
  "ArticleHeading",
  "ArticleIcon",
  "ArticleImage",
  "ArticleImageBox",
  "ArticleLayout",
  "ArticleSteps",
  "ArticleText",
  "ArticleVideo",
]);

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asString(value: unknown, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

function asBoolean(value: unknown, fallback: boolean) {
  return typeof value === "boolean" ? value : fallback;
}

function asNumber(value: unknown, fallback: number) {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function asArray(value: unknown): UnknownRecord[] {
  return Array.isArray(value) ? value.filter(isRecord) : [];
}

function itemType(item: UnknownRecord) {
  return asString(item.type);
}

function itemProps(item: UnknownRecord | undefined) {
  return isRecord(item?.props) ? item.props : {};
}

function articleRootProps(article: HelpArticleLike): ArticleBuilderData["root"]["props"] {
  return {
    pageTitle: asString(article.title, "Help article"),
  };
}

function articleHeaderBlock() {
  return {
    props: {
      cartUrl: "https://andersen-ev.com/cart",
      ctaLabel: "COMPARE MODELS",
      ctaUrl: "https://andersen-ev.com/pages/our-charge-points",
      id: "article-header",
      menuHandle: "main-navigation",
      userUrl: "https://andersen-ev.com/account",
    },
    type: "ArticleHeader",
  } as ArticleBuilderData["content"][number];
}

function textChunks(body: string) {
  return body
    .split(/\n{2,}/)
    .map((chunk) => chunk.trim())
    .filter(Boolean);
}

function articleTextBlock(body: string, index = 0) {
  return {
    props: {
      body,
      id: `article-text-${index + 1}`,
    },
    type: "ArticleText",
  } as ArticleBuilderData["content"][number];
}

function bodyToArticleTextBlocks(body: unknown): ArticleBuilderData["content"] {
  const chunks = textChunks(asString(body));

  if (!chunks.length) {
    return [articleTextBlock("", 0)];
  }

  return chunks.map((chunk, index) => articleTextBlock(chunk, index));
}

function articleLayoutBlock(article: HelpArticleLike, content: ArticleBuilderData["content"]) {
  return {
    props: {
      content,
      id: "article-layout",
      relatedLimit: 3,
      showBackLink: true,
      showFeedback: true,
      showRelated: true,
      showSourceUrl: true,
      summary: asString(article.summary),
      title: asString(article.title, "Help article"),
    },
    type: "ArticleLayout",
  } as ArticleBuilderData["content"][number];
}

function createArticleBuilderData(article: HelpArticleLike, content = bodyToArticleTextBlocks(article.body)): ArticleBuilderData {
  return {
    content: [articleHeaderBlock(), articleLayoutBlock(article, content)],
    root: {
      props: articleRootProps(article),
    },
    zones: {},
  };
}

function normalizeContent(content: unknown): ArticleBuilderData["content"] {
  return asArray(content)
    .filter((item) => articleComponentTypes.has(itemType(item)))
    .map((item) => {
      const props = itemProps(item);
      const nextProps: UnknownRecord = { ...props };

      if (Array.isArray(nextProps.content)) {
        nextProps.content = normalizeContent(nextProps.content);
      }

      if (Array.isArray(nextProps.left)) {
        nextProps.left = normalizeContent(nextProps.left);
      }

      if (Array.isArray(nextProps.middle)) {
        nextProps.middle = normalizeContent(nextProps.middle);
      }

      if (Array.isArray(nextProps.right)) {
        nextProps.right = normalizeContent(nextProps.right);
      }

      return {
        ...item,
        props: nextProps,
      };
    }) as ArticleBuilderData["content"];
}

function isArticleBuilderData(value: unknown): value is ArticleBuilderData {
  return isRecord(value) && Array.isArray(value.content) && isRecord(value.root);
}

function withArticleShell(data: ArticleBuilderData, article: HelpArticleLike): ArticleBuilderData {
  const content = normalizeContent(data.content);
  const header = content.find((item) => item.type === "ArticleHeader") ?? articleHeaderBlock();
  const layout = content.find((item) => item.type === "ArticleLayout");
  const looseContent = content.filter((item) => item.type !== "ArticleHeader" && item.type !== "ArticleLayout");
  const layoutProps = itemProps(layout);
  const slotContent = normalizeContent(layoutProps.content);
  const mergedContent = [...slotContent, ...looseContent];
  const nextLayout = {
    ...(layout ?? articleLayoutBlock(article, [])),
    props: {
      ...itemProps(layout),
      content: mergedContent.length ? mergedContent : bodyToArticleTextBlocks(article.body),
      id: asString(layoutProps.id, "article-layout"),
      relatedLimit: asNumber(layoutProps.relatedLimit, 3),
      showBackLink: asBoolean(layoutProps.showBackLink, true),
      showFeedback: asBoolean(layoutProps.showFeedback, true),
      showRelated: asBoolean(layoutProps.showRelated, true),
      showSourceUrl: asBoolean(layoutProps.showSourceUrl, true),
      summary: asString(layoutProps.summary, asString(article.summary)),
      title: asString(layoutProps.title, asString(article.title, "Help article")),
    },
  } as ArticleBuilderData["content"][number];
  const rootProps = isRecord(data.root.props) ? data.root.props : {};

  return {
    content: [header, nextLayout],
    root: {
      ...data.root,
      props: {
        ...articleRootProps(article),
        ...rootProps,
      },
    },
    zones: {},
  };
}

export function normalizeArticleBuilderData(value: unknown, article: HelpArticleLike = {}): ArticleBuilderData | null {
  if (!isArticleBuilderData(value)) {
    return null;
  }

  const content = normalizeContent(value.content);

  if (!content.length) {
    return null;
  }

  return withArticleShell(
    {
      content,
      root: value.root,
      zones: {},
    },
    article,
  );
}

export function articleToBuilderData(article: HelpArticleLike): ArticleBuilderData {
  const normalized = normalizeArticleBuilderData(article.builderData, article);

  if (normalized) {
    return normalized;
  }

  return createArticleBuilderData(article);
}
