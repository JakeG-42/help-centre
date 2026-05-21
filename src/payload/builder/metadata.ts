import type { Payload } from "payload";

import type { BuilderData, BuilderMenu, BuilderMenuItem, BuilderRootProps } from "./types";

type LinkLike = {
  children?: unknown;
  dropdownItems?: unknown;
  label?: unknown;
  linkType?: unknown;
  page?: unknown;
  url?: unknown;
};

type UnknownRecord = Record<string, unknown>;

export const defaultBuilderRootProps: Partial<BuilderRootProps> = {
  accentColor: "#355b45",
  backgroundColor: "#ffffff",
  fontFamily: "sans",
  pagePaddingBottom: 0,
  pagePaddingTop: 0,
  sectionSpacing: "normal",
  surfaceColor: "255, 255, 255",
  surfaceOpacity: 0.95,
  textColor: "#161b18",
  themePreset: "andersenEV",
};

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asString(value: unknown, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

function relationDoc(value: unknown): UnknownRecord | null {
  return isRecord(value) ? value : null;
}

function pageUrl(value: unknown) {
  const page = relationDoc(value);
  const slug = asString(page?.slug);

  if (!slug) {
    return "";
  }

  return slug === "home" ? "/" : `/${slug}`;
}

function linkUrl(link: LinkLike) {
  const type = asString(link.linkType, "url");
  const customUrl = typeof link.url === "string" ? link.url.trim() : "";
  const managedPageUrl = pageUrl(link.page);

  if (type === "page") {
    return managedPageUrl || customUrl;
  }

  return customUrl || managedPageUrl;
}

function normalizeMenuItems(items: unknown): BuilderMenuItem[] {
  if (!Array.isArray(items)) {
    return [];
  }

  return items
    .map((item): BuilderMenuItem | null => {
      if (typeof item !== "object" || item === null) {
        return null;
      }

      const link = item as LinkLike;
      const label = typeof link.label === "string" ? link.label.trim() : "";
      const url = linkUrl(link);
      const children = [
        ...normalizeMenuItems(link.children),
        ...normalizeMenuItems(link.dropdownItems),
        ...parseDropdownItems(link.dropdownItems),
      ];

      return label && url ? { children: children.length ? children : undefined, label, url } : null;
    })
    .filter((item): item is BuilderMenuItem => Boolean(item));
}

function parseDropdownItems(value: unknown): BuilderMenuItem[] {
  if (typeof value !== "string") {
    return [];
  }

  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line): BuilderMenuItem | null => {
      const [rawLabel, rawUrl] = line.split("|").map((part) => part.trim());

      if (!rawLabel) {
        return null;
      }

      return {
        label: rawLabel,
        url: rawUrl || "#",
      };
    })
    .filter((item): item is BuilderMenuItem => Boolean(item));
}

function normalizeHandle(value: unknown, fallback: string) {
  if (typeof value !== "string") {
    return fallback;
  }

  const handle = value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  return handle || fallback;
}

function uniqueMenus(menus: BuilderMenu[]) {
  const byHandle = new Map<string, BuilderMenu>();

  for (const menu of menus) {
    const existing = byHandle.get(menu.handle);

    if (!existing || (!existing.items.length && menu.items.length)) {
      byHandle.set(menu.handle, menu);
    }
  }

  return Array.from(byHandle.values());
}

export function applyDefaultBuilderRootProps(data: BuilderData) {
  const existingRootProps = isRecord(data.root?.props) ? data.root.props : {};

  return {
    ...data,
    root: {
      ...data.root,
      props: {
        ...defaultBuilderRootProps,
        ...existingRootProps,
        pageTitle: asString(
          existingRootProps.pageTitle,
          asString(defaultBuilderRootProps.pageTitle, "Andersen EV Help Centre page"),
        ),
      },
    },
  } as BuilderData;
}

export async function getBuilderMenus(payload: Payload): Promise<BuilderMenu[]> {
  const menus: BuilderMenu[] = [];

  try {
    const result = await payload.find({
      collection: "menus",
      depth: 1,
      limit: 50,
      sort: "name",
    });

    for (const menu of result.docs) {
      menus.push({
        handle: normalizeHandle(menu.handle, String(menu.id)),
        items: normalizeMenuItems(menu.items),
        title: menu.name || menu.handle || "Menu",
      });
    }
  } catch (error) {
    console.error("Unable to load custom Payload menus.", error);
  }

  return uniqueMenus(menus).length
    ? uniqueMenus(menus)
    : [
        {
          handle: "primary",
          items: [],
          title: "Primary navigation",
        },
      ];
}
