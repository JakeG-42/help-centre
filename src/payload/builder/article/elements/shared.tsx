import { isValidElement, type CSSProperties, type ReactNode } from "react";
import type { CustomFieldRender } from "@puckeditor/core";

import type { ArticleAlign, ArticleBuilderConfig, ArticleBuilderMetadata, ArticleComponents, ArticleElementBackground, ArticleWidth } from "../types";

const colourSwatches = ["#111613", "#032536", "#355b45", "#ffffff", "#f6faf4", "#dfe5da", "#b7791f", "#2f855a", "#2271b1"] as const;

export const articleElementComponents = [
  "ArticleHeading",
  "ArticleText",
  "ArticleImage",
  "ArticleVideo",
  "ArticleButton",
  "ArticleDivider",
  "ArticleIcon",
  "ArticleImageBox",
  "ArticleGallery",
  "ArticleAccordion",
  "ArticleColumns",
  "ArticleCallout",
  "ArticleChecklist",
  "ArticleSteps",
] satisfies (keyof ArticleComponents)[];

export const nestedArticleComponents = articleElementComponents.filter((component) => component !== "ArticleColumns");

export const backgroundPaddingOptions = [
  { label: "None", value: "none" },
  { label: "Compact", value: "compact" },
  { label: "Comfortable", value: "comfortable" },
  { label: "Spacious", value: "spacious" },
] as const;

export const backgroundRadiusOptions = [
  { label: "None", value: "none" },
  { label: "Small", value: "small" },
  { label: "Medium", value: "medium" },
] as const;

export type ArticleComponentConfig<Name extends keyof ArticleComponents> = NonNullable<ArticleBuilderConfig["components"]>[Name];

export const alignOptions = [
  { label: "Left", value: "left" },
  { label: "Center", value: "center" },
  { label: "Right", value: "right" },
] as const;

export const widthOptions = [
  { label: "Article width", value: "default" },
  { label: "Narrow", value: "narrow" },
  { label: "Full width", value: "full" },
] as const;

export const imageAspectOptions = [
  { label: "Natural", value: "auto" },
  { label: "Wide screenshot", value: "wide" },
  { label: "Landscape", value: "landscape" },
  { label: "Square", value: "square" },
] as const;

export const videoAspectOptions = [
  { label: "Widescreen", value: "wide" },
  { label: "Standard", value: "standard" },
  { label: "Square", value: "square" },
] as const;

export const spacingOptions = [
  { label: "None", value: "none" },
  { label: "Tight", value: "tight" },
  { label: "Normal", value: "normal" },
  { label: "Large", value: "large" },
] as const;

