"use client";

import { blocksPlugin, outlinePlugin, Puck, type PuckAction, usePuck } from "@puckeditor/core";
import { ExternalLink, FilePlus2, Plus, X } from "lucide-react";
import { type FormEvent, type ReactNode, useState } from "react";

import { articleBuilderConfig } from "@/payload/builder/article/config";
import type { ArticleBuilderData } from "@/payload/builder/article/types";
import { applyDefaultBuilderRootProps } from "@/payload/builder/metadata";
import { builderConfig } from "@/payload/builder/puck-config";
import type { BuilderData, BuilderHelpArticle, BuilderHelpCategory, BuilderMenu } from "@/payload/builder/types";

type SaveState = "error" | "idle" | "saved" | "saving";

const ROOT_ZONE = "root:default-zone";

type VisualBuilderData = ArticleBuilderData | BuilderData;

const editorPlugins = [
  {
    ...blocksPlugin(),
    label: "Add blocks",
  },
  {
    ...outlinePlugin(),
    label: "Current page",
  },
];

type VisualBuilderClientProps = {
  builderData: VisualBuilderData;
  documentId: string;
  documentKind?: "helpArticle" | "page";
  headerPath: string;
  helpArticle?: BuilderHelpArticle | null;
  helpArticles?: BuilderHelpArticle[];
  helpCategories?: BuilderHelpCategory[];
  helpCategory?: BuilderHelpCategory | null;
  menus: BuilderMenu[];
  previewUrl: string;
  showNewPageButton?: boolean;
  title: string;
};

type HeaderActionsProps = {
  children?: ReactNode;
  creatingPage: boolean;
  documentKind: "helpArticle" | "page";
  dispatch: (action: PuckAction) => void;
  message: string;
  onOpenNewPage: () => void;
  previewUrl: string;
  saveState: SaveState;
  showNewPageButton: boolean;
  state: {
    data?: VisualBuilderData;
    indexes?: {
      zones?: Record<string, { contentIds?: unknown[] }>;
    };
  };
};

function normalizeSlug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function createStarterBuilderData(title: string): BuilderData {
  const builderData = {
    content: [
      {
        props: {
          body: "Use Add blocks to build this page, then select each section to customise its text, spacing, colours and effects.",
          eyebrow: "New page",
          heading: title,
          id: "starter-section",
          primaryLabel: "Add content",
          primaryUrl: "",
          secondaryLabel: "",
          secondaryUrl: "",
          variant: "panel",
        },
        type: "SectionBlock",
      },
    ],
    root: {
      props: {
        pagePaddingBottom: 0,
        pagePaddingTop: 0,
        pageTitle: title,
      },
    },
    zones: {},
  } as BuilderData;

  return applyDefaultBuilderRootProps(builderData);
}

