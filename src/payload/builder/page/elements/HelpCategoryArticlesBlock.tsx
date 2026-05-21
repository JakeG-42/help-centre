import type { PageElementFactory } from "./shared";

export const createHelpCategoryArticlesBlock: PageElementFactory<"HelpCategoryArticlesBlock"> = (deps) => {
  const { ArrowRight, HelpCategoryIcon, Link, advancedDesignFields, defaultDesign, getCurrentHelpCategory, getHelpArticles, getHelpCategories, getSectionClassName, getSectionStyle, helpCategoryTitleMap, resolveAdvancedFields, sampleHelpArticles, sampleHelpCategories, sampleHelpCategory, textValue, toggleField } = deps;

  return {
      defaultProps: {
        ...defaultDesign,
        backLabel: "Back to Help Centre",
        backgroundColor: "#ffffff",
        bodySize: 1.05,
        colorControls: { ...defaultDesign.colorControls, backgroundColor: "#ffffff", textColor: "#032536", surfaceColor: "#f5f8fa" },
        elementBorderRadius: 28,
        elementGap: 1.25,
        elementPadding: 1.65,
        emptyMessage: "Articles are being prepared for this category.",
        fontFamily: "sans",
        heading: "",
        headingSize: 4.8,
        hoverEffect: "lift",
        intro: "",
        sectionPaddingBottom: 6,
        sectionPaddingTop: 4.5,
        sectionWidth: "wide",
        showBackLink: true,
        spacingControls: { ...defaultDesign.spacingControls, elementGap: 1.25, elementPadding: 1.65, sectionPaddingBottom: 6, sectionPaddingTop: 4.5, sectionWidth: "wide" },
        surfaceColor: "#f5f8fa",
        textColor: "#032536",
        typographyControls: { ...defaultDesign.typographyControls, bodySize: 1.05, fontFamily: "sans", headingSize: 4.8 },
      },
      fields: {
        backLabel: { contentEditable: true, label: "Back link label", type: "text" },
        heading: { contentEditable: true, label: "Heading override", type: "text" },
        intro: { contentEditable: true, label: "Intro override", type: "textarea" },
        emptyMessage: { contentEditable: true, label: "Empty message", type: "textarea" },
        showBackLink: toggleField("Show back link"),
        ...advancedDesignFields,
      },
      label: "Category article cards",
      resolveFields: (data, params) => resolveAdvancedFields(data, params.fields),
      render: (props) => {
        const metadata = props.puck.metadata as Record<string, unknown>;
        const category = getCurrentHelpCategory(metadata) ?? sampleHelpCategory();
        const articles = getHelpArticles(metadata);
        const cards = articles.length ? articles : sampleHelpArticles();
        const metadataCategories = getHelpCategories(metadata);
        const categories = metadataCategories.length ? metadataCategories : sampleHelpCategories();
        const otherCategories = categories.filter((item) => item.slug !== category.slug);
        const heading = textValue(props.heading) || category.title;
        const intro = textValue(props.intro) || category.description || "";

        return (
          <section className={getSectionClassName(props, "puck-help-category-template")} style={getSectionStyle(props)}>
            <div className="help-category-listing-layout">
              <aside className="help-category-sidebar" aria-label="Other Help Centre categories">
                {props.showBackLink ? (
                  <Link className="help-category-sidebar-back" href="/help-centre">
                    {textValue(props.backLabel, "Back to Help Centre")}
                  </Link>
                ) : null}
                <div className="help-category-sidebar-panel">
                  <span>Categories</span>
                  <nav className="help-category-sidebar-list">
                    {otherCategories.map((item) => (
                      <Link className="help-category-sidebar-link" href={item.path} key={item.path}>
                        <span className="help-category-sidebar-icon">
                          <HelpCategoryIcon icon={item.icon} />
                        </span>
                        <span>{helpCategoryTitleMap[item.title] ?? item.title}</span>
                      </Link>
                    ))}
                  </nav>
                </div>
              </aside>
              <div className="help-category-listing-main">
                <p className="help-article-kicker">Help Centre</p>
                <h1>{heading}</h1>
                {intro ? <p className="help-category-summary">{intro}</p> : null}
                <div className="help-category-article-table" aria-label={`${heading} articles`}>
                  {cards.length ? (
                    cards.map((article) => (
                      <Link className="help-category-article-row" href={article.path} key={article.path}>
                        <span className="help-category-article-copy">
                          <strong>{article.title}</strong>
                          {article.summary ? <em>{article.summary}</em> : null}
                        </span>
                        <span className="help-category-article-action">
                          <span>Read</span>
                          <ArrowRight aria-hidden="true" size={16} strokeWidth={2} />
                        </span>
                      </Link>
                    ))
                  ) : (
                    <p className="help-template-empty">{textValue(props.emptyMessage, "Articles are being prepared for this category.")}</p>
                  )}
                </div>
              </div>
            </div>
          </section>
        );
      },
    }
;
};