export function textValue(value: unknown, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

function normaliseHexColour(value: string | undefined, fallback: string) {
  const colour = textValue(value).trim();

  if (/^#[0-9a-f]{6}$/i.test(colour)) {
    return colour;
  }

  if (/^#[0-9a-f]{3}$/i.test(colour)) {
    const [, red, green, blue] = colour;

    return `#${red}${red}${green}${green}${blue}${blue}`;
  }

  return fallback;
}

export function colourPickerField(label: string, placeholder = "#355b45") {
  const render: CustomFieldRender<string | undefined> = ({ field, id, onChange, readOnly, value }) => {
    const text = textValue(value);
    const pickerValue = normaliseHexColour(text, placeholder);

    return (
      <div className="article-colour-field" role="group" aria-labelledby={`${id}-label`}>
        <span id={`${id}-label`} className="article-colour-field-label">
          {field.label}
        </span>
        <div className="article-colour-field-control">
          <input
            aria-label={`${field.label} picker`}
            className="article-colour-field-picker"
            disabled={readOnly}
            onChange={(event) => onChange(event.currentTarget.value)}
            type="color"
            value={pickerValue}
          />
          <input
            aria-label={`${field.label} value`}
            className="article-colour-field-input"
            disabled={readOnly}
            id={id}
            onChange={(event) => onChange(event.currentTarget.value || undefined)}
            placeholder={placeholder}
            type="text"
            value={text}
          />
          <button className="article-colour-field-clear" disabled={readOnly || !text} onClick={() => onChange(undefined)} type="button">
            Clear
          </button>
        </div>
        <div className="article-colour-field-swatches" aria-label={`${field.label} quick colours`}>
          {colourSwatches.map((colour) => (
            <button
              aria-label={`Use ${colour}`}
              className="article-colour-field-swatch"
              disabled={readOnly}
              key={colour}
              onClick={() => onChange(colour)}
              style={{ "--article-colour-swatch": colour } as CSSProperties}
              title={colour}
              type="button"
            />
          ))}
        </div>
      </div>
    );
  };

  return {
    label,
    render,
    type: "custom",
  } as const;
}

export function elementBackgroundDefaults(): ArticleElementBackground {
  return {
    backgroundBorderColor: "",
    backgroundColor: "",
    backgroundPadding: "none",
    backgroundRadius: "medium",
  };
}

export function elementBackgroundFields(backgroundLabel = "Element background") {
  return {
    backgroundColor: colourPickerField(backgroundLabel, "#ffffff"),
    backgroundBorderColor: colourPickerField("Background border", "#dfe5da"),
    backgroundPadding: {
      label: "Background padding",
      options: backgroundPaddingOptions,
      type: "select",
    },
    backgroundRadius: {
      label: "Background corners",
      options: backgroundRadiusOptions,
      type: "select",
    },
  } as const;
}

export function elementBackgroundClass(props: ArticleElementBackground) {
  return [
    "article-element-bg",
    textValue(props.backgroundColor) ? "article-element-bg-has-fill" : "",
    textValue(props.backgroundBorderColor) ? "article-element-bg-has-border" : "",
    `article-element-bg-padding-${props.backgroundPadding ?? "none"}`,
    `article-element-bg-radius-${props.backgroundRadius ?? "medium"}`,
  ]
    .filter(Boolean)
    .join(" ");
}

export function elementBackgroundStyle(props: ArticleElementBackground): CSSProperties {
  return {
    "--article-element-bg": textValue(props.backgroundColor) || undefined,
    "--article-element-bg-border": textValue(props.backgroundBorderColor) || undefined,
  } as CSSProperties;
}

export function inlineValue(value: unknown): ReactNode | null {
  return isValidElement(value) ? value : null;
}

function metadataValue(metadata: unknown): ArticleBuilderMetadata {
  return typeof metadata === "object" && metadata !== null ? (metadata as ArticleBuilderMetadata) : {};
}

function getInternalLinkBasePath(metadata: unknown) {
  const basePath = metadataValue(metadata).internalLinkBasePath;

  return typeof basePath === "string" ? basePath.replace(/\/+$/, "") : "";
}

export function previewHref(url: string | undefined, metadata: unknown) {
  const href = textValue(url).trim();

  if (!href) {
    return "";
  }

  if (href.startsWith("#") || href.startsWith("//") || /^[a-z][a-z0-9+.-]*:/i.test(href)) {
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

  return href.startsWith("/") ? `${basePath}${href}` : href;
}

export function arrayValue<T>(value: T[] | unknown): T[] {
  return Array.isArray(value) ? value : [];
}

export function renderTextBody(body: unknown, editing = false) {
  const inline = inlineValue(body);

  if (inline) {
    return inline;
  }

  const chunks = textValue(body)
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((chunk) => chunk.trim())
    .filter(Boolean);

  if (!chunks.length) {
    return editing ? <p className="article-builder-empty-text">Write article text here.</p> : null;
  }

  return chunks.map((chunk, index) => {
    const lines = chunk
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    const isList = lines.length > 0 && lines.every((line) => line.startsWith("- "));

    if (isList) {
      return (
        <ul key={`${chunk.slice(0, 16)}-${index}`}>
          {lines.map((line) => (
            <li key={line}>{line.replace(/^- /, "")}</li>
          ))}
        </ul>
      );
    }

    if (lines.length > 1) {
      return lines.map((line, lineIndex) => <p key={`${line.slice(0, 16)}-${index}-${lineIndex}`}>{line}</p>);
    }

    return <p key={`${chunk.slice(0, 16)}-${index}`}>{lines[0] ?? chunk}</p>;
  });
}

export function alignClass(align: ArticleAlign | undefined) {
  return `article-align-${align ?? "left"}`;
}

export function imageClass(width: ArticleWidth | undefined, extra = "") {
  return ["article-element", "article-image", `article-width-${width ?? "default"}`, extra].filter(Boolean).join(" ");
}

export function mediaImage({ alt, className, url }: { alt?: string; className?: string; url?: string }) {
  if (!textValue(url)) {
    return <div className="article-media-empty">Image</div>;
  }

  // eslint-disable-next-line @next/next/no-img-element -- Article images are editor-managed URLs, usually S3/CDN assets.
  return <img alt={textValue(alt)} className={className} src={textValue(url)} />;
}
