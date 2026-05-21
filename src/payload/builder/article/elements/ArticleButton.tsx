import {
  alignClass,
  alignOptions,
  elementBackgroundClass,
  elementBackgroundDefaults,
  elementBackgroundFields,
  elementBackgroundStyle,
  inlineValue,
  previewHref,
  textValue,
  type ArticleComponentConfig,
} from "./shared";

export const ArticleButton = {
  defaultProps: {
    align: "left",
    ...elementBackgroundDefaults(),
    label: "Button",
    style: "primary",
    url: "",
  },
  fields: {
    label: { contentEditable: true, label: "Label", type: "text" },
    url: { label: "URL", type: "text" },
    style: {
      label: "Style",
      options: [
        { label: "Primary", value: "primary" },
        { label: "Secondary", value: "secondary" },
        { label: "Text", value: "text" },
      ],
      type: "select",
    },
    align: { label: "Alignment", options: alignOptions, type: "select" },
    ...elementBackgroundFields("Button area background"),
  },
  label: "Button",
  render: (props) => (
    <div className={`article-element article-button-wrap ${alignClass(props.align)} ${elementBackgroundClass(props)}`} style={elementBackgroundStyle(props)}>
      <a className={`article-button article-button-${props.style ?? "primary"}`} href={previewHref(props.url, props.puck.metadata) || "#"}>
        {inlineValue(props.label) ?? textValue(props.label, "Button")}
      </a>
    </div>
  ),
} satisfies ArticleComponentConfig<"ArticleButton">;
