import { isValidElement, type CSSProperties, type ReactNode } from "react";
import type { CustomFieldRender } from "@puckeditor/core";
import {
  ArrowRight,
  BatteryCharging,
  CalendarClock,
  ChevronDown,
  CircleHelp,
  HardHat,
  Headphones,
  LifeBuoy,
  Menu,
  PlugZap,
  Settings,
  ShoppingBag,
  UserRound,
  WifiOff,
  Wrench,
  X,
} from "lucide-react";
import Link from "next/link";

import { AndersenSupportPanel } from "@/components/help-centre/AndersenSupportPanel";
import { HelpCentreSearch } from "@/components/help-centre/HelpCentreSearch";
import { getHelpArticlePath, getHelpCategoryPath } from "@/lib/help-centre/article-routing";
import type {
  BuilderAdvancedStyle,
  BuilderConfig,
  BuilderBorderControls,
  BuilderColorControls,
  BuilderEffectControls,
  BuilderHelpArticleStatus,
  BuilderHelpIcon,
  BuilderHoverEffect,
  BuilderHoverControls,
  BuilderHelpArticle,
  BuilderHelpCategory,
  BuilderMenu,
  BuilderSectionShadow,
  BuilderRootProps,
  BuilderSectionEffect,
  BuilderSectionWidth,
  BuilderSpacingControls,
  BuilderTypographyControls,
} from "./types";
import {
  createCallToActionBlock,
  createCardGridBlock,
  createSiteHeaderBlock,
  createHeroBlock,
  createHelpCentreBlock,
  createHelpCategoryGridBlock,
  createHelpCategoryArticlesBlock,
  createHelpFaqSectionBlock,
  createImageTextBlock,
  createMenuBlock,
  createSectionBlock,
  createRichTextBlock,
  createSpecTableBlock,
} from "./page/elements";

const ANDERSEN_HOME_URL = "https://andersen-ev.com";
const ANDERSEN_ACCOUNT_URL = "https://andersen-ev.com/account";
const ANDERSEN_CART_URL = "https://andersen-ev.com/cart";

const alignmentOptions = [
  { label: "Left", value: "left" },
  { label: "Center", value: "center" },
] as const;

const columnOptions = [
  { label: "2 columns", value: "2" },
  { label: "3 columns", value: "3" },
  { label: "4 columns", value: "4" },
] as const;

const effectOptions = [
  { label: "None", value: "none" },
  { label: "Glow", value: "glow" },
  { label: "Lift", value: "lift" },
  { label: "Border pulse", value: "borderPulse" },
] as const;

const borderStyleOptions = [
  { label: "None", value: "none" },
  { label: "Solid", value: "solid" },
  { label: "Dashed", value: "dashed" },
] as const;

const fontOptions = [
  { label: "Display", value: "display" },
  { label: "Sans", value: "sans" },
  { label: "Technical code", value: "code" },
] as const;

const fontWeightOptions = [
  { label: "Regular", value: "regular" },
  { label: "Medium", value: "medium" },
  { label: "Bold", value: "bold" },
  { label: "Heavy", value: "heavy" },
] as const;

const hoverOptions = [
  { label: "None", value: "none" },
  { label: "Lift", value: "lift" },
  { label: "Glow", value: "glow" },
  { label: "Brighten", value: "brighten" },
  { label: "Scale", value: "scale" },
  { label: "Border colour", value: "border" },
] as const;

const scrollOptions = [
  { label: "None", value: "none" },
  { label: "Fade up", value: "fadeUp" },
  { label: "Slide left", value: "slideLeft" },
  { label: "Scale in", value: "scaleIn" },
] as const;

const shadowOptions = [
  { label: "None", value: "none" },
  { label: "Soft", value: "soft" },
  { label: "Strong", value: "strong" },
] as const;

const widthOptions = [
  { label: "Narrow", value: "narrow" },
  { label: "Default", value: "default" },
  { label: "Wide", value: "wide" },
  { label: "Full width", value: "full" },
] as const;

const menuOrientationOptions = [
  { label: "Horizontal", value: "horizontal" },
  { label: "Vertical", value: "vertical" },
] as const;

const helpCategoryColumnOptions = [
  { label: "2 columns", value: "2" },
  { label: "3 columns", value: "3" },
] as const;

const helpCategoryIconOptions = [
  { label: "First charge", value: "firstCharge" },
  { label: "Product", value: "product" },
  { label: "Support", value: "support" },
  { label: "Installation", value: "installation" },
  { label: "How do I", value: "howTo" },
  { label: "Troubleshooting", value: "troubleshooting" },
  { label: "Installers", value: "installers" },
  { label: "Getting set up", value: "setup" },
  { label: "Offline charger", value: "offline" },
  { label: "Schedule charging", value: "schedule" },
] as const;

