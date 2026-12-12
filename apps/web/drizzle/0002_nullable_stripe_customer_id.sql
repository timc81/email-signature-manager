-- Make subscriptions.stripe_customer_id nullable.
--
-- Free-plan subscriptions are created at signup (create-user-org.ts) before any
-- Stripe customer exists, so the NOT NULL constraint caused the subscription
-- insert to fail for every free signup with Postgres error 23502
-- ("null value in column stripe_customer_id violates not-null constraint").
-- The failure was swallowed as non-fatal, leaving new free orgs with no
-- subscription row.
ALTER TABLE "subscriptions" ALTER COLUMN "stripe_customer_id" DROP NOT NULL;

-- Backfill: create the missing free/active subscription row for any org that
-- ended up without one while the constraint was in place. Orgs that already
-- have a subscription (including paying orgs with a stripe_customer_id) are
-- left untouched. subscriptions.organization_id is UNIQUE, so this is safe to
-- re-run.
INSERT INTO "subscriptions" (organization_id, plan, status, created_at, updated_at)
SELECT o.id, 'free', 'active', now(), now()
FROM "organizations" o
LEFT JOIN "subscriptions" s ON s.organization_id = o.id
WHERE s.id IS NULL;
