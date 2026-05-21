import type { PageElementFactory } from "./shared";

export const createImageTextBlock: PageElementFactory<"ImageTextBlock"> = (deps) => {
  const { BuilderButton, BuilderMedia, advancedDesignFields, defaultDesign, getSectionClassName, getSectionStyle, resolveAdvancedFields } = deps;

  return {
      defaultProps: {
        ...defaultDesign,
        body: "Pair a short piece of content with an image or technical visual.",
        heading: "Image and text",
        imageAlt: "",
        imageSide: "right",
        imageUrl: "",
        linkLabel: "",
        linkUrl: "",
      },
      fields: {
        heading: { contentEditable: true, label: "Heading", type: "text" },
        body: { contentEditable: true, label: "Body", type: "textarea" },
        imageUrl: { label: "Image URL", type: "text" },
        imageAlt: { label: "Image alt", type: "text" },
        imageSide: {
          label: "Image side",
          options: [
            { label: "Left", value: "left" },
            { label: "Right", value: "right" },
          ],
          type: "select",
        },
        linkLabel: { label: "Link label", type: "text" },
        linkUrl: { label: "Link URL", type: "text" },
        ...advancedDesignFields,
      },
      label: "Image text",
      resolveFields: (data, params) => resolveAdvancedFields(data, params.fields),
      render: (props) => (
        <section className={getSectionClassName(props)} style={getSectionStyle(props)}>
          <div className={`puck-split ${props.imageSide === "left" ? "image-left" : ""}`}>
            <BuilderMedia alt={props.imageAlt || props.heading} url={props.imageUrl} />
            <div>
              <h2>{props.heading}</h2>
              {props.body ? <p>{props.body}</p> : null}
              <BuilderButton link={{ label: props.linkLabel, url: props.linkUrl }} metadata={props.puck.metadata} secondary />
            </div>
          </div>
        </section>
      ),
    }
;
};