const helpCategoryIcons = {
  firstCharge: BatteryCharging,
  howTo: CircleHelp,
  installation: Wrench,
  installers: HardHat,
  offline: WifiOff,
  product: PlugZap,
  schedule: CalendarClock,
  setup: Settings,
  support: Headphones,
  troubleshooting: LifeBuoy,
} as const;

type HelpFaqArticle = {
  body?: string;
  sourceUrl?: string;
  status?: BuilderHelpArticleStatus;
  summary?: string;
  title: string;
};

type HelpFaqSection = {
  anchor?: string;
  articles?: HelpFaqArticle[];
  eyebrow?: string;
  heading: string;
  icon?: BuilderHelpIcon;
  intro?: string;
};

const defaultHelpFaqSection: HelpFaqSection = {
  anchor: "support",
  articles: [],
  eyebrow: "Support",
  heading: "Help articles",
  icon: "support",
  intro: "Add customer support articles.",
};

const helpArticleStatusOptions = [
  { label: "Ready", value: "ready" },
  { label: "Draft", value: "draft" },
  { label: "Needs confirmation", value: "needsConfirmation" },
] as const;

const defaultHelpCategories = [
  {
    description: "Charger models, features and product details",
    icon: "product",
    title: "Product Information",
    url: "#product",
  },
  {
    description: "Contact routes, account questions and support options",
    icon: "support",
    title: "Customer Journey",
    url: "#support",
  },
  {
    description: "Getting ready, appointments and installation steps",
    icon: "installation",
    title: "Your Installation",
    url: "#installation",
  },
  {
    description: "Using the app, charging settings and everyday tasks",
    icon: "howTo",
    title: "How do I / FAQs?",
    url: "#how-do-i",
  },
  {
    description: "Connectivity, charging issues and common fixes",
    icon: "troubleshooting",
    title: "Troubleshooting",
    url: "#troubleshooting",
  },
  {
    description: "Installer resources, setup checks and handover guidance",
    icon: "installers",
    title: "Engineers / Installers",
    url: "#installers",
  },
] as const;

const helpCategoryTitleMap: Record<string, string> = {
  "How do I?": "How do I / FAQs?",
  Installation: "Your Installation",
  Installers: "Engineers / Installers",
  Product: "Product Information",
  Support: "Customer Journey",
};

const defaultPinnedHelpArticles = [
  {
    icon: "installation",
    title: "Installation - what to expect",
    url: "/help-centre/articles/installation/installation-what-to-expect",
  },
  {
    icon: "firstCharge",
    title: "Your First Charge",
    url: "/help-centre/articles/how-do-i/your-first-charge",
  },
  {
    icon: "offline",
    title: "Charger is offline",
    url: "/help-centre/articles/troubleshooting/charger-is-offline",
  },
  {
    icon: "schedule",
    title: "How to Schedule charging",
    url: "/help-centre/articles/how-do-i/how-to-schedule-charging",
  },
] as const;

const featuredHelpArticleUrls: Record<string, string> = Object.fromEntries(defaultPinnedHelpArticles.map((article) => [article.title, article.url]));

function rangeField({ fallback, label, max, min, step }: { fallback: number; label: string; max: number; min: number; step: number }) {
  const render: CustomFieldRender<number | undefined> = ({ field, id, onChange, readOnly, value }) => {
    const numberValue = typeof value === "number" && Number.isFinite(value) ? value : fallback;

    return (
      <label className="puck-range-field" htmlFor={id}>
        <span>
          {field.label}
          <strong>{numberValue}%</strong>
        </span>
        <input
          disabled={readOnly}
          id={id}
          max={max}
          min={min}
          onChange={(event) => onChange(Number(event.currentTarget.value))}
          step={step}
          type="range"
          value={numberValue}
        />
      </label>
    );
  };

  return {
    label,
    render,
    type: "custom",
  } as const;
}

function toggleField(label: string) {
  const render: CustomFieldRender<boolean | undefined> = ({ field, id, onChange, readOnly, value }) => {
    const checked = Boolean(value);

    return (
      <label className="puck-toggle-field" htmlFor={id}>
        <span>{field.label}</span>
        <input disabled={readOnly} id={id} onChange={(event) => onChange(event.currentTarget.checked)} type="checkbox" checked={checked} />
      </label>
    );
  };

  return {
    label,
    render,
    type: "custom",
  } as const;
}

