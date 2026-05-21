import type { CSSProperties } from "react";
import * as shared from "./shared";

export const ArticleHeading = {
      defaultProps: {
        align: "left",
        ...shared.elementBackgroundDefaults(),
        bottomSpacing: "none",
        color: "",
        level: "h2",
        padding: "none",
        text: "New heading",
        width: "full",
      },
      fields: {
        text: { contentEditable: true, label: "Heading text", type: "text" },
        level: {
          label: "Size",
          options: [
            { label: "Large", value: "h2" },
            { label: "Medium", value: "h3" },
            { label: "Small", value: "h4" },
          ],
          type: "select",
        },
        align: { label: "Alignment", options: shared.alignOptions, type: "select" },
        width: { label: "Display width", options: shared.widthOptions, type: "select" },
        padding: { label: "Padding", options: shared.spacingOptions, type: "select" },
        bottomSpacing: {
          label: "Spacing below",
          options: [{ label: "Flush", value: "flush" }, ...shared.spacingOptions],
          type: "select",
        },
        color: shared.colourPickerField("Text colour", "#111613"),
        ...shared.elementBackgroundFields(),
      },
      label: "Heading",
      render: (props) => {
        const text = shared.inlineValue(props.text) ?? shared.textValue(props.text, "Heading");
        const Tag = props.level ?? "h2";

        return (
          <div
            className={[
              "article-element",
              "article-heading",
              shared.alignClass(props.align),
              `article-heading-width-${props.width ?? "full"}`,
              `article-heading-padding-${props.padding ?? "none"}`,
              `article-heading-spacing-${props.bottomSpacing ?? "none"}`,
              shared.elementBackgroundClass(props),
            ].join(" ")}
            style={{ ...shared.elementBackgroundStyle(props), "--article-heading-color": shared.textValue(props.color) || undefined } as CSSProperties}
          >
            <Tag>{text}</Tag>
          </div>
        );
      },
    } satisfies shared.ArticleComponentConfig<"ArticleHeading">;
