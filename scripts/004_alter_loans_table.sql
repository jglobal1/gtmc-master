-- Add new fields to loans table for updated application form
ALTER TABLE public.loans ADD COLUMN IF NOT EXISTS installments INTEGER;
ALTER TABLE public.loans ADD COLUMN IF NOT EXISTS guarantor_1 TEXT;
ALTER TABLE public.loans ADD COLUMN IF NOT EXISTS guarantor_2 TEXT;

-- Optional: Drop the amount column if it's no longer needed
-- ALTER TABLE public.loans DROP COLUMN IF EXISTS amount;
-- Note: Keeping 'amount' column for now - can be removed if not needed
