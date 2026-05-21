import * as shared from "./shared";

export const ArticleImageBox = {
      defaultProps: {
        ...shared.elementBackgroundDefaults(),
        body: "Add supporting text for this image.",
        heading: "Image box",
        imageAspect: "landscape",
        imageAlt: "",
        imageEffect: "none",
        imageFit: "cover",
        imageHref: "",
        imageSide: "left",
        imageTarget: "same",
        imageUrl: "",
      },
      fields: {
        imageUrl: { label: "Image URL", type: "text" },
        imageAlt: { label: "Image alt", type: "text" },
        imageHref: { label: "Image link URL", type: "text" },
        imageTarget: {
          label: "Open link",
          options: [
            { label: "Same tab", value: "same" },
            { label: "New tab", value: "new" },
          ],
          type: "select",
        },
        heading: { contentEditable: true, label: "Heading", type: "text" },
        body: { contentEditable: true, label: "Text", type: "textarea" },
        imageSide: {
          label: "Image position",
          options: [
            { label: "Left", value: "left" },
            { label: "Right", value: "right" },
            { label: "Top", value: "top" },
          ],
          type: "select",
        },
        imageAspect: { label: "Image shape", options: shared.imageAspectOptions, type: "select" },
        imageFit: {
          label: "Image fit",
          options: [
            { label: "Show whole image", value: "contain" },
            { label: "Crop to fill", value: "cover" },
          ],
          type: "select",
        },
        imageEffect: {
          label: "Image effect",
          options: [
            { label: "None", value: "none" },
            { label: "Soft shadow", value: "softShadow" },
            { label: "Zoom on hover", value: "zoom" },
            { label: "Lift on hover", value: "lift" },
          ],
          type: "select",
        },
        ...shared.elementBackgroundFields("Image box background"),
      },
      label: "Image box",
      render: (props) => {
        const href = shared.previewHref(props.imageHref, props.puck.metadata);
        const imageMedia = <div className="article-image-box-media">{shared.mediaImage({ alt: props.imageAlt || props.heading, url: props.imageUrl })}</div>;

        return (
          <article
            className={[
              "article-element",
              "article-image-box",
              `article-image-box-${props.imageSide ?? "left"}`,
              `article-image-box-aspect-${props.imageAspect ?? "landscape"}`,
              `article-image-box-fit-${props.imageFit ?? "cover"}`,
              `article-image-box-effect-${props.imageEffect ?? "none"}`,
              shared.elementBackgroundClass(props),
            ].join(" ")}
            style={shared.elementBackgroundStyle(props)}
          >
            {href ? (
              <a
                className="article-image-box-link"
                href={href}
                rel={props.imageTarget === "new" ? "noreferrer" : undefined}
                target={props.imageTarget === "new" ? "_blank" : undefined}
              >
                {imageMedia}
              </a>
            ) : (
              imageMedia
            )}
            <div className="article-image-box-copy">
              <h3>{shared.inlineValue(props.heading) ?? shared.textValue(props.heading, "Image box")}</h3>
              <div>{shared.renderTextBody(props.body, props.puck.isEditing)}</div>
            </div>
          </article>
        );
      },
    } satisfies shared.ArticleComponentConfig<"ArticleImageBox">;
