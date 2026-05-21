import type { PageElementFactory } from "./shared";

export const createSectionBlock: PageElementFactory<"SectionBlock"> = (deps) => {
  const { BuilderButton, advancedDesignFields, defaultDesign, getSectionClassName, getSectionStyle, resolveAdvancedFields, textValue, toggleField, withFullWidth } = deps;

  return {
      defaultProps: {
        ...defaultDesign,
        backgroundColor: "rgba(23, 32, 51, 0.78)",
        body: "Use this section to introduce a service, product family, process step or key message.",
        borderControls: {
          ...defaultDesign.borderControls,
          sectionBorderColor: "rgba(139, 211, 255, 0.18)",
          sectionBorderRadius: 8,
          sectionBorderStyle: "solid",
          sectionBorderWidth: 1,
        },
        colorControls: { ...defaultDesign.colorControls, backgroundColor: "rgba(23, 32, 51, 0.78)" },
        eyebrow: "New section",
        fullWidth: false,
        heading: "Build a new section",
        primaryLabel: "Primary action",
        primaryUrl: "/contact",
        secondaryLabel: "",
        secondaryUrl: "",
        sectionBorderColor: "rgba(139, 211, 255, 0.18)",
        sectionBorderRadius: 8,
        sectionBorderStyle: "solid",
        sectionBorderWidth: 1,
        variant: "panel",
      },
      fields: {
        eyebrow: { contentEditable: true, label: "Eyebrow", type: "text" },
        heading: { contentEditable: true, label: "Heading", type: "text" },
        body: { contentEditable: true, label: "Leading text", type: "textarea" },
        primaryLabel: { label: "Primary button label", type: "text" },
        primaryUrl: { label: "Primary button URL", type: "text" },
        secondaryLabel: { label: "Secondary button label", type: "text" },
        secondaryUrl: { label: "Secondary button URL", type: "text" },
        fullWidth: toggleField("Full width section"),
        variant: {
          label: "Section style",
          options: [
            { label: "Plain", value: "plain" },
            { label: "Panel", value: "panel" },
            { label: "Band", value: "band" },
          ],
          type: "select",
        },
        ...advancedDesignFields,
      },
      label: "Section",
      resolveFields: (data, params) => resolveAdvancedFields(data, params.fields),
      render: (props) => {
        const sectionProps = withFullWidth(props);
        const sectionClassName = getSectionClassName(
          sectionProps,
          `puck-builder-section puck-builder-section-${props.variant ?? "panel"}`,
        );

        return (
          <section className={sectionClassName} style={getSectionStyle(sectionProps)}>
            {textValue(props.eyebrow) ? <span className="puck-kicker">{textValue(props.eyebrow)}</span> : null}
            <h2>{textValue(props.heading, "Build a new section")}</h2>
            {textValue(props.body) ? <p>{textValue(props.body)}</p> : null}
            <div className="puck-actions">
              <BuilderButton link={{ label: props.primaryLabel, url: props.primaryUrl }} metadata={props.puck.metadata} />
              <BuilderButton link={{ label: props.secondaryLabel, url: props.secondaryUrl }} metadata={props.puck.metadata} secondary />
            </div>
          </section>
        );
      },
    }
;
};
