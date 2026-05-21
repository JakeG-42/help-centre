import * as shared from "./shared";

export const ArticleText = {
      defaultProps: {
        ...shared.elementBackgroundDefaults(),
        body: "Add article text here.",
      },
      fields: {
        body: { contentEditable: true, label: "Text", type: "textarea" },
        ...shared.elementBackgroundFields("Text background"),
      },
      label: "Text",
      render: (props) => (
        <div className={`article-element article-text ${shared.elementBackgroundClass(props)}`} style={shared.elementBackgroundStyle(props)}>
          {shared.renderTextBody(props.body, props.puck.isEditing)}
        </div>
      ),
    } satisfies shared.ArticleComponentConfig<"ArticleText">;
