import type { CSSProperties } from "react";

import {
  alignClass,
  alignOptions,
  colourPickerField,
  elementBackgroundClass,
  elementBackgroundDefaults,
  elementBackgroundFields,
  elementBackgroundStyle,
  imageAspectOptions,
  imageClass,
  inlineValue,
  mediaImage,
  textValue,
  widthOptions,
  type ArticleComponentConfig,
} from "./shared";

export const ArticleImage = {
  defaultProps: {
    align: "left",
    alt: "",
    aspect: "wide",
    ...elementBackgroundDefaults(),
    caption: "",
    effect: "none",
    fit: "contain",
    imageBorderColor: "",
    imageInset: "none",
    url: "",
    width: "default",
  },
  fields: {
    url: { label: "Image URL", type: "text" },
    alt: { label: "Alt text", type: "text" },
    caption: { contentEditable: true, label: "Caption", type: "textarea" },
    width: { label: "Width", options: widthOptions, type: "select" },
    align: { label: "Position", options: alignOptions, type: "select" },
    aspect: { label: "Shape", options: imageAspectOptions, type: "select" },
    fit: {
      label: "Image fit",
      options: [
        { label: "Show whole image", value: "contain" },
        { label: "Crop to fill", value: "cover" },
      ],
      type: "select",
    },
    effect: {
      label: "Hover effect",
      options: [
        { label: "None", value: "none" },
        { label: "Soft shadow", value: "softShadow" },
        { label: "Zoom on hover", value: "zoom" },
        { label: "Lift on hover", value: "lift" },
      ],
      type: "select",
    },
    imageInset: {
      label: "Image inset",
      options: [
        { label: "None", value: "none" },
        { label: "Compact", value: "compact" },
        { label: "Comfortable", value: "comfortable" },
        { label: "Spacious", value: "spacious" },
      ],
      type: "select",
    },
    imageBorderColor: colourPickerField("Image border", "#dfe5da"),
    ...elementBackgroundFields("Image background"),
  },
  label: "Image",
  render: (props) => (
    <figure
      className={`${imageClass(props.width)} ${alignClass(props.align)} article-image-${props.aspect ?? "wide"} article-image-fit-${props.fit ?? "contain"} article-image-effect-${props.effect ?? "none"} article-image-inset-${props.imageInset ?? "none"} ${elementBackgroundClass(props)}`}
      style={{ ...elementBackgroundStyle(props), "--article-image-border": textValue(props.imageBorderColor) || undefined } as CSSProperties}
    >
      <div className="article-image-frame">{mediaImage({ alt: props.alt || props.caption, className: "article-image-media", url: props.url })}</div>
      {props.caption ? <figcaption>{inlineValue(props.caption) ?? props.caption}</figcaption> : null}
    </figure>
  ),
} satisfies ArticleComponentConfig<"ArticleImage">;
