import type { CSSProperties } from "react";
import { CheckCircle2 } from "lucide-react";
import * as shared from "./shared";

export const ArticleChecklist = {
      defaultProps: {
        ...shared.elementBackgroundDefaults(),
        heading: "Checklist",
        iconColor: "#355b45",
        items: [
          {
            text: "Add a checklist item.",
          },
        ],
      },
      fields: {
        heading: { contentEditable: true, label: "Heading", type: "text" },
        iconColor: shared.colourPickerField("Icon colour", "#355b45"),
        ...shared.elementBackgroundFields("Checklist background"),
        items: {
          arrayFields: {
            text: { label: "Item", type: "text" },
          },
          defaultItemProps: {
            text: "New checklist item",
          },
          getItemSummary: (item) => item.text || "Checklist item",
          label: "Items",
          type: "array",
        },
      },
      label: "Checklist",
      render: (props) => (
        <section
          className={`article-element article-checklist ${shared.elementBackgroundClass(props)}`}
          style={{ ...shared.elementBackgroundStyle(props), "--article-checklist-icon": shared.textValue(props.iconColor) || "#355b45" } as CSSProperties}
        >
          {props.heading ? <h3>{shared.inlineValue(props.heading) ?? props.heading}</h3> : null}
          <ul>
            {shared.arrayValue<NonNullable<typeof props.items>[number]>(props.items).map((item, index) => (
              <li key={`${item.text ?? "item"}-${index}`}>
                <CheckCircle2 aria-hidden="true" size={18} strokeWidth={2.2} />
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </section>
      ),
    } satisfies shared.ArticleComponentConfig<"ArticleChecklist">;
