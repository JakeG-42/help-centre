import type { CSSProperties } from "react";
import * as shared from "./shared";

export const ArticleSteps = {
      defaultProps: {
        ...shared.elementBackgroundDefaults(),
        heading: "Steps",
        iconColor: "#355b45",
        iconTextColor: "#ffffff",
        steps: [
          {
            body: "Describe the first step.",
            heading: "First step",
          },
        ],
      },
      fields: {
        heading: { contentEditable: true, label: "Heading", type: "text" },
        iconColor: shared.colourPickerField("Number colour", "#355b45"),
        iconTextColor: shared.colourPickerField("Number text colour", "#ffffff"),
        ...shared.elementBackgroundFields("Steps background"),
        steps: {
          arrayFields: {
            heading: { label: "Heading", type: "text" },
            body: { label: "Body", type: "textarea" },
          },
          defaultItemProps: {
            body: "Step detail",
            heading: "New step",
          },
          getItemSummary: (item) => item.heading || "Step",
          label: "Steps",
          type: "array",
        },
      },
      label: "Steps",
      render: (props) => (
        <section
          className={`article-element article-steps ${shared.elementBackgroundClass(props)}`}
          style={
            {
              ...shared.elementBackgroundStyle(props),
              "--article-step-icon": shared.textValue(props.iconColor) || "#355b45",
              "--article-step-icon-text": shared.textValue(props.iconTextColor) || "#ffffff",
            } as CSSProperties
          }
        >
          {props.heading ? <h3>{shared.inlineValue(props.heading) ?? props.heading}</h3> : null}
          <ol>
            {shared.arrayValue<NonNullable<typeof props.steps>[number]>(props.steps).map((step, index) => (
              <li key={`${step.heading ?? "step"}-${index}`}>
                <span>{index + 1}</span>
                <div>
                  <h4>{shared.textValue(step.heading, "Step")}</h4>
                  {shared.renderTextBody(step.body)}
                </div>
              </li>
            ))}
          </ol>
        </section>
      ),
    } satisfies shared.ArticleComponentConfig<"ArticleSteps">;
