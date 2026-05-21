import type { PageElementFactory } from "./shared";

export const createHelpCategoryGridBlock: PageElementFactory<"HelpCategoryGridBlock"> = (deps) => {
  const { ArrowRight, HelpCategoryIcon, HelpCentreSearch, advancedDesignFields, arrayValue, defaultDesign, defaultHelpCategories, defaultPinnedHelpArticles, featuredHelpArticleUrls, getHelpArticles, getHelpCategories, getSectionClassName, getSectionStyle, helpCategoryColumnOptions, helpCategoryHref, helpCategoryIconOptions, helpCategoryTitleMap, previewHref, resolveAdvancedFields, textValue } = deps;

  return {
      defaultProps: {
        ...defaultDesign,
        backgroundColor: "#ffffff",
        bodySize: 1.05,
        categories: [...defaultHelpCategories],
        colorControls: { ...defaultDesign.colorControls, backgroundColor: "#ffffff", textColor: "#032536", surfaceColor: "#f5f8fa" },
        columns: "2",
        elementBorderRadius: 10,
        elementGap: 1.25,
        elementPadding: 1.85,
        fontFamily: "sans",
        heading: "Help Centre",
        headingSize: 2.4,
        hoverEffect: "lift",
        intro: "Need help? Use our new self help centre, if you require further assistance we will automatically connect you with our support team.",
        pinnedArticles: [...defaultPinnedHelpArticles],
        pinnedHeading: "Featured articles",
        sectionPaddingBottom: 2.5,
        sectionPaddingTop: 1,
        sectionWidth: "wide",
        spacingControls: { ...defaultDesign.spacingControls, elementGap: 1.25, elementPadding: 1.85, sectionPaddingBottom: 2.5, sectionPaddingTop: 1, sectionWidth: "wide" },
        surfaceColor: "#f5f8fa",
        textColor: "#032536",
        typographyControls: { ...defaultDesign.typographyControls, bodySize: 1.05, fontFamily: "sans", headingSize: 2.4 },
      },
      fields: {
        heading: { contentEditable: true, label: "Heading", type: "text" },
        intro: { contentEditable: true, label: "Intro", type: "textarea" },
        columns: { label: "Columns", options: helpCategoryColumnOptions, type: "select" },
        categories: {
          arrayFields: {
            description: { label: "Description", type: "textarea" },
            icon: { label: "Icon", options: helpCategoryIconOptions, type: "select" },
            title: { label: "Title", type: "text" },
            url: { label: "URL", type: "text" },
          },
          defaultItemProps: {
            description: "Short description of this help topic.",
            icon: "support",
            title: "Support topic",
            url: "",
          },
          getItemSummary: (item) => item.title || "Help topic",
          label: "Bubbles",
          type: "array",
        },
        pinnedHeading: { contentEditable: true, label: "Pinned articles heading", type: "text" },
        pinnedArticles: {
          arrayFields: {
            icon: { label: "Icon", options: helpCategoryIconOptions, type: "select" },
            title: { label: "Title", type: "text" },
            url: { label: "URL", type: "text" },
          },
          defaultItemProps: {
            icon: "support",
            title: "Pinned article",
            url: "",
          },
          getItemSummary: (item) => item.title || "Pinned article",
          label: "Pinned articles",
          type: "array",
        },
        ...advancedDesignFields,
      },
      label: "Help category bubbles",
      resolveFields: (data, params) => resolveAdvancedFields(data, params.fields),
      render: (props) => {
        const categories = arrayValue<NonNullable<typeof props.categories>[number]>(props.categories);
        const pinnedArticles = arrayValue<NonNullable<typeof props.pinnedArticles>[number]>(props.pinnedArticles);
        const featuredArticles = pinnedArticles.length ? pinnedArticles : [...defaultPinnedHelpArticles];
        const helpArticles = getHelpArticles(props.puck.metadata);
        const helpCategories = getHelpCategories(props.puck.metadata);
        const rawHeading = textValue(props.heading, "Help Centre");
        const defaultHeroIntro = "Need help? Use our new self help centre, if you require further assistance we will automatically connect you with our support team.";
        const rawIntro = textValue(props.intro, defaultHeroIntro);
        const heroHeading = rawHeading === "What can we help with?" ? "Help Centre" : rawHeading;
        const heroIntro =
          rawIntro === "Choose a topic to find setup guides, common fixes and support information." || rawIntro === "Need help? Use our new self help centre below."
            ? defaultHeroIntro
            : rawIntro;

        return (
          <section className={getSectionClassName(props, "puck-help-category-section")} style={getSectionStyle(props)}>
            <div className="puck-help-category-hero">
              {/* eslint-disable-next-line @next/next/no-img-element -- Public support hero asset is styled as a full-bleed background image. */}
              <img alt="Andersen EV charger installation" className="puck-help-category-hero-image" src="/andersen/installation-square-4.png" />
              <div className="puck-help-category-hero-overlay" />
              <div className="puck-help-category-hero-content">
                {heroHeading ? <h1>{heroHeading}</h1> : null}
                {heroIntro ? <p>{heroIntro}</p> : null}
                <HelpCentreSearch
                  articles={helpArticles}
                  categories={helpCategories}
                  internalLinkBasePath={typeof props.puck.metadata.internalLinkBasePath === "string" ? props.puck.metadata.internalLinkBasePath : ""}
                />
              </div>
            </div>
            {featuredArticles.length ? (
              <div className="puck-help-pinned-articles" aria-label={textValue(props.pinnedHeading, "Featured articles")}>
                <p className="puck-help-pinned-heading">Common questions</p>
                <div className="puck-help-pinned-list">
                  {featuredArticles.map((article, index) => {
                    const articleTitle = textValue(article.title, "Pinned article");
                    const articleUrl = textValue(article.url, "#");
                    const resolvedUrl = articleUrl.startsWith("#") ? featuredHelpArticleUrls[articleTitle] ?? articleUrl : articleUrl;

                    return (
                      <a className="puck-help-pinned-card" href={previewHref(resolvedUrl, props.puck.metadata) || "#"} key={`${articleTitle}-${index}`}>
                        <span className="puck-help-pinned-icon">
                          <HelpCategoryIcon icon={article.icon} />
                        </span>
                        <span>{articleTitle}</span>
                        <ArrowRight aria-hidden="true" size={16} strokeWidth={2} />
                      </a>
                    );
                  })}
                </div>
              </div>
            ) : null}
            <h2 className="puck-help-category-grid-heading">Frequently Asked Questions</h2>
            <div className={`puck-help-category-grid puck-help-category-columns-${props.columns ?? "2"}`}>
              {categories.map((category, index) => {
                const categoryTitle = textValue(category.title, "Support topic");
                const displayTitle = helpCategoryTitleMap[categoryTitle] ?? categoryTitle;

                return (
                  <a className="puck-help-category-card" href={helpCategoryHref(category, props.puck.metadata)} key={`${categoryTitle}-${index}`}>
                    <span className="puck-help-category-icon">
                      <HelpCategoryIcon icon={category.icon} />
                    </span>
                    <span className="puck-help-category-name">{displayTitle}</span>
                    {textValue(category.description) ? <span className="puck-help-category-description">{textValue(category.description)}</span> : null}
                  </a>
                );
              })}
            </div>
            <section className="puck-installer-support-section">
              <p>Are you an installer?</p>
              <h2>Registration, affiliate documents and installer resources available on our:</h2>
              <a className="puck-installer-support-button" href="https://andersen-ev.com/pages/andersen-affiliates">
                Trade Portal
              </a>
            </section>
          </section>
        );
      },
    }
;
};
