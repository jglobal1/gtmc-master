-- Add fields to profiles for total loan limit
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS total_loan_limit DECIMAL(12, 2) DEFAULT 120000,
ADD COLUMN IF NOT EXISTS membership_date DATE,
ADD COLUMN IF NOT EXISTS contribution_target DECIMAL(12, 2) DEFAULT 0;

-- Add last_charge_date to investments for tracking when investment was last charged
ALTER TABLE public.investments
ADD COLUMN IF NOT EXISTS last_charge_date TIMESTAMP WITH TIME ZONE;

-- Add contribution months tracking
ALTER TABLE public.contributions
ADD COLUMN IF NOT EXISTS month_number INTEGER,
ADD COLUMN IF NOT EXISTS year INTEGER;