const sharedDesignFields = {
  colorControls: {
    label: "Colours",
    objectFields: {
      accentColor: { label: "Accent", placeholder: "#8bd3ff", type: "text" },
      backgroundColor: { label: "Section background", placeholder: "rgba(23, 32, 51, 0.78)", type: "text" },
      surfaceColor: { label: "Cards/media surface", placeholder: "rgba(23, 32, 51, 0.78)", type: "text" },
      textColor: { label: "Text", placeholder: "#f1f5f9", type: "text" },
    },
    type: "object",
  },
  typographyControls: {
    label: "Typography",
    objectFields: {
      fontFamily: { label: "Font", options: fontOptions, type: "select" },
      fontWeight: { label: "Heading weight", options: fontWeightOptions, type: "select" },
      headingSize: { label: "Heading size (rem)", max: 7, min: 0.8, step: 0.1, type: "number" },
      subheadingSize: { label: "Subheading size (rem)", max: 3, min: 0.7, step: 0.05, type: "number" },
      bodySize: { label: "Body size (rem)", max: 2, min: 0.65, step: 0.05, type: "number" },
      eyebrowSize: { label: "Eyebrow size (rem)", max: 1.6, min: 0.55, step: 0.05, type: "number" },
      lineHeight: { label: "Line height", max: 2.2, min: 0.9, step: 0.05, type: "number" },
      textAlign: { label: "Text alignment", options: alignmentOptions, type: "select" },
    },
    type: "object",
  },
  spacingControls: {
    label: "Spacing",
    objectFields: {
      sectionWidth: { label: "Section width", options: widthOptions, type: "select" },
      sectionPaddingTop: { label: "Padding top (rem)", max: 10, min: 0, step: 0.25, type: "number" },
      sectionPaddingBottom: { label: "Padding bottom (rem)", max: 10, min: 0, step: 0.25, type: "number" },
      sectionPaddingX: { label: "Padding sides (rem)", max: 8, min: 0, step: 0.25, type: "number" },
      elementPadding: { label: "Card/CTA padding (rem)", max: 5, min: 0, step: 0.1, type: "number" },
      elementGap: { label: "Gap (rem)", max: 5, min: 0, step: 0.1, type: "number" },
    },
    type: "object",
  },
  borderControls: {
    label: "Borders",
    objectFields: {
      sectionBorderStyle: { label: "Section style", options: borderStyleOptions, type: "select" },
      sectionBorderWidth: { label: "Section width (px)", max: 12, min: 0, step: 1, type: "number" },
      sectionBorderRadius: { label: "Section radius (px)", max: 80, min: 0, step: 1, type: "number" },
      sectionBorderColor: { label: "Section colour", placeholder: "rgba(139, 211, 255, 0.24)", type: "text" },
      elementBorderStyle: { label: "Element style", options: borderStyleOptions, type: "select" },
      elementBorderWidth: { label: "Element width (px)", max: 12, min: 0, step: 1, type: "number" },
      elementBorderRadius: { label: "Element radius (px)", max: 80, min: 0, step: 1, type: "number" },
      elementBorderColor: { label: "Element colour", placeholder: "rgba(139, 211, 255, 0.24)", type: "text" },
    },
    type: "object",
  },
  effectControls: {
    label: "Effects",
    objectFields: {
      effect: { label: "Section effect", options: effectOptions, type: "select" },
      sectionShadow: { label: "Shadow", options: shadowOptions, type: "select" },
      opacity: { label: "Opacity", max: 1, min: 0.2, step: 0.05, type: "number" },
      scrollAnimation: { label: "On scroll", options: scrollOptions, type: "select" },
    },
    type: "object",
  },
  hoverControls: {
    label: "Hover",
    objectFields: {
      hoverEffect: { label: "Effect", options: hoverOptions, type: "select" },
      hoverScaleMode: {
        label: "Scale direction",
        options: [
          { label: "Enlarge", value: "enlarge" },
          { label: "Shrink", value: "shrink" },
        ],
        type: "select",
      },
      hoverScaleAmount: rangeField({ fallback: 2, label: "Scale amount", max: 24, min: 1, step: 1 }),
      hoverBackgroundColor: { label: "Background", placeholder: "rgba(139, 211, 255, 0.12)", type: "text" },
      hoverTextColor: { label: "Text", placeholder: "#ffffff", type: "text" },
      hoverBorderColor: { label: "Border", placeholder: "#8bd3ff", type: "text" },
    },
    type: "object",
  },
} as const;

const advancedDesignFields = {
  showAdvancedControls: toggleField("Show design controls"),
  ...sharedDesignFields,
} as const;

const designFieldNames = new Set(Object.keys(sharedDesignFields));

function resolveAdvancedFields<TFields extends object>(data: unknown, fields: TFields) {
  const props =
    typeof data === "object" && data !== null && "props" in data && typeof data.props === "object" && data.props !== null
      ? (data.props as { showAdvancedControls?: unknown })
      : null;

  if (props?.showAdvancedControls === true) {
    return fields;
  }

  return Object.fromEntries(Object.entries(fields).filter(([name]) => !designFieldNames.has(name))) as TFields;
}

