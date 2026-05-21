import type { PageElementFactory } from "./shared";

export const createHelpFaqSectionBlock: PageElementFactory<"HelpFaqSectionBlock"> = (deps) => {
  const { HelpCategoryIcon, advancedDesignFields, arrayValue, defaultDesign, defaultHelpFaqSection, getAnchorId, getHelpArticlePath, getSectionClassName, getSectionStyle, helpArticleStatusOptions, helpCategoryIconOptions, previewHref, resolveAdvancedFields, shouldHideHelpArticleSections, textValue } = deps;

  return {
      defaultProps: {
        ...defaultDesign,
        ...defaultHelpFaqSection,
        backgroundColor: "#ffffff",
        bodySize: 1,
        colorControls: { ...defaultDesign.colorControls, backgroundColor: "#ffffff", textColor: "#032536", surfaceColor: "#f8faf9" },
        elementBorderRadius: 18,
        elementGap: 0.85,
        elementPadding: 1.2,
        fontFamily: "sans",
        headingSize: 2.2,
        hoverEffect: "lift",
        sectionPaddingBottom: 1.75,
        sectionPaddingTop: 1.75,
        sectionWidth: "wide",
        spacingControls: { ...defaultDesign.spacingControls, elementGap: 0.85, elementPadding: 1.2, sectionPaddingBottom: 1.75, sectionPaddingTop: 1.75, sectionWidth: "wide" },
        surfaceColor: "#f8faf9",
        textColor: "#032536",
        typographyControls: { ...defaultDesign.typographyControls, bodySize: 1, fontFamily: "sans", headingSize: 2.2 },
      },
      fields: {
        eyebrow: { contentEditable: true, label: "Eyebrow", type: "text" },
        heading: { contentEditable: true, label: "Heading", type: "text" },
        intro: { contentEditable: true, label: "Intro", type: "textarea" },
        anchor: { label: "Anchor ID", placeholder: "installation", type: "text" },
        icon: { label: "Icon", options: helpCategoryIconOptions, type: "select" },
        articles: {
          arrayFields: {
            title: { label: "Question", type: "text" },
            summary: { label: "Short summary", type: "textarea" },
            body: { label: "Answer", type: "textarea" },
            status: { label: "Status", options: helpArticleStatusOptions, type: "select" },
            sourceUrl: { label: "Source URL", type: "text" },
          },
          defaultItemProps: {
            body: "Add the answer here.",
            sourceUrl: "",
            status: "draft",
            summary: "",
            title: "New help article",
          },
          getItemSummary: (item) => item.title || "Help article",
          label: "Articles",
          type: "array",
        },
        ...advancedDesignFields,
      },
      label: "Help article list",
      resolveFields: (data, params) => resolveAdvancedFields(data, params.fields),
      render: (props) => {
        if (shouldHideHelpArticleSections(props.puck.metadata)) {
          return <></>;
        }

        const articles = arrayValue<NonNullable<typeof props.articles>[number]>(props.articles);
        const sectionId = getAnchorId(props.anchor);

        return (
          <section className={getSectionClassName(props, "puck-help-faq-section")} id={sectionId} style={getSectionStyle(props)}>
            <div className="puck-help-faq-header">
              <span className="puck-help-faq-icon">
                <HelpCategoryIcon icon={props.icon} />
              </span>
              <div>
                {textValue(props.eyebrow) ? <span className="puck-help-faq-eyebrow">{textValue(props.eyebrow)}</span> : null}
                <h2>{textValue(props.heading, "Help articles")}</h2>
                {textValue(props.intro) ? <p>{textValue(props.intro)}</p> : null}
              </div>
            </div>
            <div className="puck-help-faq-list">
              {articles.map((article, index) => {
                const href = previewHref(getHelpArticlePath(sectionId, article.title), props.puck.metadata) || "#";

                return (
                  <a className="puck-help-article-card" href={href} key={`${textValue(article.title, "article")}-${index}`}>
                    <span>
                      <strong>{textValue(article.title, "Help article")}</strong>
                      {textValue(article.summary) ? <em>{textValue(article.summary)}</em> : null}
                    </span>
                    <small>Read article</small>
                  </a>
                );
              })}
            </div>
          </section>
        );
      },
    }
;
};
