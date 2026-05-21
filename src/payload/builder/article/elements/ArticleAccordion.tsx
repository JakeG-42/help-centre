import { ChevronDown } from "lucide-react";

import {
  arrayValue,
  elementBackgroundClass,
  elementBackgroundDefaults,
  elementBackgroundFields,
  elementBackgroundStyle,
  imageAspectOptions,
  mediaImage,
  renderTextBody,
  textValue,
  type ArticleComponentConfig,
} from "./shared";

export const ArticleAccordion = {
  defaultProps: {
    ...elementBackgroundDefaults(),
    items: [
      {
        body: "Add the answer or extra detail here.",
        defaultOpen: true,
        heading: "Accordion item",
        imageAlt: "",
        imageAspect: "landscape",
        imageCaption: "",
        imageEffect: "none",
        imageFit: "cover",
        imagePosition: "top",
        imageUrl: "",
      },
    ],
  },
  fields: {
    items: {
      arrayFields: {
        heading: { label: "Heading", type: "text" },
        body: { label: "Body", type: "textarea" },
        defaultOpen: { label: "Open by default", type: "radio", options: [{ label: "Yes", value: true }, { label: "No", value: false }] },
        imageUrl: { label: "Image URL", type: "text" },
        imageAlt: { label: "Image alt", type: "text" },
        imageCaption: { label: "Image caption", type: "textarea" },
        imagePosition: {
          label: "Image position",
          options: [
            { label: "Above text", value: "top" },
            { label: "Below text", value: "bottom" },
            { label: "Left of text", value: "left" },
            { label: "Right of text", value: "right" },
          ],
          type: "select",
        },
        imageAspect: { label: "Image shape", options: imageAspectOptions, type: "select" },
        imageFit: {
          label: "Image fit",
          options: [
            { label: "Show whole image", value: "contain" },
            { label: "Crop to fill", value: "cover" },
          ],
          type: "select",
        },
        imageEffect: {
          label: "Image hover",
          options: [
            { label: "None", value: "none" },
            { label: "Soft shadow", value: "softShadow" },
            { label: "Zoom on hover", value: "zoom" },
            { label: "Lift on hover", value: "lift" },
          ],
          type: "select",
        },
      },
      defaultItemProps: {
        body: "Accordion body",
        defaultOpen: false,
        heading: "New item",
        imageAlt: "",
        imageAspect: "landscape",
        imageCaption: "",
        imageEffect: "none",
        imageFit: "cover",
        imagePosition: "top",
        imageUrl: "",
      },
      getItemSummary: (item) => item.heading || "Accordion item",
      label: "Items",
      type: "array",
    },
    ...elementBackgroundFields("Accordion background"),
  },
  label: "Accordion",
  render: (props) => (
    <div className={`article-element article-accordion ${elementBackgroundClass(props)}`} style={elementBackgroundStyle(props)}>
      {arrayValue<NonNullable<typeof props.items>[number]>(props.items).map((item, index) => {
        const imagePosition = item.imagePosition ?? "top";
        const image = textValue(item.imageUrl) ? (
          <figure
            className={[
              "article-accordion-media",
              `article-accordion-media-aspect-${item.imageAspect ?? "landscape"}`,
              `article-accordion-media-fit-${item.imageFit ?? "cover"}`,
              `article-accordion-media-effect-${item.imageEffect ?? "none"}`,
            ].join(" ")}
          >
            <div className="article-accordion-media-frame">
              {mediaImage({ alt: item.imageAlt || item.imageCaption || item.heading, className: "article-accordion-media-image", url: item.imageUrl })}
            </div>
            {item.imageCaption ? <figcaption>{item.imageCaption}</figcaption> : null}
          </figure>
        ) : null;
        const body = <div className="article-accordion-body">{renderTextBody(item.body)}</div>;

        return (
          <details open={item.defaultOpen || undefined} key={`${item.heading ?? "accordion"}-${index}`}>
            <summary>
              <span>{textValue(item.heading, "Accordion item")}</span>
              <ChevronDown aria-hidden="true" size={18} strokeWidth={2.4} />
            </summary>
            <div className={`article-accordion-content article-accordion-content-${imagePosition}`}>
              {imagePosition === "bottom" ? body : image}
              {imagePosition === "bottom" ? image : body}
            </div>
          </details>
        );
      })}
    </div>
  ),
} satisfies ArticleComponentConfig<"ArticleAccordion">;