const defaultDesign: Required<BuilderAdvancedStyle> = {
  accentColor: "#8bd3ff",
  backgroundColor: "",
  bodySize: 1,
  elementBorderColor: "",
  elementBorderRadius: 8,
  elementBorderStyle: "solid",
  elementBorderWidth: 1,
  elementGap: 1,
  elementPadding: 1.15,
  effect: "none",
  eyebrowSize: 0.76,
  fontFamily: "display",
  fontWeight: "heavy",
  headingSize: 3.2,
  hoverBackgroundColor: "",
  hoverBorderColor: "",
  hoverEffect: "none",
  hoverScaleAmount: 2,
  hoverScaleMode: "enlarge",
  hoverTextColor: "",
  lineHeight: 1.7,
  opacity: 1,
  scrollAnimation: "none",
  sectionBorderColor: "",
  sectionBorderRadius: 0,
  sectionBorderStyle: "none",
  sectionBorderWidth: 0,
  sectionPaddingBottom: 0,
  sectionPaddingTop: 0,
  sectionPaddingX: 0,
  sectionShadow: "none",
  sectionWidth: "default",
  showAdvancedControls: false,
  subheadingSize: 1.12,
  surfaceColor: "",
  textAlign: "left",
  textColor: "",
  borderControls: {
    elementBorderColor: "",
    elementBorderRadius: 8,
    elementBorderStyle: "solid",
    elementBorderWidth: 1,
    sectionBorderColor: "",
    sectionBorderRadius: 0,
    sectionBorderStyle: "none",
    sectionBorderWidth: 0,
  },
  colorControls: {
    accentColor: "#8bd3ff",
    backgroundColor: "",
    surfaceColor: "",
    textColor: "",
  },
  effectControls: {
    effect: "none",
    opacity: 1,
    scrollAnimation: "none",
    sectionShadow: "none",
  },
  hoverControls: {
    hoverBackgroundColor: "",
    hoverBorderColor: "",
    hoverEffect: "none",
    hoverScaleAmount: 2,
    hoverScaleMode: "enlarge",
    hoverTextColor: "",
  },
  spacingControls: {
    elementGap: 1,
    elementPadding: 1.15,
    sectionPaddingBottom: 0,
    sectionPaddingTop: 0,
    sectionPaddingX: 0,
    sectionWidth: "default",
  },
  typographyControls: {
    bodySize: 1,
    eyebrowSize: 0.76,
    fontFamily: "display",
    fontWeight: "heavy",
    headingSize: 3.2,
    lineHeight: 1.7,
    subheadingSize: 1.12,
    textAlign: "left",
  },
};

const fontWeightMap = {
  bold: 700,
  heavy: 850,
  medium: 600,
  regular: 400,
} as const;

const sectionWidthMap: Record<BuilderSectionWidth, string> = {
  default: "1180px",
  full: "100%",
  narrow: "820px",
  wide: "1400px",
};

function mergeControlGroup<T extends object>(value: T | undefined): Partial<T> {
  return typeof value === "object" && value !== null ? value : {};
}

function getDesign(style: BuilderAdvancedStyle = {}) {
  const borders = mergeControlGroup<BuilderBorderControls>(style.borderControls);
  const colors = mergeControlGroup<BuilderColorControls>(style.colorControls);
  const effects = mergeControlGroup<BuilderEffectControls>(style.effectControls);
  const hover = mergeControlGroup<BuilderHoverControls>(style.hoverControls);
  const spacing = mergeControlGroup<BuilderSpacingControls>(style.spacingControls);
  const typography = mergeControlGroup<BuilderTypographyControls>(style.typographyControls);

  return {
    accentColor: colors.accentColor ?? style.accentColor,
    backgroundColor: colors.backgroundColor ?? style.backgroundColor,
    bodySize: typography.bodySize ?? style.bodySize,
    elementBorderColor: borders.elementBorderColor ?? style.elementBorderColor,
    elementBorderRadius: borders.elementBorderRadius ?? style.elementBorderRadius,
    elementBorderStyle: borders.elementBorderStyle ?? style.elementBorderStyle,
    elementBorderWidth: borders.elementBorderWidth ?? style.elementBorderWidth,
    elementGap: spacing.elementGap ?? style.elementGap,
    elementPadding: spacing.elementPadding ?? style.elementPadding,
    effect: effects.effect ?? style.effect,
    eyebrowSize: typography.eyebrowSize ?? style.eyebrowSize,
    fontFamily: typography.fontFamily ?? style.fontFamily,
    fontWeight: typography.fontWeight ?? style.fontWeight,
    headingSize: typography.headingSize ?? style.headingSize,
    hoverBackgroundColor: hover.hoverBackgroundColor ?? style.hoverBackgroundColor,
    hoverBorderColor: hover.hoverBorderColor ?? style.hoverBorderColor,
    hoverEffect: hover.hoverEffect ?? style.hoverEffect,
    hoverScaleAmount: hover.hoverScaleAmount ?? style.hoverScaleAmount,
    hoverScaleMode: hover.hoverScaleMode ?? style.hoverScaleMode,
    hoverTextColor: hover.hoverTextColor ?? style.hoverTextColor,
    lineHeight: typography.lineHeight ?? style.lineHeight,
    opacity: effects.opacity ?? style.opacity,
    scrollAnimation: effects.scrollAnimation ?? style.scrollAnimation,
    sectionBorderColor: borders.sectionBorderColor ?? style.sectionBorderColor,
    sectionBorderRadius: borders.sectionBorderRadius ?? style.sectionBorderRadius,
    sectionBorderStyle: borders.sectionBorderStyle ?? style.sectionBorderStyle,
    sectionBorderWidth: borders.sectionBorderWidth ?? style.sectionBorderWidth,
    sectionPaddingBottom: spacing.sectionPaddingBottom ?? style.sectionPaddingBottom,
    sectionPaddingTop: spacing.sectionPaddingTop ?? style.sectionPaddingTop,
    sectionPaddingX: spacing.sectionPaddingX ?? style.sectionPaddingX,
    sectionShadow: effects.sectionShadow ?? style.sectionShadow,
    sectionWidth: spacing.sectionWidth ?? style.sectionWidth,
    subheadingSize: typography.subheadingSize ?? style.subheadingSize,
    surfaceColor: colors.surfaceColor ?? style.surfaceColor,
    textAlign: typography.textAlign ?? style.textAlign,
    textColor: colors.textColor ?? style.textColor,
  };
}

