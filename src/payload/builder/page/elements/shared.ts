import type { ReactNode } from "react";
import type { BuilderComponents, BuilderConfig, BuilderHelpArticle, BuilderHelpCategory, BuilderMenu } from "../../types";

export type PageBlockConfig<Name extends keyof BuilderComponents> = NonNullable<BuilderConfig["components"]>[Name];
export type PageElementDependencies = {
  arrayValue: <T>(value: T[] | unknown) => T[];
  getCurrentHelpCategory: (metadata: Record<string, unknown>) => BuilderHelpCategory | null;
  getHelpArticles: (metadata: Record<string, unknown>) => BuilderHelpArticle[];
  getHelpCategories: (metadata: Record<string, unknown>) => BuilderHelpCategory[];
  getMenu: (metadata: Record<string, unknown>, handle: string | undefined) => BuilderMenu;
  getMenuOptions: (metadata: Record<string, unknown>) => { label: string; value: string }[];
  sampleHelpArticles: () => BuilderHelpArticle[];
  sampleHelpCategories: () => BuilderHelpCategory[];
  sampleHelpCategory: () => BuilderHelpCategory;
  inlineEditableValue: (value: unknown) => ReactNode | null;
  previewHref: (url: string | undefined, metadata: unknown) => string;
  textValue: (value: unknown, fallback?: string) => string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
};
export type PageElementFactory<Name extends keyof BuilderComponents> = (deps: PageElementDependencies) => PageBlockConfig<Name>;
