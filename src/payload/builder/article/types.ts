import type { Config, Data, Slot } from "@puckeditor/core";

import type { BuilderHelpArticle, BuilderHelpCategory, BuilderMenu } from "../types";

export type ArticleAlign = "center" | "left" | "right";
export type ArticleWidth = "default" | "full" | "narrow";
export type ArticleTone = "info" | "success" | "warning";
export type ArticleElementBackground = {
  backgroundBorderColor?: string;
  backgroundColor?: string;
  backgroundPadding?: "compact" | "comfortable" | "none" | "spacious";
  backgroundRadius?: "medium" | "none" | "small";
};

export type ArticleRootProps = {
  pageTitle?: string;
};

export type ArticleComponents = {
  ArticleAccordion: ArticleElementBackground & {
    items?: {
      body?: string;
      defaultOpen?: boolean;
      heading?: string;
      imageAlt?: string;
      imageAspect?: "auto" | "landscape" | "square" | "wide";
      imageCaption?: string;
      imageEffect?: "lift" | "none" | "softShadow" | "zoom";
      imageFit?: "contain" | "cover";
      imagePosition?: "bottom" | "left" | "right" | "top";
      imageUrl?: string;
    }[];
  };
  ArticleButton: ArticleElementBackground & {
    align?: ArticleAlign;
    label?: string;
    style?: "primary" | "secondary" | "text";
    url?: string;
  };
  ArticleCallout: {
    accentColor?: string;
    backgroundColor?: string;
    backgroundPadding?: "compact" | "comfortable" | "none" | "spacious";
    backgroundRadius?: "medium" | "none" | "small";
    bodySize?: "large" | "normal" | "small";
    body?: string;
    borderColor?: string;
    headingColor?: string;
    heading?: string;
    textAlign?: ArticleAlign;
    textColor?: string;
    tone?: ArticleTone;
  };
  ArticleChecklist: ArticleElementBackground & {
    heading?: string;
    iconColor?: string;
    items?: {
      text?: string;
    }[];
  };
  ArticleColumns: ArticleElementBackground & {
    columnBackgroundColor?: string;
    columnBorderColor?: string;
    columnRadius?: "medium" | "none" | "small";
    contentGap?: "comfortable" | "compact" | "tight";
    contentPadding?: "comfortable" | "compact" | "none";
    columns?: "2" | "3";
    gap?: "comfortable" | "compact";
    left?: Slot<ArticleComponents>;
    middle?: Slot<ArticleComponents>;
    right?: Slot<ArticleComponents>;
  };
  ArticleDivider: ArticleElementBackground & {
    color?: string;
    spacing?: "large" | "medium" | "small";
    style?: "solid" | "subtle";
  };
  ArticleGallery: ArticleElementBackground & {
    aspect?: "auto" | "landscape" | "square" | "wide";
    columns?: "2" | "3";
    effect?: "lift" | "none" | "softShadow" | "zoom";
    fit?: "contain" | "cover";
    images?: {
      alt?: string;
      caption?: string;
      href?: string;
      target?: "new" | "same";
      url?: string;
    }[];
    width?: ArticleWidth;
  };
  ArticleHeading: ArticleElementBackground & {
    align?: ArticleAlign;
    bottomSpacing?: "flush" | "large" | "none" | "normal" | "tight";
    color?: string;
    level?: "h2" | "h3" | "h4";
    padding?: "large" | "none" | "normal" | "tight";
    text?: string;
    width?: ArticleWidth;
  };
  ArticleIcon: ArticleElementBackground & {
    align?: ArticleAlign;
    icon?: "alert" | "check" | "info" | "spark";
    iconColor?: string;
    label?: string;
    textColor?: string;
  };
  ArticleImage: ArticleElementBackground & {
    align?: ArticleAlign;
    alt?: string;
    aspect?: "auto" | "landscape" | "square" | "wide";
    caption?: string;
    effect?: "lift" | "none" | "softShadow" | "zoom";
    fit?: "contain" | "cover";
    imageBorderColor?: string;
    imageInset?: "comfortable" | "compact" | "none" | "spacious";
    url?: string;
    width?: ArticleWidth;
  };
  ArticleImageBox: ArticleElementBackground & {
    body?: string;
    heading?: string;
    imageAspect?: "auto" | "landscape" | "square" | "wide";
    imageAlt?: string;
    imageEffect?: "lift" | "none" | "softShadow" | "zoom";
    imageFit?: "contain" | "cover";
    imageHref?: string;
    imageSide?: "left" | "right" | "top";
    imageTarget?: "new" | "same";
    imageUrl?: string;
  };
  ArticleLayout: {
    content?: Slot<ArticleComponents>;
    relatedLimit?: number;
    showBackLink?: boolean;
    showFeedback?: boolean;
    showRelated?: boolean;
    showSourceUrl?: boolean;
    summary?: string;
    title?: string;
  };
  ArticleSteps: ArticleElementBackground & {
    heading?: string;
    iconColor?: string;
    iconTextColor?: string;
    steps?: {
      body?: string;
      heading?: string;
    }[];
  };
  ArticleText: ArticleElementBackground & {
    body?: string;
  };
  ArticleVideo: ArticleElementBackground & {
    aspect?: "standard" | "square" | "wide";
    caption?: string;
    title?: string;
    url?: string;
    width?: ArticleWidth;
  };
  ArticleHeader: {
    cartUrl?: string;
    ctaLabel?: string;
    ctaUrl?: string;
    menuHandle?: string;
    userUrl?: string;
  };
};

export type ArticleBuilderCategoryName = "article" | "layout" | "navigation";
export type ArticleBuilderConfig = Config<ArticleComponents, ArticleRootProps, ArticleBuilderCategoryName>;
export type ArticleBuilderData = Data<ArticleComponents, ArticleRootProps>;

export type ArticleBuilderMetadata = {
  helpArticle?: BuilderHelpArticle | null;
  helpArticles?: BuilderHelpArticle[];
  helpCategories?: BuilderHelpCategory[];
  helpCategory?: BuilderHelpCategory | null;
  internalLinkBasePath?: string;
  menus?: BuilderMenu[];
};