function cssRem(value: number | undefined) {
  return typeof value === "number" && Number.isFinite(value) ? `${value}rem` : undefined;
}

function cssPx(value: number | undefined) {
  return typeof value === "number" && Number.isFinite(value) ? `${value}px` : undefined;
}

function cssNumber(value: number | undefined) {
  return typeof value === "number" && Number.isFinite(value) ? String(value) : undefined;
}

function getSectionStyle(style: BuilderAdvancedStyle = {}) {
  const design = getDesign(style);
  const hoverScaleAmount = typeof design.hoverScaleAmount === "number" && Number.isFinite(design.hoverScaleAmount) ? design.hoverScaleAmount : 2;
  const hoverScale = design.hoverScaleMode === "shrink" ? 1 - hoverScaleAmount / 100 : 1 + hoverScaleAmount / 100;

  return {
    "--builder-accent": design.accentColor || "var(--primary)",
    "--builder-body-size": cssRem(design.bodySize),
    "--builder-element-border-color": design.elementBorderColor || "color-mix(in srgb, var(--builder-accent) 18%, transparent)",
    "--builder-element-border-radius": cssPx(design.elementBorderRadius),
    "--builder-element-border-style": design.elementBorderStyle ?? "solid",
    "--builder-element-border-width": cssPx(design.elementBorderWidth),
    "--builder-element-gap": cssRem(design.elementGap),
    "--builder-element-padding": cssRem(design.elementPadding),
    "--builder-eyebrow-size": cssRem(design.eyebrowSize),
    "--builder-font-weight": design.fontWeight ? fontWeightMap[design.fontWeight] : undefined,
    "--builder-heading-size": cssRem(design.headingSize),
    "--builder-hover-bg": design.hoverBackgroundColor || "color-mix(in srgb, var(--builder-accent) 14%, var(--builder-section-bg))",
    "--builder-hover-border": design.hoverBorderColor || "color-mix(in srgb, var(--builder-accent) 64%, transparent)",
    "--builder-hover-scale": cssNumber(hoverScale),
    "--builder-hover-text": design.hoverTextColor || "var(--builder-section-text)",
    "--builder-line-height": cssNumber(design.lineHeight),
    "--builder-section-border-color": design.sectionBorderColor || "color-mix(in srgb, var(--builder-accent) 24%, transparent)",
    "--builder-section-border-radius": cssPx(design.sectionBorderRadius),
    "--builder-section-border-style": design.sectionBorderStyle ?? "none",
    "--builder-section-border-width": cssPx(design.sectionBorderWidth),
    "--builder-section-bg": design.backgroundColor || "transparent",
    "--builder-section-padding-bottom": cssRem(design.sectionPaddingBottom),
    "--builder-section-padding-top": cssRem(design.sectionPaddingTop),
    "--builder-section-padding-x": cssRem(design.sectionPaddingX),
    "--builder-section-text": design.textColor || "var(--text-primary)",
    "--builder-section-width": sectionWidthMap[design.sectionWidth ?? "default"],
    "--builder-subheading-size": cssRem(design.subheadingSize),
    "--builder-surface-fill": design.surfaceColor || "rgba(var(--builder-surface), var(--builder-surface-opacity))",
    opacity: design.opacity ?? 1,
  } as CSSProperties;
}

