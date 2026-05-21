import type { CSSProperties } from "react";
import * as shared from "./shared";

export const ArticleDivider = {
      defaultProps: {
        ...shared.elementBackgroundDefaults(),
        color: "",
        spacing: "medium",
        style: "subtle",
      },
      fields: {
        color: shared.colourPickerField("Divider colour", "#dfe5da"),
        spacing: {
          label: "Spacing",
          options: [
            { label: "Small", value: "small" },
            { label: "Medium", value: "medium" },
            { label: "Large", value: "large" },
          ],
          type: "select",
        },
        style: {
          label: "Style",
          options: [
            { label: "Subtle", value: "subtle" },
            { label: "Solid", value: "solid" },
          ],
          type: "select",
        },
        ...shared.elementBackgroundFields("Divider background"),
      },
      label: "Divider",
      render: (props) => (
        <div className={`article-element article-divider-wrap ${shared.elementBackgroundClass(props)}`} style={shared.elementBackgroundStyle(props)}>
          <hr
            className={`article-divider article-divider-${props.spacing ?? "medium"} article-divider-${props.style ?? "subtle"}`}
            style={{ "--article-divider-color": shared.textValue(props.color) || undefined } as CSSProperties}
          />
        </div>
      ),
    } satisfies shared.ArticleComponentConfig<"ArticleDivider">;
