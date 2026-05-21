# Site Functions

## Routes

- `/`: public Help Centre site, rendered from Payload page data and Puck builder data.
- `/help-centre`: Help Centre landing page.
- `/help-centre/[category]`: category article list.
- `/help-centre/articles/[category]/[article]`: article detail page.
- `/console`: Payload CMS console.
- `/console/wysiwyg/:id`: visual editor for console-managed pages.
- `/console-api`: Payload REST API.

## Payload Content

- Pages manage slugs, SEO and Puck `builderData`.
- Help Categories and Help Articles manage Help Centre content.
- Menus manage editable navigation data for the Andersen header and footer.
- Article analytics stores anonymous article feedback and usage events.
- Console Users manage access to the Payload console.

## Storage

- Payload data uses the configured Postgres database and the `payload` schema.
- Images and downloadable files should be hosted externally and referenced by URL in page-builder content.

## Help Centre

- Help articles and categories provide the customer support content.
- Article feedback and anonymous analytics help identify where content should be improved.
- Electrical/install/hardware safety content should stay customer-safe and avoid giving wiring or internal charger instructions.
