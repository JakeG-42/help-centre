import type { PageElementFactory } from "./shared";

export const createSiteHeaderBlock: PageElementFactory<"SiteHeaderBlock"> = (deps) => {
  const { ANDERSEN_ACCOUNT_URL, ANDERSEN_CART_URL, ANDERSEN_HOME_URL, ChevronDown, Menu, ShoppingBag, UserRound, X, advancedDesignFields, defaultDesign, getMenu, getMenuOptions, getSectionClassName, getSectionStyle, previewHref, resolveAdvancedFields, textValue, toggleField, withFullWidth } = deps;

  return {
      defaultProps: {
        ...defaultDesign,
        brandImageAlt: "",
        brandImageUrl: "",
        brandLabel: "ANDERSEN EV",
        ctaLabel: "Contact",
        ctaUrl: "/contact",
        fullWidth: true,
        menuHandle: "primary",
        cartUrl: ANDERSEN_CART_URL,
        sectionPaddingX: 2,
        showCartIcon: true,
        showTopBar: false,
        showUserIcon: true,
        spacingControls: { ...defaultDesign.spacingControls, sectionPaddingX: 2 },
        sticky: false,
        topBarCountryLabel: "Made in the UK",
        topBarFlag: "🇬🇧",
        topBarPhone: "+44 1234 916133",
        topBarSalesLabel: "Sales",
        topBarStatusLabel: "Online",
        userUrl: ANDERSEN_ACCOUNT_URL,
      },
      fields: {
        brandImageUrl: { label: "Logo URL", type: "text" },
        brandImageAlt: { label: "Logo alt", type: "text" },
        brandLabel: { contentEditable: true, label: "Brand label", type: "text" },
        menuHandle: { label: "Menu", options: [{ label: "Primary navigation", value: "primary" }], type: "select" },
        showUserIcon: toggleField("Show user icon"),
        userUrl: { label: "User URL", type: "text" },
        showCartIcon: toggleField("Show cart icon"),
        cartUrl: { label: "Cart URL", type: "text" },
        ctaLabel: { label: "CTA label", type: "text" },
        ctaUrl: { label: "CTA URL", type: "text" },
        fullWidth: toggleField("Full width header"),
        sticky: toggleField("Sticky header"),
        showTopBar: toggleField("Show top bar"),
        topBarFlag: { label: "Top bar flag", type: "text" },
        topBarCountryLabel: { label: "Top bar country text", type: "text" },
        topBarSalesLabel: { label: "Top bar sales label", type: "text" },
        topBarStatusLabel: { label: "Top bar status label", type: "text" },
        topBarPhone: { label: "Top bar phone", type: "text" },
        ...advancedDesignFields,
      },
      label: "Site header",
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
        const headerProps = withFullWidth(props);
        const renderMenuItems = (keyPrefix: string) =>
          (menu?.items ?? []).map((item, index) => {
            const submenuItems = item.children ?? [];

            return (
              <div className="puck-menu-item" key={`${keyPrefix}-${item.label}-${index}`}>
                <a className="puck-menu-trigger" href={previewHref(item.url, props.puck.metadata)}>
                  <span>{item.label}</span>
                  {submenuItems.length ? (
                    <ChevronDown aria-hidden="true" className="puck-menu-chevron" size={13} strokeLinecap="square" strokeLinejoin="miter" strokeWidth={5} />
                  ) : null}
                </a>
                {submenuItems.length ? (
                  <div className="puck-menu-dropdown">
                    {submenuItems.map((submenuItem) => (
                      <a href={previewHref(submenuItem.url, props.puck.metadata) || "#"} key={`${keyPrefix}-${submenuItem.label}-${submenuItem.url}`}>
                        {submenuItem.label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          });
        const renderMobileMenuItems = () =>
          (menu?.items ?? []).map((item, index) => {
            const submenuItems = item.children ?? [];
            const itemHref = previewHref(item.url, props.puck.metadata);

            if (!submenuItems.length) {
              return (
                <a className="puck-mobile-menu-link" href={itemHref} key={`mobile-link-${item.label}-${index}`}>
                  {item.label}
                </a>
              );
            }

            return (
              <details className="puck-mobile-menu-item" key={`mobile-item-${item.label}-${index}`} name="puck-mobile-menu-accordion">
                <summary className="puck-mobile-menu-summary">
                  <span>{item.label}</span>
                  <span className="puck-mobile-menu-chevron">
                    <ChevronDown aria-hidden="true" size={17} strokeWidth={2.5} />
                  </span>
                </summary>
                <div className="puck-mobile-submenu">
                  {itemHref ? (
                    <a href={itemHref} key={`mobile-parent-${item.label}`}>
                      View {item.label}
                    </a>
                  ) : null}
                  {submenuItems.map((submenuItem) => (
                    <a href={previewHref(submenuItem.url, props.puck.metadata) || "#"} key={`mobile-submenu-${submenuItem.label}-${submenuItem.url}`}>
                      {submenuItem.label}
                    </a>
                  ))}
                </div>
              </details>
            );
          });

        return (
          <div className={`puck-site-header-stack ${props.sticky ? "puck-site-header-stack-sticky" : ""}`}>
            {props.showTopBar ? (
              <div className="puck-site-topbar">
                <div className="puck-site-topbar-center">
                  {textValue(props.topBarFlag) ? <span aria-hidden="true">{props.topBarFlag}</span> : null}
                  <span>{textValue(props.topBarCountryLabel, "Made in the UK")}</span>
                </div>
                <div className="puck-site-topbar-right">
                  <span>{textValue(props.topBarSalesLabel, "Sales")}</span>
                  <span>
                    <span className="puck-site-topbar-status">{textValue(props.topBarStatusLabel, "Online")}</span>
                    <span>{textValue(props.topBarPhone, "+44 1234 916133")}</span>
                  </span>
                </div>
              </div>
            ) : null}
            <header className={getSectionClassName(headerProps, "puck-site-header")} style={getSectionStyle(headerProps)}>
              <details className="puck-mobile-menu">
                <summary aria-label="Open menu" className="puck-mobile-menu-trigger">
                  <Menu aria-hidden="true" className="puck-mobile-menu-icon puck-mobile-menu-icon-open" size={21} strokeWidth={2} />
                  <X aria-hidden="true" className="puck-mobile-menu-icon puck-mobile-menu-icon-close" size={21} strokeWidth={2} />
                  <span className="puck-sr-only">Open menu</span>
                </summary>
                <nav aria-label={`${menu?.title ?? "Site menu"} mobile`} className="puck-mobile-menu-panel">
                  <div className="puck-mobile-menu-list">{renderMobileMenuItems()}</div>
                </nav>
              </details>
              <a className="puck-site-brand" href={ANDERSEN_HOME_URL}>
                {textValue(props.brandImageUrl) ? (
                  // eslint-disable-next-line @next/next/no-img-element -- Logo URLs are CMS-managed and may be external client assets.
                  <img alt={textValue(props.brandImageAlt, props.brandLabel || "Site logo")} className="puck-site-logo-image" src={textValue(props.brandImageUrl)} />
                ) : (
                  textValue(props.brandLabel, "ANDERSEN EV")
                )}
              </a>
              <nav aria-label={menu?.title ?? "Site menu"} className="puck-menu puck-menu-horizontal">
                {renderMenuItems("desktop")}
              </nav>
              <div className="puck-site-actions">
                {props.showUserIcon ? (
                  <a aria-label="Account" className="puck-site-icon-button" href={previewHref(props.userUrl || ANDERSEN_ACCOUNT_URL, props.puck.metadata)}>
                    <UserRound aria-hidden="true" size={18} strokeWidth={2} />
                  </a>
                ) : null}
                {props.showCartIcon ? (
                  <a aria-label="Cart" className="puck-site-icon-button" href={previewHref(props.cartUrl || ANDERSEN_CART_URL, props.puck.metadata)}>
                    <ShoppingBag aria-hidden="true" size={18} strokeWidth={2} />
                  </a>
                ) : null}
                {props.ctaLabel && props.ctaUrl ? (
                  <a className="puck-header-compare-button" href={previewHref(props.ctaUrl, props.puck.metadata)}>
                    {props.ctaLabel}
                  </a>
                ) : null}
              </div>
            </header>
          </div>
        );
      },
    }
;
};