function getHeroStyle(
  props: BuilderAdvancedStyle & {
    heroControls?: {
      contentMaxWidth?: number;
      contentPaddingX?: number;
      cornerRadius?: number;
      imagePosition?: string;
      overlayOpacity?: number;
    };
  },
) {
  const heroControls = typeof props.heroControls === "object" && props.heroControls !== null ? props.heroControls : {};

  return {
    ...getSectionStyle(props),
    "--puck-hero-copy-padding-x": cssRem(heroControls.contentPaddingX),
    "--puck-hero-copy-width": cssRem(heroControls.contentMaxWidth),
    "--puck-hero-image-position": heroControls.imagePosition || undefined,
    "--puck-hero-overlay-opacity": cssNumber(heroControls.overlayOpacity),
    "--puck-hero-radius": cssPx(heroControls.cornerRadius),
  } as CSSProperties;
}

function getSectionClassName(style: BuilderAdvancedStyle = {}, className = "") {
  const design = getDesign(style);
  const effect: BuilderSectionEffect = design.effect ?? "none";
  const hoverEffect: BuilderHoverEffect = design.hoverEffect ?? "none";
  const sectionShadow: BuilderSectionShadow = design.sectionShadow ?? "none";
  const sectionWidth: BuilderSectionWidth = design.sectionWidth ?? "default";

  return [
    "puck-section",
    `puck-align-${design.textAlign ?? "left"}`,
    `puck-font-${design.fontFamily ?? "display"}`,
    `puck-effect-${effect}`,
    `puck-hover-${hoverEffect}`,
    `puck-scroll-${design.scrollAnimation ?? "none"}`,
    `puck-shadow-${sectionShadow}`,
    `puck-width-${sectionWidth}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

function textValue(value: unknown, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

function inlineEditableValue(value: unknown): ReactNode | null {
  return isValidElement(value) ? value : null;
}

function getInternalLinkBasePath(metadata: unknown) {
  if (typeof metadata !== "object" || metadata === null || !("internalLinkBasePath" in metadata)) {
    return "";
  }

  const basePath = (metadata as { internalLinkBasePath?: unknown }).internalLinkBasePath;

  return typeof basePath === "string" ? basePath.replace(/\/+$/, "") : "";
}

function previewHref(url: string | undefined, metadata: unknown) {
  const href = textValue(url).trim();

  if (!href) {
    return "";
  }

  if (
    href.startsWith("#") ||
    href.startsWith("//") ||
    /^[a-z][a-z0-9+.-]*:/i.test(href)
  ) {
    return href;
  }

  const basePath = getInternalLinkBasePath(metadata);

  if (!basePath) {
    return href;
  }

  if (href === "/") {
    return basePath;
  }

  if (href === basePath || href.startsWith(`${basePath}/`)) {
    return href;
  }

  if (href.startsWith("/")) {
    return `${basePath}${href}`;
  }

  return href;
}

function arrayValue<T>(value: T[] | unknown): T[] {
  return Array.isArray(value) ? value : [];
}

function shouldHideHelpArticleSections(metadata: unknown) {
  return typeof metadata === "object" && metadata !== null && (metadata as { hideHelpArticleSections?: unknown }).hideHelpArticleSections === true;
}

function helpCategoryHref(category: { title?: string; url?: string }, metadata: unknown) {
  const url = textValue(category.url).trim();

  if (!url || url === "#" || url.startsWith("#")) {
    const categorySlug = url.startsWith("#") ? url.slice(1) : category.title;

    return previewHref(getHelpCategoryPath(categorySlug), metadata) || "#";
  }

  return previewHref(url, metadata) || "#";
}

function BuilderButton({
  link,
  metadata,
  secondary = false,
}: {
  link: { label?: string; url?: string };
  metadata?: unknown;
  secondary?: boolean;
}) {
  if (!link.label || !link.url) {
    return null;
  }

  return (
    <a className={`puck-button ${secondary ? "secondary" : ""}`} href={previewHref(link.url, metadata)}>
      {link.label}
    </a>
  );
}

function BuilderMedia({ alt, url }: { alt?: string; url?: string }) {
  if (!url) {
    return (
      <div className="puck-media-placeholder">
        <span>Visual</span>
      </div>
    );
  }

  // Puck needs to render arbitrary editor-provided image URLs inside its canvas.
  // eslint-disable-next-line @next/next/no-img-element
  return <img alt={alt || ""} className="puck-media" src={url} />;
}

function HelpCategoryIcon({ icon }: { icon?: string }) {
  const Icon = helpCategoryIcons[icon as keyof typeof helpCategoryIcons] ?? CircleHelp;

  return <Icon aria-hidden="true" strokeWidth={1.8} />;
}

function getAnchorId(anchor: string | undefined) {
  const normalized = textValue(anchor).replace(/^#/, "").trim();
  return normalized || undefined;
}

function getCurrentHelpCategory(metadata: Record<string, unknown>): BuilderHelpCategory | null {
  const category = metadata.helpCategory;

  if (!category || typeof category !== "object" || Array.isArray(category)) {
    return null;
  }

  const value = category as Partial<BuilderHelpCategory>;

  return typeof value.title === "string" && typeof value.slug === "string" && typeof value.path === "string" ? (value as BuilderHelpCategory) : null;
}

function getHelpArticles(metadata: Record<string, unknown>): BuilderHelpArticle[] {
  const articles = metadata.helpArticles;

  if (!Array.isArray(articles)) {
    return [];
  }

  return articles.filter((article): article is BuilderHelpArticle => {
    if (!article || typeof article !== "object" || Array.isArray(article)) {
      return false;
    }

    const value = article as Partial<BuilderHelpArticle>;

    return typeof value.title === "string" && typeof value.slug === "string" && typeof value.path === "string";
  });
}

function getHelpCategories(metadata: Record<string, unknown>): BuilderHelpCategory[] {
  const categories = metadata.helpCategories;

  if (!Array.isArray(categories)) {
    return [];
  }

  return categories.filter((category): category is BuilderHelpCategory => {
    if (!category || typeof category !== "object" || Array.isArray(category)) {
      return false;
    }

    const value = category as Partial<BuilderHelpCategory>;

    return typeof value.title === "string" && typeof value.slug === "string" && typeof value.path === "string";
  });
}

function helpSlug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function sampleHelpCategory(): BuilderHelpCategory {
  const section = defaultHelpFaqSection;
  const slug = textValue(section.anchor, "product");

  return {
    description: textValue(section.intro, "Article cards for this Help Centre category."),
    heading: textValue(section.heading, "Product help"),
    icon: section.icon,
    path: getHelpCategoryPath(slug),
    slug,
    title: textValue(section.eyebrow, textValue(section.heading, "Product")),
  };
}

function sampleHelpCategories(): BuilderHelpCategory[] {
  return defaultHelpCategories.map((category) => {
    const url = textValue(category.url);
    const slug = helpSlug(url.startsWith("#") ? url.slice(1) : category.title);

    return {
      description: textValue(category.description),
      heading: textValue(category.title, "Support topic"),
      icon: category.icon,
      path: getHelpCategoryPath(slug),
      slug,
      title: textValue(category.title, "Support topic"),
    };
  });
}

function sampleHelpArticles(): BuilderHelpArticle[] {
  const section = defaultHelpFaqSection;
  const categorySlug = textValue(section.anchor, "product");

  return arrayValue<HelpFaqArticle>(section.articles).slice(0, 6).map((article) => ({
    body: textValue(article.body),
    categorySlug,
    path: getHelpArticlePath(categorySlug, article.title),
    reviewStatus: article.status,
    sectionHeading: textValue(section.heading, "Product help"),
    slug: article.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""),
    sourceUrl: textValue(article.sourceUrl),
    summary: textValue(article.summary),
    title: textValue(article.title, "Help article"),
  }));
}

function getBuilderMenus(metadata: Record<string, unknown>): BuilderMenu[] {
  const menus = metadata.menus;

  if (!Array.isArray(menus)) {
    return [];
  }

  return menus.filter((menu): menu is BuilderMenu => {
    return (
      typeof menu === "object" &&
      menu !== null &&
      "handle" in menu &&
      "title" in menu &&
      "items" in menu &&
      typeof menu.handle === "string" &&
      typeof menu.title === "string" &&
      Array.isArray(menu.items)
    );
  });
}

function getMenuOptions(metadata: Record<string, unknown>) {
  const menus = getBuilderMenus(metadata);

  if (!menus.length) {
    return [{ label: "Primary navigation", value: "primary" }];
  }

  return menus.map((menu) => ({
    label: menu.title,
    value: menu.handle,
  }));
}

function getMenu(metadata: Record<string, unknown>, handle: string | undefined) {
  const menus = getBuilderMenus(metadata);
  return menus.find((menu) => menu.handle === handle) ?? menus[0] ?? null;
}

function withFullWidth<T extends BuilderAdvancedStyle & { fullWidth?: boolean }>(props: T): T {
  if (!props.fullWidth) {
    return props;
  }

  return {
    ...props,
    sectionWidth: "full",
    spacingControls: {
      ...props.spacingControls,
      sectionWidth: "full",
    },
  };
}

function Root({ children, ...props }: BuilderRootProps & { children: ReactNode }) {
  return (
    <main
      className={`puck-platform-page puck-theme-${props.themePreset ?? "platformDark"} puck-density-${
        props.sectionSpacing ?? "normal"
      } puck-font-${props.fontFamily ?? "display"}`}
      style={
        {
          "--builder-accent": props.accentColor || "#8bd3ff",
          "--builder-bg": props.backgroundColor || "#020617",
          "--builder-page-padding-bottom": cssRem(props.pagePaddingBottom),
          "--builder-page-padding-top": cssRem(props.pagePaddingTop),
          "--builder-surface": props.surfaceColor || "23, 32, 51",
          "--builder-surface-fill": `rgba(${props.surfaceColor || "23, 32, 51"}, ${props.surfaceOpacity ?? 0.78})`,
          "--builder-surface-opacity": String(props.surfaceOpacity ?? 0.78),
          "--builder-text": props.textColor || "#f1f5f9",
        } as CSSProperties
      }
    >
      {children}
    </main>
  );
}

const pageElementDependencies = {
  ANDERSEN_ACCOUNT_URL,
  ANDERSEN_CART_URL,
  ANDERSEN_HOME_URL,
  AndersenSupportPanel,
  ArrowRight,
  BuilderButton,
  BuilderMedia,
  ChevronDown,
  HelpCategoryIcon,
  HelpCentreSearch,
  Link,
  Menu,
  ShoppingBag,
  UserRound,
  X,
  advancedDesignFields,
  arrayValue,
  columnOptions,
  defaultDesign,
  defaultHelpCategories,
  defaultHelpFaqSection,
  defaultPinnedHelpArticles,
  featuredHelpArticleUrls,
  getAnchorId,
  getCurrentHelpCategory,
  getHelpArticlePath,
  getHelpArticles,
  getHelpCategories,
  getHeroStyle,
  getMenu,
  getMenuOptions,
  getSectionClassName,
  getSectionStyle,
  helpArticleStatusOptions,
  helpCategoryColumnOptions,
  helpCategoryHref,
  helpCategoryIconOptions,
  helpCategoryTitleMap,
  inlineEditableValue,
  menuOrientationOptions,
  previewHref,
  resolveAdvancedFields,
  sampleHelpArticles,
  sampleHelpCategories,
  sampleHelpCategory,
  shouldHideHelpArticleSections,
  textValue,
  toggleField,
  withFullWidth,
};

export const builderConfig: BuilderConfig = {
  categories: {
    content: {
      components: ["SectionBlock", "RichTextBlock", "ImageTextBlock", "CardGridBlock", "SpecTableBlock", "CallToActionBlock"],
      defaultExpanded: true,
      title: "Content",
    },
    navigation: {
      components: ["SiteHeaderBlock", "MenuBlock"],
      defaultExpanded: true,
      title: "Navigation",
    },
    structure: {
      components: ["HeroBlock"],
      defaultExpanded: true,
      title: "Structure",
    },
    support: {
      components: [
        "HelpCategoryGridBlock",
        "HelpCategoryArticlesBlock",
        "HelpFaqSectionBlock",
      ],
      defaultExpanded: true,
      title: "Support",
    },
  },
  components: {
    CallToActionBlock: createCallToActionBlock(pageElementDependencies),
    CardGridBlock: createCardGridBlock(pageElementDependencies),
    SiteHeaderBlock: createSiteHeaderBlock(pageElementDependencies),
    HeroBlock: createHeroBlock(pageElementDependencies),
    HelpCentreBlock: createHelpCentreBlock(pageElementDependencies),
    HelpCategoryGridBlock: createHelpCategoryGridBlock(pageElementDependencies),
    HelpCategoryArticlesBlock: createHelpCategoryArticlesBlock(pageElementDependencies),
    HelpFaqSectionBlock: createHelpFaqSectionBlock(pageElementDependencies),
    ImageTextBlock: createImageTextBlock(pageElementDependencies),
    MenuBlock: createMenuBlock(pageElementDependencies),
    SectionBlock: createSectionBlock(pageElementDependencies),
    RichTextBlock: createRichTextBlock(pageElementDependencies),
    SpecTableBlock: createSpecTableBlock(pageElementDependencies),
  },
  root: {
    defaultProps: {
      accentColor: "#8bd3ff",
      backgroundColor: "#020617",
      fontFamily: "display",
      pagePaddingBottom: 0,
      pagePaddingTop: 0,
      pageTitle: "Andersen EV Help Centre page",
      sectionSpacing: "normal",
      surfaceColor: "23, 32, 51",
      surfaceOpacity: 0.78,
      textColor: "#f1f5f9",
      themePreset: "platformDark",
    },
    fields: {
      pageTitle: { contentEditable: true, label: "Page title", type: "text" },
      fontFamily: { label: "Base font", options: fontOptions, type: "select" },
      backgroundColor: { label: "Page background", type: "text" },
      textColor: { label: "Text colour", type: "text" },
      accentColor: { label: "Accent colour", type: "text" },
      pagePaddingTop: { label: "Page top padding (rem)", max: 10, min: 0, step: 0.25, type: "number" },
      pagePaddingBottom: { label: "Page bottom padding (rem)", max: 10, min: 0, step: 0.25, type: "number" },
      surfaceColor: {
        label: "Surface RGB",
        placeholder: "23, 32, 51",
        type: "text",
      },
      surfaceOpacity: {
        label: "Surface opacity",
        max: 1,
        min: 0.2,
        step: 0.05,
        type: "number",
      },
      sectionSpacing: {
        label: "Section spacing",
        options: [
          { label: "Compact", value: "compact" },
          { label: "Normal", value: "normal" },
          { label: "Spacious", value: "spacious" },
        ],
        type: "select",
      },
    },
    render: Root,
  },
};
