import type { PageElementFactory } from "./shared";

export const createSpecTableBlock: PageElementFactory<"SpecTableBlock"> = (deps) => {
  const { advancedDesignFields, arrayValue, defaultDesign, getSectionClassName, getSectionStyle, resolveAdvancedFields, textValue } = deps;

  return {
      defaultProps: {
        ...defaultDesign,
        heading: "Specifications",
        rows: [
          {
            label: "Protocol",
            value: "CAN / Ethernet",
          },
        ],
      },
      fields: {
        heading: { contentEditable: true, label: "Heading", type: "text" },
        rows: {
          arrayFields: {
            label: { label: "Label", type: "text" },
            value: { label: "Value", type: "text" },
          },
          defaultItemProps: {
            label: "Specification",
            value: "Value",
          },
          getItemSummary: (item) => item.label || "Row",
          label: "Rows",
          type: "array",
        },
        ...advancedDesignFields,
      },
      label: "Spec table",
      resolveFields: (data, params) => resolveAdvancedFields(data, params.fields),
      render: (props) => {
        const rows = arrayValue<NonNullable<typeof props.rows>[number]>(props.rows);

        return (
          <section className={getSectionClassName(props)} style={getSectionStyle(props)}>
            <div className="puck-section-heading">
              <h2>{textValue(props.heading, "Specifications")}</h2>
            </div>
            <dl className="puck-spec-table">
              {rows.map((row, index) => (
                <div key={`${textValue(row.label, "row")}-${index}`}>
                  <dt>{textValue(row.label, "Label")}</dt>
                  <dd>{textValue(row.value, "Value")}</dd>
                </div>
              ))}
            </dl>
          </section>
        );
      },
    }
;
};
