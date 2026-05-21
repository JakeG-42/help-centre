import { isValidElement, type CSSProperties, type ReactNode } from "react";
import {
  BatteryCharging,
  CalendarClock,
  ChevronDown,
  CircleHelp,
  HardHat,
  Headphones,
  LifeBuoy,
  Menu,
  PlugZap,
  Settings,
  ShoppingBag,
  UserRound,
  WifiOff,
  Wrench,
  X,
} from "lucide-react";
import Link from "next/link";

import { ArticleFeedback } from "@/components/help-centre/ArticleFeedback";

import {
  articleElementComponents,
  ArticleAccordion,
  ArticleButton,
  ArticleCallout,
  ArticleChecklist,
  ArticleColumns,
  ArticleDivider,
  ArticleGallery,
  ArticleHeading,
  ArticleIcon,
  ArticleImage,
  ArticleImageBox,
  ArticleSteps,
  ArticleText,
  ArticleVideo,
} from "./elements";
import type { ArticleBuilderConfig, ArticleBuilderMetadata, ArticleRootProps } from "./types";
import type { BuilderHelpArticle, BuilderHelpCategory, BuilderHelpIcon, BuilderMenu, BuilderMenuItem } from "../types";

const ANDERSEN_HOME_URL = "https://andersen-ev.com";
const ANDERSEN_ACCOUNT_URL = "https://andersen-ev.com/account";
const ANDERSEN_CART_URL = "https://andersen-ev.com/cart";
const ANDERSEN_COMPARE_URL = "https://andersen-ev.com/pages/our-charge-points";
const ANDERSEN_LOGO_URL = "https://andersen-ev.com/cdn/shop/files/Untitled_design_31.png?v=1672740204&width=240";

const helpCategoryIcons = {
  firstCharge: BatteryCharging,
  howTo: CircleHelp,
  installation: Wrench,
  installers: HardHat,
  offline: WifiOff,
  product: PlugZap,
  schedule: CalendarClock,
  setup: Settings,
  support: Headphones,
  troubleshooting: LifeBuoy,
} as const;

const helpCategoryTitleMap: Record<string, string> = {
  "How do I?": "How do I / FAQs?",
  Installation: "Your Installation",
  Installers: "Engineers / Installers",
  Product: "Product Information",
  Support: "Customer Journey",
};

