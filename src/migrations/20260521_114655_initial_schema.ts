import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE SCHEMA IF NOT EXISTS "payload";
  CREATE TYPE "payload"."enum_help_categories_icon" AS ENUM('product', 'support', 'installation', 'howTo', 'troubleshooting', 'installers', 'setup');
  CREATE TYPE "payload"."enum_help_categories_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_help_articles_review_status" AS ENUM('ready', 'draft', 'needsConfirmation');
  CREATE TYPE "payload"."enum_help_articles_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_help_article_analytics_helpful_vote" AS ENUM('helpful', 'notHelpful');
  CREATE TYPE "payload"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_menus_items_dropdown_items_link_type" AS ENUM('page', 'url');
  CREATE TYPE "payload"."enum_menus_items_link_type" AS ENUM('page', 'url');
  CREATE TYPE "payload"."enum_console_users_role" AS ENUM('admin', 'editor');
  CREATE TABLE "payload"."help_categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"icon" "payload"."enum_help_categories_icon" DEFAULT 'support' NOT NULL,
  	"sort_order" numeric DEFAULT 100 NOT NULL,
  	"status" "payload"."enum_help_categories_status" DEFAULT 'draft' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."help_articles" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"category_id" integer NOT NULL,
  	"summary" varchar NOT NULL,
  	"body" varchar NOT NULL,
  	"source_url" varchar,
  	"review_status" "payload"."enum_help_articles_review_status" DEFAULT 'draft' NOT NULL,
  	"sort_order" numeric DEFAULT 100 NOT NULL,
  	"status" "payload"."enum_help_articles_status" DEFAULT 'draft' NOT NULL,
  	"builder_data" jsonb,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."help_article_analytics" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"article_path" varchar NOT NULL,
  	"article_title" varchar NOT NULL,
  	"category_slug" varchar NOT NULL,
  	"browser_id" varchar NOT NULL,
  	"views" numeric DEFAULT 0 NOT NULL,
  	"total_seconds" numeric DEFAULT 0 NOT NULL,
  	"helpful_vote" "payload"."enum_help_article_analytics_helpful_vote",
  	"last_viewed_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"summary" varchar,
  	"status" "payload"."enum_pages_status" DEFAULT 'draft' NOT NULL,
  	"builder_data" jsonb,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."menus_items_dropdown_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"link_type" "payload"."enum_menus_items_dropdown_items_link_type" DEFAULT 'url' NOT NULL,
  	"page_id" integer,
  	"url" varchar
  );
  
  CREATE TABLE "payload"."menus_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"link_type" "payload"."enum_menus_items_link_type" DEFAULT 'url' NOT NULL,
  	"page_id" integer,
  	"url" varchar
  );
  
  CREATE TABLE "payload"."menus" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"handle" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."console_users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "payload"."console_users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" "payload"."enum_console_users_role" DEFAULT 'editor' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload"."payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload"."payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"help_categories_id" integer,
  	"help_articles_id" integer,
  	"help_article_analytics_id" integer,
  	"pages_id" integer,
  	"menus_id" integer,
  	"console_users_id" integer
  );
  
  CREATE TABLE "payload"."payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"console_users_id" integer
  );
  
  CREATE TABLE "payload"."payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload"."help_articles" ADD CONSTRAINT "help_articles_category_id_help_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "payload"."help_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."menus_items_dropdown_items" ADD CONSTRAINT "menus_items_dropdown_items_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "payload"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."menus_items_dropdown_items" ADD CONSTRAINT "menus_items_dropdown_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."menus_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."menus_items" ADD CONSTRAINT "menus_items_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "payload"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."menus_items" ADD CONSTRAINT "menus_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."menus"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."console_users_sessions" ADD CONSTRAINT "console_users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."console_users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_help_categories_fk" FOREIGN KEY ("help_categories_id") REFERENCES "payload"."help_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_help_articles_fk" FOREIGN KEY ("help_articles_id") REFERENCES "payload"."help_articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_help_article_analytics_fk" FOREIGN KEY ("help_article_analytics_id") REFERENCES "payload"."help_article_analytics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_menus_fk" FOREIGN KEY ("menus_id") REFERENCES "payload"."menus"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_console_users_fk" FOREIGN KEY ("console_users_id") REFERENCES "payload"."console_users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_console_users_fk" FOREIGN KEY ("console_users_id") REFERENCES "payload"."console_users"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "help_categories_slug_idx" ON "payload"."help_categories" USING btree ("slug");
  CREATE INDEX "help_categories_status_idx" ON "payload"."help_categories" USING btree ("status");
  CREATE INDEX "help_categories_updated_at_idx" ON "payload"."help_categories" USING btree ("updated_at");
  CREATE INDEX "help_categories_created_at_idx" ON "payload"."help_categories" USING btree ("created_at");
  CREATE UNIQUE INDEX "help_articles_slug_idx" ON "payload"."help_articles" USING btree ("slug");
  CREATE INDEX "help_articles_category_idx" ON "payload"."help_articles" USING btree ("category_id");
  CREATE INDEX "help_articles_status_idx" ON "payload"."help_articles" USING btree ("status");
  CREATE INDEX "help_articles_updated_at_idx" ON "payload"."help_articles" USING btree ("updated_at");
  CREATE INDEX "help_articles_created_at_idx" ON "payload"."help_articles" USING btree ("created_at");
  CREATE INDEX "help_article_analytics_article_path_idx" ON "payload"."help_article_analytics" USING btree ("article_path");
  CREATE INDEX "help_article_analytics_category_slug_idx" ON "payload"."help_article_analytics" USING btree ("category_slug");
  CREATE INDEX "help_article_analytics_browser_id_idx" ON "payload"."help_article_analytics" USING btree ("browser_id");
  CREATE INDEX "help_article_analytics_updated_at_idx" ON "payload"."help_article_analytics" USING btree ("updated_at");
  CREATE INDEX "help_article_analytics_created_at_idx" ON "payload"."help_article_analytics" USING btree ("created_at");
  CREATE UNIQUE INDEX "articlePath_browserId_idx" ON "payload"."help_article_analytics" USING btree ("article_path","browser_id");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "payload"."pages" USING btree ("slug");
  CREATE INDEX "pages_status_idx" ON "payload"."pages" USING btree ("status");
  CREATE INDEX "pages_updated_at_idx" ON "payload"."pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "payload"."pages" USING btree ("created_at");
  CREATE INDEX "menus_items_dropdown_items_order_idx" ON "payload"."menus_items_dropdown_items" USING btree ("_order");
  CREATE INDEX "menus_items_dropdown_items_parent_id_idx" ON "payload"."menus_items_dropdown_items" USING btree ("_parent_id");
  CREATE INDEX "menus_items_dropdown_items_page_idx" ON "payload"."menus_items_dropdown_items" USING btree ("page_id");
  CREATE INDEX "menus_items_order_idx" ON "payload"."menus_items" USING btree ("_order");
  CREATE INDEX "menus_items_parent_id_idx" ON "payload"."menus_items" USING btree ("_parent_id");
  CREATE INDEX "menus_items_page_idx" ON "payload"."menus_items" USING btree ("page_id");
  CREATE UNIQUE INDEX "menus_handle_idx" ON "payload"."menus" USING btree ("handle");
  CREATE INDEX "menus_updated_at_idx" ON "payload"."menus" USING btree ("updated_at");
  CREATE INDEX "menus_created_at_idx" ON "payload"."menus" USING btree ("created_at");
  CREATE INDEX "console_users_sessions_order_idx" ON "payload"."console_users_sessions" USING btree ("_order");
  CREATE INDEX "console_users_sessions_parent_id_idx" ON "payload"."console_users_sessions" USING btree ("_parent_id");
  CREATE INDEX "console_users_updated_at_idx" ON "payload"."console_users" USING btree ("updated_at");
  CREATE INDEX "console_users_created_at_idx" ON "payload"."console_users" USING btree ("created_at");
  CREATE UNIQUE INDEX "console_users_email_idx" ON "payload"."console_users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload"."payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload"."payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload"."payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload"."payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload"."payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload"."payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload"."payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_help_categories_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("help_categories_id");
  CREATE INDEX "payload_locked_documents_rels_help_articles_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("help_articles_id");
  CREATE INDEX "payload_locked_documents_rels_help_article_analytics_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("help_article_analytics_id");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_menus_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("menus_id");
  CREATE INDEX "payload_locked_documents_rels_console_users_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("console_users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload"."payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload"."payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload"."payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload"."payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload"."payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload"."payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_console_users_id_idx" ON "payload"."payload_preferences_rels" USING btree ("console_users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload"."payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload"."payload_migrations" USING btree ("created_at");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "payload"."help_categories" CASCADE;
  DROP TABLE "payload"."help_articles" CASCADE;
  DROP TABLE "payload"."help_article_analytics" CASCADE;
  DROP TABLE "payload"."pages" CASCADE;
  DROP TABLE "payload"."menus_items_dropdown_items" CASCADE;
  DROP TABLE "payload"."menus_items" CASCADE;
  DROP TABLE "payload"."menus" CASCADE;
  DROP TABLE "payload"."console_users_sessions" CASCADE;
  DROP TABLE "payload"."console_users" CASCADE;
  DROP TABLE "payload"."payload_kv" CASCADE;
  DROP TABLE "payload"."payload_locked_documents" CASCADE;
  DROP TABLE "payload"."payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload"."payload_preferences" CASCADE;
  DROP TABLE "payload"."payload_preferences_rels" CASCADE;
  DROP TABLE "payload"."payload_migrations" CASCADE;
  DROP TYPE "payload"."enum_help_categories_icon";
  DROP TYPE "payload"."enum_help_categories_status";
  DROP TYPE "payload"."enum_help_articles_review_status";
  DROP TYPE "payload"."enum_help_articles_status";
  DROP TYPE "payload"."enum_help_article_analytics_helpful_vote";
  DROP TYPE "payload"."enum_pages_status";
  DROP TYPE "payload"."enum_menus_items_dropdown_items_link_type";
  DROP TYPE "payload"."enum_menus_items_link_type";
  DROP TYPE "payload"."enum_console_users_role";
  DROP SCHEMA IF EXISTS "payload" CASCADE;`)
}
