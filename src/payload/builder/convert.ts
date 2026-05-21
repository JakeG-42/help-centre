import type { BuilderAdvancedStyle, BuilderData, BuilderRootProps } from "./types";

type UnknownRecord = Record<string, unknown>;

type PageLike = {
  builderData?: unknown;
  slug?: unknown;
  title?: unknown;
};

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asString(value: unknown, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

function asArray(value: unknown): UnknownRecord[] {
  return Array.isArray(value) ? value.filter(isRecord) : [];
}

function relationDoc(value: unknown): UnknownRecord | null {
  return isRecord(value) ? value : null;
}

function valueOrFallback(value: unknown, fallback: unknown) {
  return typeof value === "undefined" ? fallback : value;
}

function groupedDesignProps(props: UnknownRecord): BuilderAdvancedStyle {
  const borderControls = relationDoc(props.borderControls) ?? {};
  const colorControls = relationDoc(props.colorControls) ?? {};
  const effectControls = relationDoc(props.effectControls) ?? {};
  const hoverControls = relationDoc(props.hoverControls) ?? {};
  const spacingControls = relationDoc(props.spacingControls) ?? {};
  const typographyControls = relationDoc(props.typographyControls) ?? {};

  return {
    ...props,
    borderControls: {
      elementBorderColor: valueOrFallback(borderControls.elementBorderColor, valueOrFallback(props.elementBorderColor, "")),
      elementBorderRadius: valueOrFallback(borderControls.elementBorderRadius, valueOrFallback(props.elementBorderRadius, 8)),
      elementBorderStyle: valueOrFallback(borderControls.elementBorderStyle, valueOrFallback(props.elementBorderStyle, "solid")),
      elementBorderWidth: valueOrFallback(borderControls.elementBorderWidth, valueOrFallback(props.elementBorderWidth, 1)),
      sectionBorderColor: valueOrFallback(borderControls.sectionBorderColor, valueOrFallback(props.sectionBorderColor, "")),
      sectionBorderRadius: valueOrFallback(borderControls.sectionBorderRadius, valueOrFallback(props.sectionBorderRadius, 0)),
      sectionBorderStyle: valueOrFallback(borderControls.sectionBorderStyle, valueOrFallback(props.sectionBorderStyle, "none")),
      sectionBorderWidth: valueOrFallback(borderControls.sectionBorderWidth, valueOrFallback(props.sectionBorderWidth, 0)),
    },
    colorControls: {
      accentColor: valueOrFallback(colorControls.accentColor, valueOrFallback(props.accentColor, "#8bd3ff")),
      backgroundColor: valueOrFallback(colorControls.backgroundColor, valueOrFallback(props.backgroundColor, "")),
      surfaceColor: valueOrFallback(colorControls.surfaceColor, valueOrFallback(props.surfaceColor, "")),
      textColor: valueOrFallback(colorControls.textColor, valueOrFallback(props.textColor, "")),
    },
    effectControls: {
      effect: valueOrFallback(effectControls.effect, valueOrFallback(props.effect, "none")),
      opacity: valueOrFallback(effectControls.opacity, valueOrFallback(props.opacity, 1)),
      scrollAnimation: valueOrFallback(effectControls.scrollAnimation, valueOrFallback(props.scrollAnimation, "none")),
      sectionShadow: valueOrFallback(effectControls.sectionShadow, valueOrFallback(props.sectionShadow, "none")),
    },
    hoverControls: {
      hoverBackgroundColor: valueOrFallback(hoverControls.hoverBackgroundColor, valueOrFallback(props.hoverBackgroundColor, "")),
      hoverBorderColor: valueOrFallback(hoverControls.hoverBorderColor, valueOrFallback(props.hoverBorderColor, "")),
      hoverEffect: valueOrFallback(hoverControls.hoverEffect, valueOrFallback(props.hoverEffect, "none")),
      hoverScaleAmount: valueOrFallback(hoverControls.hoverScaleAmount, valueOrFallback(props.hoverScaleAmount, 2)),
      hoverScaleMode: valueOrFallback(hoverControls.hoverScaleMode, valueOrFallback(props.hoverScaleMode, "enlarge")),
      hoverTextColor: valueOrFallback(hoverControls.hoverTextColor, valueOrFallback(props.hoverTextColor, "")),
    },
    spacingControls: {
      elementGap: valueOrFallback(spacingControls.elementGap, valueOrFallback(props.elementGap, 1)),
      elementPadding: valueOrFallback(spacingControls.elementPadding, valueOrFallback(props.elementPadding, 1.15)),
      sectionPaddingBottom: valueOrFallback(spacingControls.sectionPaddingBottom, valueOrFallback(props.sectionPaddingBottom, 0)),
      sectionPaddingTop: valueOrFallback(spacingControls.sectionPaddingTop, valueOrFallback(props.sectionPaddingTop, 0)),
      sectionPaddingX: valueOrFallback(spacingControls.sectionPaddingX, valueOrFallback(props.sectionPaddingX, 0)),
      sectionWidth: valueOrFallback(spacingControls.sectionWidth, valueOrFallback(props.sectionWidth, "default")),
    },
    typographyControls: {
      bodySize: valueOrFallback(typographyControls.bodySize, valueOrFallback(props.bodySize, 1)),
      eyebrowSize: valueOrFallback(typographyControls.eyebrowSize, valueOrFallback(props.eyebrowSize, 0.76)),
      fontFamily: valueOrFallback(typographyControls.fontFamily, valueOrFallback(props.fontFamily, "display")),
      fontWeight: valueOrFallback(typographyControls.fontWeight, valueOrFallback(props.fontWeight, "heavy")),
      headingSize: valueOrFallback(typographyControls.headingSize, valueOrFallback(props.headingSize, 3.2)),
      lineHeight: valueOrFallback(typographyControls.lineHeight, valueOrFallback(props.lineHeight, 1.7)),
      subheadingSize: valueOrFallback(typographyControls.subheadingSize, valueOrFallback(props.subheadingSize, 1.12)),
      textAlign: valueOrFallback(typographyControls.textAlign, valueOrFallback(props.textAlign, "left")),
    },
  } as BuilderAdvancedStyle;
}

function rootProps(page: PageLike): BuilderRootProps {
  return {
    backgroundColor: "#ffffff",
    fontFamily: "sans",
    pagePaddingBottom: 0,
    pagePaddingTop: 0,
    pageTitle: asString(page.title, "Andersen EV Help Centre page"),
    sectionSpacing: "normal",
    themePreset: "andersenEV",
  };
}

export function normalizeBuilderData(value: unknown): BuilderData | null {
  if (!isRecord(value) || !Array.isArray(value.content) || !isRecord(value.root)) {
    return null;
  }

  const normalizeContent = (content: unknown): BuilderData["content"] =>
    asArray(content)
      .map((item) => {
        if (!isRecord(item.props)) {
          return item;
        }

        const props = groupedDesignProps(item.props) as UnknownRecord;

        if (Array.isArray(props.content)) {
          props.content = normalizeContent(props.content);
        }

        return {
          ...item,
          props,
        };
      }) as BuilderData["content"];

  const zones = isRecord(value.zones)
    ? Object.fromEntries(Object.entries(value.zones).map(([zone, content]) => [zone, normalizeContent(content)]))
    : {};

  return {
    content: normalizeContent(value.content),
    root: value.root as BuilderData["root"],
    zones,
  };
}

export function pageToBuilderData(page: PageLike): BuilderData {
  const existingBuilderData = normalizeBuilderData(page.builderData);

  if (existingBuilderData) {
    return existingBuilderData;
  }

  return {
    content: [],
    root: {
      props: rootProps(page),
    },
    zones: {},
  };
}
