import { postgresAdapter } from "@payloadcms/db-postgres";
import { existsSync, readFileSync } from "fs";
import path from "path";
import { buildConfig } from "payload";
import { fileURLToPath } from "url";

import { ConsoleUsers } from "./src/payload/collections/ConsoleUsers.ts";
import { HelpArticleAnalytics } from "./src/payload/collections/HelpArticleAnalytics.ts";
import { HelpArticles } from "./src/payload/collections/HelpArticles.ts";
import { HelpCategories } from "./src/payload/collections/HelpCategories.ts";
import { Menus } from "./src/payload/collections/Menus.ts";
import { Pages } from "./src/payload/collections/Pages.ts";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

function getLocalEnv() {
  const envPath = path.resolve(dirname, ".env.local");

  if (!existsSync(envPath)) {
    return {};
  }

  return Object.fromEntries(
    readFileSync(envPath, "utf8")
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith("#"))
      .map((line) => {
        const separatorIndex = line.indexOf("=");

        if (separatorIndex === -1) {
          return null;
        }

        const key = line.slice(0, separatorIndex);
        let value = line.slice(separatorIndex + 1).trim();

        if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
          value = value.slice(1, -1);
        }

        return [key, value] as const;
      })
      .filter((entry): entry is readonly [string, string] => Boolean(entry)),
  );
}

const localEnv = getLocalEnv();

function getEnvValue(key: string) {
  return process.env[key] ?? localEnv[key];
}

function getPayloadDatabaseUrl() {
  const directConnection =
    getEnvValue("PAYLOAD_DATABASE_URL") ??
    getEnvValue("DATABASE_URL") ??
    getEnvValue("POSTGRES_URL") ??
    getEnvValue("DATABASE_URL_UNPOOLED") ??
    getEnvValue("POSTGRES_URL_NON_POOLING");

  if (directConnection) {
    return directConnection;
  }

  const preferredSuffixes = ["DATABASE_URL", "POSTGRES_URL", "DATABASE_URL_UNPOOLED", "POSTGRES_URL_NON_POOLING"];
  const envKeys = new Set([...Object.keys(localEnv), ...Object.keys(process.env)]);

  for (const suffix of preferredSuffixes) {
    const key = Array.from(envKeys).find((envKey) => envKey.endsWith(`_${suffix}`));
    const value = key ? getEnvValue(key) : undefined;

    if (value) {
      return value;
    }
  }

  return "";
}

function getPayloadSecret() {
  const configuredSecret =
    getEnvValue("PAYLOAD_SECRET") ??
    getEnvValue("ANDERSEN_HELP_CENTRE_ADMIN_SECRET") ??
    getEnvValue("AUTH_SECRET") ??
    getEnvValue("NEXTAUTH_SECRET");

  if (configuredSecret) {
    return configuredSecret;
  }

  return process.env.NODE_ENV === "production" ? "" : "local-development-payload-secret";
}

export default buildConfig({
  admin: {
    avatar: {
      Component: "/components/brand/ConsoleAccountControl#ConsoleAccountControl",
    },
    components: {
      beforeLogin: ["/components/brand/ConsoleBrand#ConsoleLoginIntro"],
      graphics: {
        Icon: "/components/brand/ConsoleBrand#PlatformConsoleIcon",
        Logo: "/components/brand/ConsoleBrand#PlatformConsoleLogo",
      },
      views: {
        wysiwyg: {
          Component: "/components/visual-builder/WysiwygPageView#WysiwygPageView",
          exact: true,
          meta: {
            title: "Visual Editor",
          },
          path: "/wysiwyg/:id",
        },
        wysiwygHelpArticle: {
          Component: "/components/visual-builder/WysiwygPageView#WysiwygPageView",
          exact: true,
          meta: {
            title: "Article Visual Editor",
          },
          path: "/wysiwyg/help-articles/:id",
        },
      },
    },
    importMap: {
      baseDir: path.resolve(dirname, "src/app/(payload)"),
      importMapFile: path.resolve(dirname, "src/app/(payload)/console/importMap.js"),
    },
    meta: {
      titleSuffix: "- Andersen Console",
    },
    user: ConsoleUsers.slug,
  },
  collections: [
    HelpCategories,
    HelpArticles,
    HelpArticleAnalytics,
    Pages,
    Menus,
    ConsoleUsers,
  ],
  db: postgresAdapter({
    pool: {
      connectionString: getPayloadDatabaseUrl(),
    },
    push: false,
    schemaName: process.env.PAYLOAD_DATABASE_SCHEMA ?? "payload",
  }),
  graphQL: {
    disable: true,
  },
  routes: {
    admin: "/console",
    api: "/console-api",
    graphQL: "/console-api/graphql",
    graphQLPlayground: "/console-api/graphql-playground",
  },
  secret: getPayloadSecret(),
  serverURL: process.env.NEXT_PUBLIC_SITE_URL,
  typescript: {
    outputFile: path.resolve(dirname, "src/payload-types.ts"),
  },
});
