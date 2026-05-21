import type { PageElementFactory } from "./shared";

export const createMenuBlock: PageElementFactory<"MenuBlock"> = (deps) => {
  const { advancedDesignFields, defaultDesign, getMenu, getMenuOptions, getSectionClassName, getSectionStyle, menuOrientationOptions, previewHref, resolveAdvancedFields, textValue, toggleField } = deps;

  return {
      defaultProps: {
        ...defaultDesign,
        heading: "Menu",
        menuHandle: "primary",
        orientation: "horizontal",
        showHeading: false,
      },
      fields: {
        heading: { contentEditable: true, label: "Heading", type: "text" },
        menuHandle: { label: "Menu", options: [{ label: "Primary navigation", value: "primary" }], type: "select" },
        orientation: { label: "Orientation", options: menuOrientationOptions, type: "select" },
        showHeading: toggleField("Show heading"),
        ...advancedDesignFields,
      },
      label: "Menu",
      resolveFields: (data, params) =>
        resolveAdvancedFields(data, {
          ...params.fields,
          menuHandle: {
            label: "Menu",
            options: getMenuOptions(params.metadata),
            type: "select",
          },
        }),
      render: (props) => {
        const menu = getMenu(props.puck.metadata, props.menuHandle);
        const items = menu?.items ?? [];

        return (
          <section className={getSectionClassName(props, "puck-menu-section")} style={getSectionStyle(props)}>
            {props.showHeading ? (
              <div className="puck-section-heading">
                <h2>{textValue(props.heading, menu?.title ?? "Menu")}</h2>
              </div>
            ) : null}
            <nav aria-label={menu?.title ?? "Menu"} className={`puck-menu puck-menu-${props.orientation ?? "horizontal"}`}>
              {items.map((item, index) => (
                <a href={previewHref(item.url, props.puck.metadata)} key={`${item.label}-${index}`}>
                  {item.label}
                </a>
              ))}
            </nav>
          </section>
        );
      },
    }
;
};
