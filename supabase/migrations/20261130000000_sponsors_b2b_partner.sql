/*
# Sponsors table: support B2B in-kind partnerships

- Allow tier 'B2B' next to 'Gold', 'Silver', 'Bronze'.
- Allow amount_eur to be 0 for in-kind partnerships.
*/

ALTER TABLE public.sponsors
  DROP CONSTRAINT IF EXISTS sponsors_tier_check,
  ADD CONSTRAINT sponsors_tier_check
    CHECK (tier IN ('Gold', 'Silver', 'Bronze', 'B2B'));

ALTER TABLE public.sponsors
  DROP CONSTRAINT IF EXISTS sponsors_amount_eur_check,
  ADD CONSTRAINT sponsors_amount_eur_check
    CHECK (amount_eur >= 0 AND amount_eur <= 100000);
