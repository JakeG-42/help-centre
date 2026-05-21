import type { CSSProperties } from "react";
import { AlertTriangle, CheckCircle2, Circle, Info, Sparkles } from "lucide-react";
import * as shared from "./shared";

function ArticleIconGraphic({ icon }: { icon?: "alert" | "check" | "info" | "spark" }) {
  const Icon =
    icon === "alert"
      ? AlertTriangle
      : icon === "check"
        ? CheckCircle2
        : icon === "spark"
          ? Sparkles
          : icon === "info"
            ? Info
            : Circle;

  return <Icon aria-hidden="true" size={22} strokeWidth={2} />;
}

export const ArticleIcon = {
      defaultProps: {
        align: "left",
        ...shared.elementBackgroundDefaults(),
        icon: "info",
        iconColor: "#355b45",
        label: "Quick note",
        textColor: "#355b45",
      },
      fields: {
        icon: {
          label: "Icon",
          options: [
            { label: "Info", value: "info" },
            { label: "Check", value: "check" },
            { label: "Warning", value: "alert" },
            { label: "Spark", value: "spark" },
          ],
          type: "select",
        },
        label: { contentEditable: true, label: "Label", type: "text" },
        align: { label: "Alignment", options: shared.alignOptions, type: "select" },
        iconColor: shared.colourPickerField("Icon colour", "#355b45"),
        textColor: shared.colourPickerField("Text colour", "#355b45"),
        ...shared.elementBackgroundFields("Icon row background"),
      },
      label: "Icon",
      render: (props) => (
        <div
          className={`article-element article-icon-line ${shared.alignClass(props.align)} ${shared.elementBackgroundClass(props)}`}
          style={
            {
              ...shared.elementBackgroundStyle(props),
              "--article-icon-color": shared.textValue(props.iconColor) || "#355b45",
              "--article-icon-text-color": shared.textValue(props.textColor) || shared.textValue(props.iconColor) || "#355b45",
            } as CSSProperties
          }
        >
          <ArticleIconGraphic icon={props.icon} />
          <span>{shared.inlineValue(props.label) ?? shared.textValue(props.label, "Icon label")}</span>
        </div>
      ),
    } satisfies shared.ArticleComponentConfig<"ArticleIcon">;
