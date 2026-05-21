# Launch Checklist

## Environment

- Set `NEXT_PUBLIC_SITE_URL` to the final Help Centre domain.
- Set a strong `PAYLOAD_SECRET`.
- Set the production Postgres connection string.
- Set `PAYLOAD_DATABASE_SCHEMA=payload` if the database uses the Payload schema.
- Link the official Vercel project to the official source repository.

## Console

- Create the first Payload console user.
- Confirm user roles and access expectations.
- Confirm `/console` is protected as intended.

## Content

- Confirm pages, menus, help categories and help articles are approved.
- Confirm customer-facing support copy is safe and does not promise warranty approval, refunds, replacements or engineer visits.
- Confirm navigation links route to the correct Andersen EV or Help Centre URLs.

## Verification

- Run `npm run lint`.
- Run `npm run build`.
- Check `/`, `/help-centre`, article routes and `/console`.
