import type { CSSProperties } from "react";
import * as shared from "./shared";

export const ArticleColumns = {
      defaultProps: {
        ...shared.elementBackgroundDefaults(),
        columnBackgroundColor: "",
        columnBorderColor: "",
        columnRadius: "medium",
        contentGap: "comfortable",
        contentPadding: "comfortable",
        columns: "2",
        gap: "comfortable",
        left: [],
        middle: [],
        right: [],
      },
      fields: {
        columns: {
          label: "Columns",
          options: [
            { label: "2 columns", value: "2" },
            { label: "3 columns", value: "3" },
          ],
          type: "select",
        },
        gap: {
          label: "Gap",
          options: [
            { label: "Comfortable", value: "comfortable" },
            { label: "Compact", value: "compact" },
          ],
          type: "select",
        },
        contentPadding: {
          label: "Column padding",
          options: [
            { label: "Comfortable", value: "comfortable" },
            { label: "Compact", value: "compact" },
            { label: "None", value: "none" },
          ],
          type: "select",
        },
        contentGap: {
          label: "Column content spacing",
          options: [
            { label: "Comfortable", value: "comfortable" },
            { label: "Compact", value: "compact" },
            { label: "Tight", value: "tight" },
          ],
          type: "select",
        },
        columnBackgroundColor: shared.colourPickerField("Column background", "#fbfcfa"),
        columnBorderColor: shared.colourPickerField("Column border", "#d4ddcf"),
        columnRadius: { label: "Column corners", options: shared.backgroundRadiusOptions, type: "select" },
        ...shared.elementBackgroundFields("Inner section background"),
        left: { allow: shared.nestedArticleComponents, label: "Left column", type: "slot" },
        middle: { allow: shared.nestedArticleComponents, label: "Middle column", type: "slot" },
        right: { allow: shared.nestedArticleComponents, label: "Right column", type: "slot" },
      },
      label: "Inner section",
      render: (props) => (
        <section
          className={[
            "article-element",
            "article-columns",
            `article-columns-${props.columns ?? "2"}`,
            `article-columns-gap-${props.gap ?? "comfortable"}`,
            `article-columns-content-padding-${props.contentPadding ?? "comfortable"}`,
            `article-columns-content-gap-${props.contentGap ?? "comfortable"}`,
            `article-columns-column-radius-${props.columnRadius ?? "medium"}`,
            shared.elementBackgroundClass(props),
          ].join(" ")}
          style={
            {
              ...shared.elementBackgroundStyle(props),
              "--article-column-bg": shared.textValue(props.columnBackgroundColor) || undefined,
              "--article-column-border": shared.textValue(props.columnBorderColor) || undefined,
            } as CSSProperties
          }
        >
          <div className="article-column-slot">
            {props.left?.({ className: "article-column-slot-content", minEmptyHeight: props.puck.isEditing ? 120 : 0 })}
          </div>
          {props.columns === "3" ? (
            <div className="article-column-slot">
              {props.middle?.({ className: "article-column-slot-content", minEmptyHeight: props.puck.isEditing ? 120 : 0 })}
            </div>
          ) : null}
          <div className="article-column-slot">
            {props.right?.({ className: "article-column-slot-content", minEmptyHeight: props.puck.isEditing ? 120 : 0 })}
          </div>
        </section>
      ),
    } satisfies shared.ArticleComponentConfig<"ArticleColumns">;