function getCreatedPageId(value: unknown) {
  if (typeof value !== "object" || value === null) {
    return "";
  }

  const record = value as Record<string, unknown>;

  if (typeof record.id === "number" || typeof record.id === "string") {
    return String(record.id);
  }

  if (typeof record.doc === "object" && record.doc !== null) {
    const doc = record.doc as Record<string, unknown>;

    if (typeof doc.id === "number" || typeof doc.id === "string") {
      return String(doc.id);
    }
  }

  return "";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getRootContentLength(state: HeaderActionsProps["state"]) {
  const indexedContent = state.indexes?.zones?.[ROOT_ZONE]?.contentIds;

  if (Array.isArray(indexedContent)) {
    return indexedContent.length;
  }

  return Array.isArray(state.data?.content) ? state.data.content.length : 0;
}

function insertSection(dispatch: (action: PuckAction) => void, state: HeaderActionsProps["state"]) {
  dispatch({
    componentType: "SectionBlock",
    destinationIndex: getRootContentLength(state),
    destinationZone: ROOT_ZONE,
    type: "insert",
  });
}

function documentApiPath(kind: NonNullable<VisualBuilderClientProps["documentKind"]>, id: string) {
  return kind === "helpArticle" ? `/console-api/help-articles/${id}` : `/console-api/pages/${id}`;
}

function textFieldValue(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function articleDocumentFields(data: VisualBuilderData) {
  const content = Array.isArray(data.content) ? data.content : [];
  const layout = content.find((item) => isRecord(item) && item.type === "ArticleLayout");
  const props: Record<string, unknown> = isRecord(layout) && isRecord(layout.props) ? layout.props : {};
  const title = textFieldValue(props.title);
  const summary = textFieldValue(props.summary);

  return {
    ...(summary ? { summary } : {}),
    ...(title ? { title } : {}),
  };
}

function savePayload(kind: NonNullable<VisualBuilderClientProps["documentKind"]>, data: VisualBuilderData) {
  return {
    builderData: data,
    ...(kind === "helpArticle" ? articleDocumentFields(data) : {}),
  };
}

function renderHeaderActions({
  children,
  creatingPage,
  documentKind,
  dispatch,
  message,
  onOpenNewPage,
  previewUrl,
  saveState,
  showNewPageButton,
  state,
}: HeaderActionsProps) {
  return (
    <div className="visual-builder-actions">
      {showNewPageButton ? (
        <button className="visual-builder-action" disabled={creatingPage} onClick={onOpenNewPage} type="button">
          <FilePlus2 aria-hidden="true" size={15} />
          <span>New page</span>
        </button>
      ) : null}
      {documentKind === "helpArticle" ? null : (
        <button className="visual-builder-action primary" onClick={() => insertSection(dispatch, state)} type="button">
          <Plus aria-hidden="true" size={15} />
          <span>Add section</span>
        </button>
      )}
      <a className="visual-builder-action" href={previewUrl} rel="noreferrer" target="_blank">
        <ExternalLink aria-hidden="true" size={14} />
        <span>Preview</span>
      </a>
      {message ? <span className={`visual-builder-header-status ${saveState}`}>{message}</span> : null}
      {children}
    </div>
  );
}

export function VisualBuilderClient({
  builderData,
  documentId,
  documentKind = "page",
  headerPath,
  helpArticle,
  helpArticles = [],
  helpCategories = [],
  helpCategory,
  menus,
  previewUrl,
  showNewPageButton = true,
  title,
}: VisualBuilderClientProps) {
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const [message, setMessage] = useState("");
  const [activeBuilderData, setActiveBuilderData] = useState<VisualBuilderData>(() =>
    documentKind === "helpArticle" ? (builderData as ArticleBuilderData) : applyDefaultBuilderRootProps(builderData as BuilderData),
  );
  const [creatingPage, setCreatingPage] = useState(false);
  const [isNewPageOpen, setIsNewPageOpen] = useState(false);
  const [newPageSlug, setNewPageSlug] = useState("new-page");
  const [newPageTitle, setNewPageTitle] = useState("New page");
  const [slugWasEdited, setSlugWasEdited] = useState(false);

  function updateNewPageTitle(value: string) {
    setNewPageTitle(value);

    if (!slugWasEdited) {
      setNewPageSlug(normalizeSlug(value) || "new-page");
    }
  }

  async function createPage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextTitle = newPageTitle.trim() || "New page";
    const nextSlug = normalizeSlug(newPageSlug || nextTitle) || "new-page";
    const nextBuilderData = createStarterBuilderData(nextTitle);

    setCreatingPage(true);
    setSaveState("saving");
    setMessage("Creating new draft page...");

    const response = await fetch("/console-api/pages", {
      body: JSON.stringify({
        builderData: nextBuilderData,
        slug: nextSlug,
        status: "draft",
        summary: "",
        title: nextTitle,
      }),
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
    });

    if (!response.ok) {
      setCreatingPage(false);
      setSaveState("error");
      setMessage(`New page failed: ${await response.text()}`);
      return;
    }

    const createdPage = (await response.json().catch(() => null)) as unknown;
    const createdPageId = getCreatedPageId(createdPage);

    if (!createdPageId) {
      setCreatingPage(false);
      setSaveState("error");
      setMessage("New page was created, but the editor could not find its ID. Open Pages in Console to locate it.");
      return;
    }

    setMessage("New page created. Opening the visual editor...");
    window.location.assign(`/console/wysiwyg/${createdPageId}`);
  }

  async function save(data: VisualBuilderData) {
    setSaveState("saving");
    setMessage("Saving visual builder data...");

    const response = await fetch(documentApiPath(documentKind, documentId), {
      body: JSON.stringify(savePayload(documentKind, data)),
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
      },
      method: "PATCH",
    });

    if (!response.ok) {
      setSaveState("error");
      setMessage(`Save failed: ${await response.text()}`);
      return;
    }

    setActiveBuilderData(data);
    setSaveState("saved");
    setMessage("Saved to Payload. Refresh the site tab to see the published content update.");
  }

  function HeaderActionsOverride({ children }: { children?: ReactNode }) {
    const { appState, dispatch } = usePuck();

    return renderHeaderActions({
      children,
      creatingPage,
      documentKind,
      dispatch,
      message,
      onOpenNewPage: () => setIsNewPageOpen(true),
      previewUrl,
      saveState,
      showNewPageButton,
      state: appState as HeaderActionsProps["state"],
    });
  }

  return (
    <div className="visual-builder-view">
      {documentKind === "helpArticle" ? (
        <Puck
          config={articleBuilderConfig}
          data={activeBuilderData as ArticleBuilderData}
          headerPath={headerPath}
          headerTitle={title}
          height="calc(100vh - 2rem)"
          iframe={{
            enabled: true,
            waitForStyles: true,
          }}
          key={`${documentKind}-${documentId}`}
          metadata={{ helpArticle, helpArticles, helpCategories, helpCategory, menus }}
          onPublish={(data) => save(data)}
          overrides={{ headerActions: HeaderActionsOverride }}
          plugins={editorPlugins}
          ui={{ plugin: { current: "blocks" } }}
          viewports={[
            {
              height: "auto",
              label: "Desktop",
              width: 1440,
            },
            {
              height: "auto",
              label: "Tablet",
              width: 820,
            },
            {
              height: "auto",
              label: "Mobile",
              width: 390,
            },
          ]}
        />
      ) : (
        <Puck
          config={builderConfig}
          data={activeBuilderData as BuilderData}
          headerPath={headerPath}
          headerTitle={title}
          height="calc(100vh - 2rem)"
          iframe={{
            enabled: true,
            waitForStyles: true,
          }}
          key={`${documentKind}-${documentId}`}
          metadata={{ helpArticle, helpArticles, helpCategories, helpCategory, menus }}
          onPublish={(data) => save(data)}
          overrides={{ headerActions: HeaderActionsOverride }}
          plugins={editorPlugins}
          ui={{ plugin: { current: "outline" } }}
          viewports={[
            {
              height: "auto",
              label: "Desktop",
              width: 1440,
            },
            {
              height: "auto",
              label: "Tablet",
              width: 820,
            },
            {
              height: "auto",
              label: "Mobile",
              width: 390,
            },
          ]}
        />
      )}
      {isNewPageOpen ? (
        <div aria-labelledby="visual-builder-new-page-title" aria-modal="true" className="visual-builder-dialog" role="dialog">
          <form className="visual-builder-dialog-panel" onSubmit={createPage}>
            <div className="visual-builder-dialog-header">
              <div>
                <p>New page</p>
                <h2 id="visual-builder-new-page-title">Create a draft page</h2>
              </div>
              <button aria-label="Close new page dialog" onClick={() => setIsNewPageOpen(false)} type="button">
                <X aria-hidden="true" size={18} />
              </button>
            </div>
            <label>
              <span>Page title</span>
              <input autoFocus onChange={(event) => updateNewPageTitle(event.currentTarget.value)} required type="text" value={newPageTitle} />
            </label>
            <label>
              <span>Slug</span>
              <input
                onChange={(event) => {
                  setSlugWasEdited(true);
                  setNewPageSlug(normalizeSlug(event.currentTarget.value));
                }}
                required
                type="text"
                value={newPageSlug}
              />
            </label>
            <div className="visual-builder-dialog-actions">
              <button disabled={creatingPage} onClick={() => setIsNewPageOpen(false)} type="button">
                Cancel
              </button>
              <button disabled={creatingPage} type="submit">
                {creatingPage ? "Creating..." : "Create page"}
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  );
}
