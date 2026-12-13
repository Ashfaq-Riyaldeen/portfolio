# Featured certificate update

Apply `migrations/20261213_featured_certifications.sql` in the authenticated
Supabase SQL Editor before merging the feature pull request. Local public keys
cannot execute this migration. It updates content using the existing schema.

1. Open the portfolio's Supabase project and its SQL Editor.
2. Paste and run the entire migration in one query.
3. Verify the first six records with:

   ```sql
   select title, issuer, credential_id, credential_url, sort_order
   from public.certifications order by sort_order, id limit 6;
   ```

   Expected order: LangGraph, TELUSKO Spring, OWASP API Security, Kafka,
   SQL (Intermediate), SLIIT AI/ML Stage 3.
4. Merge the pull request after its checks pass. Verify the deployed homepage
   after public content revalidation (up to 60 seconds).

The migration preserves existing dates and proof files, retains other certificate
records after the featured six, and captures the original rows in the private
`portfolio_maintenance.certification_refreshes.before_rows` snapshot. Duplicate
matches abort the transaction for review instead of guessing which record to edit.
Rerunning an applied revision does nothing, preserving subsequent admin changes.

The public section shows the first six saved certificates. Reorder certificates
in admin to change the featured selection later. All other certificates can be
reached through the homepage's LinkedIn link.

To regenerate the SQL from the curated local seed, run
`npm run certifications:prepare`. This command only writes the SQL file and
never changes the live database. The older content/admin refresh scripts are
historical; do not rerun them for this update.
