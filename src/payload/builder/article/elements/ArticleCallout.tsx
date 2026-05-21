import type { CSSProperties } from "react";
import * as shared from "./shared";

export const ArticleCallout = {
      defaultProps: {
        accentColor: "",
        backgroundColor: "",
        backgroundPadding: "comfortable",
        backgroundRadius: "medium",
        body: "Use this for important installation notes, warnings or useful tips.",
        bodySize: "normal",
        borderColor: "",
        headingColor: "",
        heading: "Helpful note",
        textAlign: "left",
        textColor: "",
        tone: "info",
      },
      fields: {
        heading: { contentEditable: true, label: "Heading", type: "text" },
        body: { contentEditable: true, label: "Text", type: "textarea" },
        textAlign: { label: "Text alignment", options: shared.alignOptions, type: "select" },
        bodySize: {
          label: "Text size",
          options: [
            { label: "Small", value: "small" },
            { label: "Normal", value: "normal" },
            { label: "Large", value: "large" },
          ],
          type: "select",
        },
        tone: {
          label: "Tone",
          options: [
            { label: "Info", value: "info" },
            { label: "Success", value: "success" },
            { label: "Warning", value: "warning" },
          ],
          type: "select",
        },
        backgroundColor: shared.colourPickerField("Background colour", "#f6faf4"),
        borderColor: shared.colourPickerField("Border colour", "#d7e1d0"),
        accentColor: shared.colourPickerField("Accent colour", "#355b45"),
        headingColor: shared.colourPickerField("Heading colour", "#111613"),
        textColor: shared.colourPickerField("Text colour", "#293129"),
        backgroundPadding: {
          label: "Padding",
          options: shared.backgroundPaddingOptions,
          type: "select",
        },
        backgroundRadius: {
          label: "Corners",
          options: shared.backgroundRadiusOptions,
          type: "select",
        },
      },
      label: "Callout",
      render: (props) => (
        <aside
          className={`article-element article-callout article-callout-${props.tone ?? "info"} article-callout-align-${props.textAlign ?? "left"} article-callout-body-${props.bodySize ?? "normal"} article-callout-padding-${props.backgroundPadding ?? "comfortable"} article-callout-radius-${props.backgroundRadius ?? "medium"}`}
          style={
            {
              "--article-callout-accent": shared.textValue(props.accentColor) || undefined,
              "--article-callout-bg": shared.textValue(props.backgroundColor) || undefined,
              "--article-callout-border": shared.textValue(props.borderColor) || undefined,
              "--article-callout-heading": shared.textValue(props.headingColor) || undefined,
              "--article-callout-text": shared.textValue(props.textColor) || undefined,
            } as CSSProperties
          }
        >
          <h3>{shared.inlineValue(props.heading) ?? shared.textValue(props.heading, "Helpful note")}</h3>
          <div>{shared.renderTextBody(props.body, props.puck.isEditing)}</div>
        </aside>
      ),
    } satisfies shared.ArticleComponentConfig<"ArticleCallout">;
