import type { PageElementFactory } from "./shared";

export const createHeroBlock: PageElementFactory<"HeroBlock"> = (deps) => {
  const { BuilderButton, BuilderMedia, advancedDesignFields, defaultDesign, getSectionClassName, getHeroStyle, resolveAdvancedFields } = deps;

  return {
      defaultProps: {
        ...defaultDesign,
        bodySize: 1.16,
        elementGap: 1.6,
        effect: "glow",
        effectControls: { ...defaultDesign.effectControls, effect: "glow" },
        eyebrow: "Andersen EV",
        headingSize: 5.2,
        heading: "Engineer a more connected operation",
        heroControls: {
          contentMaxWidth: 82,
          contentPaddingX: 5.5,
          cornerRadius: 28,
          imagePosition: "center",
          overlayOpacity: 1,
        },
        imageAlt: "",
        imageUrl: "",
        lede: "Build a clear technical story with reusable visual sections.",
        primaryLabel: "Contact",
        primaryUrl: "/contact",
        secondaryLabel: "Browse help",
        secondaryUrl: "/help-centre",
        spacingControls: { ...defaultDesign.spacingControls, elementGap: 1.6 },
        typographyControls: { ...defaultDesign.typographyControls, bodySize: 1.16, headingSize: 5.2 },
      },
      fields: {
        eyebrow: { contentEditable: true, label: "Eyebrow", type: "text" },
        heading: { contentEditable: true, label: "Heading", type: "text" },
        lede: { contentEditable: true, label: "Lead text", type: "textarea" },
        heroControls: {
          label: "Hero layout",
          objectFields: {
            contentMaxWidth: { label: "Copy width (rem)", max: 96, min: 20, step: 1, type: "number" },
            contentPaddingX: { label: "Copy side padding (rem)", max: 10, min: 0, step: 0.25, type: "number" },
            cornerRadius: { label: "Corner radius (px)", max: 80, min: 0, step: 1, type: "number" },
            overlayOpacity: { label: "Overlay strength", max: 1, min: 0, step: 0.05, type: "number" },
            imagePosition: { label: "Image position", placeholder: "center, 50% 40%, left center", type: "text" },
          },
          type: "object",
        },
        imageUrl: { label: "Image URL", type: "text" },
        imageAlt: { label: "Image alt", type: "text" },
        primaryLabel: { label: "Primary label", type: "text" },
        primaryUrl: { label: "Primary URL", type: "text" },
        secondaryLabel: { label: "Secondary label", type: "text" },
        secondaryUrl: { label: "Secondary URL", type: "text" },
        ...advancedDesignFields,
      },
      label: "Hero",
      resolveFields: (data, params) => resolveAdvancedFields(data, params.fields),
      render: (props) => (
        <section className={getSectionClassName(props, "puck-hero")} style={getHeroStyle(props)}>
          <div className="puck-hero-copy">
            {props.eyebrow ? <span className="puck-kicker">{props.eyebrow}</span> : null}
            <h1>{props.heading}</h1>
            {props.lede ? <p>{props.lede}</p> : null}
            <div className="puck-actions">
              <BuilderButton link={{ label: props.primaryLabel, url: props.primaryUrl }} metadata={props.puck.metadata} />
              <BuilderButton link={{ label: props.secondaryLabel, url: props.secondaryUrl }} metadata={props.puck.metadata} secondary />
            </div>
          </div>
          <BuilderMedia alt={props.imageAlt || props.heading} url={props.imageUrl} />
        </section>
      ),
    }
;
};
