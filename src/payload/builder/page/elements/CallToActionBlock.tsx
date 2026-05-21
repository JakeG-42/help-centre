import type { PageElementFactory } from "./shared";

export const createCallToActionBlock: PageElementFactory<"CallToActionBlock"> = (deps) => {
  const { BuilderButton, advancedDesignFields, defaultDesign, getSectionClassName, getSectionStyle, resolveAdvancedFields } = deps;

  return {
      defaultProps: {
        ...defaultDesign,
        accentColor: "#fbbf24",
        body: "Add a clear next step for visitors.",
        colorControls: { ...defaultDesign.colorControls, accentColor: "#fbbf24" },
        effect: "glow",
        effectControls: { ...defaultDesign.effectControls, effect: "glow" },
        elementPadding: 2.6,
        eyebrow: "Ready",
        heading: "Start the conversation",
        primaryLabel: "Contact support",
        primaryUrl: "/contact",
        secondaryLabel: "",
        secondaryUrl: "",
        spacingControls: { ...defaultDesign.spacingControls, elementPadding: 2.6 },
        textAlign: "center",
        typographyControls: { ...defaultDesign.typographyControls, textAlign: "center" },
        variant: "band",
      },
      fields: {
        eyebrow: { contentEditable: true, label: "Eyebrow", type: "text" },
        heading: { contentEditable: true, label: "Heading", type: "text" },
        body: { contentEditable: true, label: "Body", type: "textarea" },
        primaryLabel: { label: "Primary label", type: "text" },
        primaryUrl: { label: "Primary URL", type: "text" },
        secondaryLabel: { label: "Secondary label", type: "text" },
        secondaryUrl: { label: "Secondary URL", type: "text" },
        variant: {
          label: "Layout",
          options: [
            { label: "Band", value: "band" },
            { label: "Card", value: "card" },
            { label: "Full bleed", value: "fullBleed" },
          ],
          type: "select",
        },
        ...advancedDesignFields,
      },
      label: "CTA",
      resolveFields: (data, params) => resolveAdvancedFields(data, params.fields),
      render: (props) => (
        <section className={getSectionClassName(props, `puck-cta puck-cta-${props.variant ?? "band"}`)} style={getSectionStyle(props)}>
          {props.eyebrow ? <span className="puck-kicker">{props.eyebrow}</span> : null}
          <h2>{props.heading}</h2>
          {props.body ? <p>{props.body}</p> : null}
          <div className="puck-actions">
            <BuilderButton link={{ label: props.primaryLabel, url: props.primaryUrl }} metadata={props.puck.metadata} />
            <BuilderButton link={{ label: props.secondaryLabel, url: props.secondaryUrl }} metadata={props.puck.metadata} secondary />
          </div>
        </section>
      ),
    }
;
};
