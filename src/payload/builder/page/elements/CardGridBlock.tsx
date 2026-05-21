import type { PageElementFactory } from "./shared";

export const createCardGridBlock: PageElementFactory<"CardGridBlock"> = (deps) => {
  const { advancedDesignFields, arrayValue, columnOptions, defaultDesign, getSectionClassName, getSectionStyle, previewHref, resolveAdvancedFields, textValue } = deps;

  return {
      defaultProps: {
        ...defaultDesign,
        cards: [
          {
            body: "Describe the value this block provides.",
            title: "Reusable card",
            url: "",
          },
        ],
        columns: "3",
        heading: "Content grid",
        intro: "Use cards to group related services, benefits, or process steps.",
      },
      fields: {
        heading: { contentEditable: true, label: "Heading", type: "text" },
        intro: { contentEditable: true, label: "Intro", type: "textarea" },
        columns: { label: "Columns", options: columnOptions, type: "select" },
        cards: {
          arrayFields: {
            body: { label: "Body", type: "textarea" },
            title: { label: "Title", type: "text" },
            url: { label: "URL", type: "text" },
          },
          defaultItemProps: {
            body: "Card body",
            title: "New card",
            url: "",
          },
          getItemSummary: (item) => item.title || "Card",
          label: "Cards",
          type: "array",
        },
        ...advancedDesignFields,
      },
      label: "Card grid",
      resolveFields: (data, params) => resolveAdvancedFields(data, params.fields),
      render: (props) => {
        const cards = arrayValue<NonNullable<typeof props.cards>[number]>(props.cards);

        return (
          <section className={getSectionClassName(props)} style={getSectionStyle(props)}>
            <div className="puck-section-heading">
              <h2>{textValue(props.heading, "Content grid")}</h2>
              {textValue(props.intro) ? <p>{textValue(props.intro)}</p> : null}
            </div>
            <div className={`puck-card-grid puck-columns-${props.columns ?? "3"}`}>
              {cards.map((card, index) => (
                <article className="puck-card" key={`${textValue(card.title, "card")}-${index}`}>
                  <h3>{textValue(card.title, "Card")}</h3>
                  {textValue(card.body) ? <p>{textValue(card.body)}</p> : null}
                  {textValue(card.url) ? <a href={previewHref(card.url, props.puck.metadata)}>View</a> : null}
                </article>
              ))}
            </div>
          </section>
        );
      },
    }
;
};
