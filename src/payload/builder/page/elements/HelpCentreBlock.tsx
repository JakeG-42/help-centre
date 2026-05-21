import type { PageElementFactory } from "./shared";

export const createHelpCentreBlock: PageElementFactory<"HelpCentreBlock"> = (deps) => {
  const { AndersenSupportPanel, advancedDesignFields, defaultDesign, getSectionClassName, getSectionStyle, resolveAdvancedFields } = deps;

  return {
      defaultProps: {
        ...defaultDesign,
        backgroundColor: "#ffffff",
        colorControls: { ...defaultDesign.colorControls, backgroundColor: "#ffffff", textColor: "#111613" },
        intro: "Find practical guidance for Andersen EV charger, app and installation questions.",
        sectionPaddingBottom: 3,
        sectionPaddingTop: 3,
        sectionWidth: "wide",
        spacingControls: { ...defaultDesign.spacingControls, sectionPaddingBottom: 3, sectionPaddingTop: 3, sectionWidth: "wide" },
        textColor: "#111613",
        title: "Help Centre",
      },
      fields: {
        title: { contentEditable: true, label: "Title", type: "text" },
        intro: { contentEditable: true, label: "Intro", type: "textarea" },
        ...advancedDesignFields,
      },
      label: "Help Centre support panel",
      resolveFields: (data, params) => resolveAdvancedFields(data, params.fields),
      render: (props) => (
        <section className={getSectionClassName(props, "puck-help-centre-section")} style={getSectionStyle(props)}>
          <AndersenSupportPanel intro={props.intro} title={props.title} />
        </section>
      ),
    }
;
};
