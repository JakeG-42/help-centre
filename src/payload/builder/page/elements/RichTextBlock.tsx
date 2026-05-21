import type { PageElementFactory } from "./shared";

export const createRichTextBlock: PageElementFactory<"RichTextBlock"> = (deps) => {
  const { advancedDesignFields, defaultDesign, getSectionClassName, getSectionStyle, inlineEditableValue, resolveAdvancedFields, textValue } = deps;

  return {
      defaultProps: {
        ...defaultDesign,
        body: "Add body copy here. Keep sections focused and easy to scan.",
        bodySize: 1.08,
        sectionWidth: "narrow",
        spacingControls: { ...defaultDesign.spacingControls, sectionWidth: "narrow" },
        typographyControls: { ...defaultDesign.typographyControls, bodySize: 1.08 },
      },
      fields: {
        body: { contentEditable: true, label: "Body", type: "textarea" },
        ...advancedDesignFields,
      },
      label: "Rich text",
      resolveFields: (data, params) => resolveAdvancedFields(data, params.fields),
      render: (props) => {
        const inlineBody = inlineEditableValue(props.body);
        const body = textValue(props.body, "Add body copy here.");

        return (
          <section className={getSectionClassName(props, "puck-rich-section")} style={getSectionStyle(props)}>
            <div className="puck-rich-text">
              {inlineBody ??
                body.split("\n").map((paragraph, index) => (
                  <p key={`${paragraph}-${index}`}>{paragraph}</p>
                ))}
            </div>
          </section>
        );
      },
    }
;
};
