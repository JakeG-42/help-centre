import * as shared from "./shared";

export const ArticleGallery = {
      defaultProps: {
        aspect: "landscape",
        ...shared.elementBackgroundDefaults(),
        columns: "3",
        effect: "softShadow",
        fit: "cover",
        images: [
          {
            alt: "",
            caption: "",
            href: "",
            target: "same",
            url: "",
          },
        ],
        width: "default",
      },
      fields: {
        width: { label: "Width", options: shared.widthOptions, type: "select" },
        columns: {
          label: "Columns",
          options: [
            { label: "2 columns", value: "2" },
            { label: "3 columns", value: "3" },
          ],
          type: "select",
        },
        aspect: { label: "Image shape", options: shared.imageAspectOptions, type: "select" },
        fit: {
          label: "Image fit",
          options: [
            { label: "Show whole image", value: "contain" },
            { label: "Crop to fill", value: "cover" },
          ],
          type: "select",
        },
        effect: {
          label: "Effect",
          options: [
            { label: "None", value: "none" },
            { label: "Soft shadow", value: "softShadow" },
            { label: "Zoom on hover", value: "zoom" },
            { label: "Lift on hover", value: "lift" },
          ],
          type: "select",
        },
        images: {
          arrayFields: {
            url: { label: "Image URL", type: "text" },
            alt: { label: "Alt text", type: "text" },
            caption: { label: "Caption", type: "textarea" },
            href: { label: "Link URL", type: "text" },
            target: {
              label: "Open link",
              options: [
                { label: "Same tab", value: "same" },
                { label: "New tab", value: "new" },
              ],
              type: "select",
            },
          },
          defaultItemProps: {
            alt: "",
            caption: "",
            href: "",
            target: "same",
            url: "",
          },
          getItemSummary: (item) => item.caption || item.alt || "Gallery image",
          label: "Images",
          type: "array",
        },
        ...shared.elementBackgroundFields("Gallery background"),
      },
      label: "Basic gallery",
      render: (props) => {
        const images = shared.arrayValue<NonNullable<typeof props.images>[number]>(props.images);

        return (
          <div
            className={[
              "article-element",
              "article-gallery",
              `article-width-${props.width ?? "default"}`,
              `article-gallery-${props.columns ?? "3"}`,
              `article-gallery-aspect-${props.aspect ?? "landscape"}`,
              `article-gallery-fit-${props.fit ?? "cover"}`,
              `article-gallery-effect-${props.effect ?? "softShadow"}`,
              shared.elementBackgroundClass(props),
            ].join(" ")}
            style={shared.elementBackgroundStyle(props)}
          >
            {images.map((image, index) => {
              const href = shared.previewHref(image.href, props.puck.metadata);
              const media = shared.mediaImage({ alt: image.alt || image.caption, url: image.url });

              return (
                <figure key={`${image.url ?? "image"}-${index}`}>
                  {href ? (
                    <a
                      className="article-gallery-link"
                      href={href}
                      rel={image.target === "new" ? "noreferrer" : undefined}
                      target={image.target === "new" ? "_blank" : undefined}
                    >
                      {media}
                    </a>
                  ) : (
                    media
                  )}
                  {image.caption ? <figcaption>{image.caption}</figcaption> : null}
                </figure>
              );
            })}
          </div>
        );
      },
    } satisfies shared.ArticleComponentConfig<"ArticleGallery">;
