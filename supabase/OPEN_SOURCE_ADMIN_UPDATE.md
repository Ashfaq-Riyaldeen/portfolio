# Contribution refresh and admin session rollout

Keep the feature pull request unmerged until these prerequisites are complete.
Never put credentials or the actual admin address in committed files or PR text.

## Server configuration

Set these server-only variables in local environment settings and in Vercel
for both Preview and Production:

- `ADMIN_BASE_PATH`: the entry path recorded in the ignored local access note.
- `ADMIN_USER_ID`: the existing owner's UUID from Supabase Authentication → Users.
- `SUPABASE_SERVICE_ROLE_KEY`: the project's server-only service-role key.

Keep public signup disabled. Never prefix these names with `NEXT_PUBLIC_`.
The service-role key is used only to maintain session records; ordinary content
operations continue to use the owner's authenticated client and database policies.
Missing configuration hides admin with a 404 while public pages remain available.

The access note is `.portfolio-private/admin-access.md`. That directory is
excluded from Git and Vercel CLI uploads. Its real contents are not part of this PR.
The running server still needs its base path as an environment setting.

## Database preparation

In the authenticated Supabase SQL Editor, apply these files in order:

1. `migrations/20261213_open_source_evidence.sql`
2. `migrations/20261213_admin_sessions.sql`

The first transaction snapshots and refreshes only Facepalm and JVM-MCP, preserving
publication settings, placement and the third project. Its revision guard protects
later admin edits on reruns. Do not rerun the older open-source/content generators.

The second migration adds a private-to-clients session table and restrictive
policies for authenticated content and storage access. Existing sessions lose
admin permissions immediately and must sign in again after the new code deploys.
Public anonymous content and contact submission remain available. Keep your SQL
Editor session available during the rollout so configuration mistakes can be fixed.
Do not apply the security migration substantially ahead of the deployment if you
still need to use the old admin panel.

## Verify before merging

Use the feature preview to confirm owner login, navigation, saving, uploading,
logout and expiry after 15 minutes of inactivity. A normal fresh browser session
must ask for the password. Activity in another admin tab should keep the shared
session active. Background auth refresh must not extend inactivity.

The browser controls password-manager autofill and whether session restoration
restores session cookies. Remove any old saved password using your browser settings
if you want manual entry. The application never stores your password.

Then merge through the PR and verify production. Confirm the legacy admin URL is
404, both updated contribution pages display their new evidence, and the card
GitHub buttons show only the owner's merged PRs.

## Isolated validation

Run `npm run test:content` and `npm run test:admin-session`.
`npm run test:admin-session:migration` uses the optional PGlite engine, like the
existing migration tests. Set `PGLITE_MODULE` to its installed entry point when
using a separate local installation. These tests perform no production writes.

If deployment has to be reverted, keep the new session policies in place while
fixing configuration or code. Do not remove the policies merely to restore the
old persistent-session login, since that would restore the old access behavior.