function textValue(value: unknown, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

function inlineValue(value: unknown): ReactNode | null {
  return isValidElement(value) ? value : null;
}

function metadataValue(metadata: unknown): ArticleBuilderMetadata {
  return typeof metadata === "object" && metadata !== null ? (metadata as ArticleBuilderMetadata) : {};
}

function getInternalLinkBasePath(metadata: unknown) {
  const basePath = metadataValue(metadata).internalLinkBasePath;

  return typeof basePath === "string" ? basePath.replace(/\/+$/, "") : "";
}

function previewHref(url: string | undefined, metadata: unknown) {
  const href = textValue(url).trim();

  if (!href) {
    return "";
  }

  if (href.startsWith("#") || href.startsWith("//") || /^[a-z][a-z0-9+.-]*:/i.test(href)) {
    return href;
  }

  const basePath = getInternalLinkBasePath(metadata);

  if (!basePath) {
    return href;
  }

  if (href === "/") {
    return basePath;
  }

  if (href === basePath || href.startsWith(`${basePath}/`)) {
    return href;
  }

  return href.startsWith("/") ? `${basePath}${href}` : href;
}

function arrayValue<T>(value: T[] | unknown): T[] {
  return Array.isArray(value) ? value : [];
}

function getMenus(metadata: unknown): BuilderMenu[] {
  const menus = metadataValue(metadata).menus;

  return Array.isArray(menus) ? menus : [];
}

function getMenu(metadata: unknown, handle: string | undefined) {
  const menus = getMenus(metadata);

  return menus.find((menu) => menu.handle === handle) ?? menus[0] ?? null;
}

function getMenuOptions(metadata: unknown) {
  const menus = getMenus(metadata);

  return menus.length
    ? menus.map((menu) => ({ label: menu.title, value: menu.handle }))
    : [{ label: "Primary navigation", value: "primary" }];
}

function currentArticle(metadata: unknown): BuilderHelpArticle {
  const article = metadataValue(metadata).helpArticle;

  return article ?? {
    body: "",
    categorySlug: "support",
    path: "/help-centre",
    slug: "article",
    title: "Help article",
  };
}

function currentCategory(metadata: unknown): BuilderHelpCategory {
  const article = currentArticle(metadata);
  const category = metadataValue(metadata).helpCategory;

  return category ?? {
    path: `/help-centre/${article.categorySlug}`,
    slug: article.categorySlug,
    title: article.sectionHeading || "Help Centre",
  };
}

function helpArticles(metadata: unknown) {
  const articles = metadataValue(metadata).helpArticles;

  return Array.isArray(articles) ? articles : [];
}

function helpCategories(metadata: unknown) {
  const categories = metadataValue(metadata).helpCategories;

  return Array.isArray(categories) ? categories : [];
}

function HelpCategoryIcon({ icon }: { icon?: BuilderHelpIcon | string }) {
  const Icon = helpCategoryIcons[icon as keyof typeof helpCategoryIcons] ?? CircleHelp;

  return <Icon aria-hidden="true" strokeWidth={1.8} />;
}

function HeaderMenuItem({ item, metadata }: { item: BuilderMenuItem; metadata: unknown }) {
  const children = arrayValue<BuilderMenuItem>(item.children);
  const href = previewHref(item.url, metadata) || "#";

  return (
    <div className="puck-menu-item">
      <a className="puck-menu-trigger" href={href}>
        <span>{item.label}</span>
        {children.length ? (
          <ChevronDown aria-hidden="true" className="puck-menu-chevron" size={13} strokeLinecap="square" strokeLinejoin="miter" strokeWidth={5} />
        ) : null}
      </a>
      {children.length ? (
        <div className="puck-menu-dropdown">
          {children.map((child) => (
            <a href={previewHref(child.url, metadata) || "#"} key={`${child.label}-${child.url}`}>
              {child.label}
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function HeaderMobileMenu({ menu, metadata }: { menu: BuilderMenu | null; metadata: unknown }) {
  return (
    <details className="puck-mobile-menu">
      <summary aria-label="Open menu" className="puck-mobile-menu-trigger">
        <Menu aria-hidden="true" className="puck-mobile-menu-icon puck-mobile-menu-icon-open" size={21} strokeWidth={2} />
        <X aria-hidden="true" className="puck-mobile-menu-icon puck-mobile-menu-icon-close" size={21} strokeWidth={2} />
        <span className="puck-sr-only">Open menu</span>
      </summary>
      <nav aria-label={`${menu?.title ?? "Site menu"} mobile`} className="puck-mobile-menu-panel">
        <div className="puck-mobile-menu-list">
          {arrayValue<BuilderMenuItem>(menu?.items).map((item) => {
            const children = arrayValue<BuilderMenuItem>(item.children);
            const href = previewHref(item.url, metadata) || "#";

            if (!children.length) {
              return (
                <a className="puck-mobile-menu-link" href={href} key={`${item.label}-${item.url}`}>
                  {item.label}
                </a>
              );
            }

            return (
              <details className="puck-mobile-menu-item" key={`${item.label}-${item.url}`} name="puck-mobile-menu-accordion">
                <summary className="puck-mobile-menu-summary">
                  <span>{item.label}</span>
                  <span className="puck-mobile-menu-chevron">
                    <ChevronDown aria-hidden="true" size={17} strokeWidth={2.5} />
                  </span>
                </summary>
                <div className="puck-mobile-submenu">
                  <a href={href}>View {item.label}</a>
                  {children.map((child) => (
                    <a href={previewHref(child.url, metadata) || "#"} key={`${child.label}-${child.url}`}>
                      {child.label}
                    </a>
                  ))}
                </div>
              </details>
            );
          })}
        </div>
      </nav>
    </details>
  );
}

function Root({ children, pageTitle }: ArticleRootProps & { children: ReactNode }) {
  return (
    <main
      className="article-builder-page puck-platform-page puck-theme-andersenEV puck-density-normal puck-font-sans"
      style={{ "--article-page-title": `"${pageTitle ?? "Help article"}"` } as CSSProperties}
    >
      {children}
    </main>
  );
}

export const articleBuilderConfig: ArticleBuilderConfig = {
  categories: {
    article: {
      components: articleElementComponents,
      defaultExpanded: true,
      title: "Article elements",
    },
    layout: {
      components: ["ArticleLayout"],
      visible: false,
    },
    navigation: {
      components: ["ArticleHeader"],
      visible: false,
    },
  },
  components: {
    ArticleHeader: {
      defaultProps: {
        cartUrl: ANDERSEN_CART_URL,
        ctaLabel: "COMPARE MODELS",
        ctaUrl: ANDERSEN_COMPARE_URL,
        menuHandle: "main-navigation",
        userUrl: ANDERSEN_ACCOUNT_URL,
      },
      fields: {
        menuHandle: { label: "Menu", options: [{ label: "Primary navigation", value: "primary" }], type: "select" },
        userUrl: { label: "Account URL", type: "text" },
        cartUrl: { label: "Cart URL", type: "text" },
        ctaLabel: { label: "CTA label", type: "text" },
        ctaUrl: { label: "CTA URL", type: "text" },
      },
      label: "Header",
      resolveFields: (data, params) => ({
        ...params.fields,
        menuHandle: {
          label: "Menu",
          options: getMenuOptions(params.metadata),
          type: "select",
        },
      }),
      render: (props) => {
        const menu = getMenu(props.puck.metadata, props.menuHandle);

        return (
          <div className="puck-site-header-stack puck-site-header-stack-sticky">
            <header className="puck-section puck-align-left puck-font-display puck-effect-none puck-hover-none puck-scroll-none puck-shadow-none puck-width-full puck-site-header">
              <HeaderMobileMenu menu={menu} metadata={props.puck.metadata} />
              <a className="puck-site-brand" href={ANDERSEN_HOME_URL}>
                {/* eslint-disable-next-line @next/next/no-img-element -- Andersen logo is loaded from the live Shopify CDN. */}
                <img alt="Andersen EV" className="puck-site-logo-image" src={ANDERSEN_LOGO_URL} />
              </a>
              <nav aria-label={menu?.title ?? "Site menu"} className="puck-menu puck-menu-horizontal">
                {arrayValue<BuilderMenuItem>(menu?.items).map((item) => (
                  <HeaderMenuItem item={item} key={`${item.label}-${item.url}`} metadata={props.puck.metadata} />
                ))}
              </nav>
              <div className="puck-site-actions">
                <a aria-label="Account" className="puck-site-icon-button" href={previewHref(props.userUrl || ANDERSEN_ACCOUNT_URL, props.puck.metadata)}>
                  <UserRound aria-hidden="true" size={18} strokeWidth={2} />
                </a>
                <a aria-label="Cart" className="puck-site-icon-button" href={previewHref(props.cartUrl || ANDERSEN_CART_URL, props.puck.metadata)}>
                  <ShoppingBag aria-hidden="true" size={18} strokeWidth={2} />
                </a>
                {props.ctaLabel && props.ctaUrl ? (
                  <a className="puck-header-compare-button" href={previewHref(props.ctaUrl, props.puck.metadata)}>
                    {props.ctaLabel}
                  </a>
                ) : null}
              </div>
            </header>
          </div>
        );
      },
    },
    ArticleLayout: {
      defaultProps: {
        content: [],
        relatedLimit: 3,
        showBackLink: true,
        showFeedback: true,
        showRelated: true,
        showSourceUrl: true,
        summary: "",
        title: "",
      },
      fields: {
        title: { contentEditable: true, label: "Article title", type: "text" },
        summary: { contentEditable: true, label: "Subheading", type: "textarea" },
        showBackLink: { label: "Show back link", type: "radio", options: [{ label: "Yes", value: true }, { label: "No", value: false }] },
        showRelated: { label: "Show related articles", type: "radio", options: [{ label: "Yes", value: true }, { label: "No", value: false }] },
        relatedLimit: { label: "Related article limit", max: 6, min: 1, step: 1, type: "number" },
        showSourceUrl: { label: "Show source URL", type: "radio", options: [{ label: "Yes", value: true }, { label: "No", value: false }] },
        showFeedback: { label: "Show feedback", type: "radio", options: [{ label: "Yes", value: true }, { label: "No", value: false }] },
        content: {
          allow: articleElementComponents,
          label: "Article content",
          type: "slot",
        },
      },
      label: "Article shell",
      render: (props) => {
        const metadata = props.puck.metadata;
        const article = currentArticle(metadata);
        const category = currentCategory(metadata);
        const relatedLimit = typeof props.relatedLimit === "number" && Number.isFinite(props.relatedLimit) ? props.relatedLimit : 3;
        const related = helpArticles(metadata)
          .filter((candidate) => candidate.path !== article.path)
          .filter((candidate) => candidate.categorySlug === article.categorySlug)
          .slice(0, relatedLimit);
        const categories = helpCategories(metadata).filter((candidate) => candidate.slug !== category.slug);
        const articleTitle = textValue(props.title, article.title);
        const articleSummary = textValue(props.summary, article.summary);

        return (
          <section className="puck-section puck-align-left puck-font-sans puck-effect-none puck-hover-none puck-scroll-none puck-shadow-none puck-width-wide puck-help-article-layout">
            <div className="puck-help-article-layout__inner">
              <article className="puck-help-article-template puck-help-article-layout__content">
                {props.showBackLink ? (
                  <Link className="help-article-back" href={previewHref(category.path, metadata) || category.path}>
                    Back to article list
                  </Link>
                ) : null}
                <p className="help-article-kicker">{article.sectionHeading || category.title}</p>
                <h1>{inlineValue(props.title) ?? articleTitle}</h1>
                {inlineValue(props.summary) || articleSummary ? (
                  <p className="help-article-summary">{inlineValue(props.summary) ?? articleSummary}</p>
                ) : null}
                {props.content?.({
                  className: `puck-help-article-extra-content ${props.puck.isEditing ? "is-editing" : ""}`,
                  minEmptyHeight: props.puck.isEditing ? 180 : 0,
                })}
                {props.showSourceUrl && article.sourceUrl ? (
                  <a className="help-article-source" href={article.sourceUrl} rel="noreferrer" target="_blank">
                    Source reference
                  </a>
                ) : null}
                {props.showFeedback && !props.puck.isEditing ? (
                  <ArticleFeedback articlePath={article.path} articleTitle={articleTitle} categorySlug={article.categorySlug} />
                ) : null}
              </article>
              <aside className="puck-help-article-sidebar" aria-label="Related Help Centre content">
                {props.showRelated ? (
                  <div className="puck-help-sidebar-panel">
                    <div className="puck-help-sidebar-heading puck-help-sidebar-heading-subtle">
                      <h2 className="puck-help-sidebar-label">Related Articles</h2>
                    </div>
                    {related.length ? (
                      <div className="puck-help-sidebar-related-list">
                        {related.map((item) => (
                          <Link className="puck-help-sidebar-related-card" href={previewHref(item.path, metadata) || item.path} key={item.path}>
                            <span>{item.sectionHeading || category.title}</span>
                            <strong>{item.title}</strong>
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <p className="help-template-empty">Related articles will appear here.</p>
                    )}
                  </div>
                ) : null}
                {categories.length ? (
                  <div className="puck-help-sidebar-panel">
                    <div className="puck-help-sidebar-heading puck-help-sidebar-heading-subtle">
                      <h2 className="puck-help-sidebar-label">Categories</h2>
                    </div>
                    <div className="puck-help-sidebar-category-grid puck-help-sidebar-category-columns-2">
                      {categories.map((item) => (
                        <Link className="puck-help-sidebar-category-card" href={previewHref(item.path, metadata) || item.path} key={item.path}>
                          <span className="puck-help-sidebar-category-icon">
                            <HelpCategoryIcon icon={item.icon} />
                          </span>
                          <span className="puck-help-sidebar-category-name">{helpCategoryTitleMap[item.title] ?? item.title}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : null}
              </aside>
            </div>
          </section>
        );
      },
    },
    ArticleHeading,
    ArticleText,
    ArticleImage,
    ArticleVideo,
    ArticleButton,
    ArticleDivider,
    ArticleIcon,
    ArticleImageBox,
    ArticleGallery,
    ArticleAccordion,
    ArticleColumns,
    ArticleCallout,
    ArticleChecklist,
    ArticleSteps,
  },
  root: {
    fields: {
      pageTitle: { label: "Page title", type: "text" },
    },
    render: Root,
  },
};
