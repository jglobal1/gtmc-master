-- Seed demo data for testing

-- Fixed INSERT statements by removing invalid ON CONFLICT syntax
-- Insert demo investment plans
INSERT INTO public.investment_plans (name, description, min_amount, expected_return, duration_months, status)
VALUES
  ('Growth Fund', 'Long-term investment for wealth growth', 50000, 12.5, 24, 'active'),
  ('Savings Plan', 'Safe and steady returns', 10000, 8.0, 12, 'active'),
  ('Premium Portfolio', 'High-risk, high-reward investment', 100000, 18.0, 36, 'active');

-- Insert demo system settings
INSERT INTO public.system_settings (key, value, description)
VALUES
  ('platform_name', 'GTMC', 'Platform name'),
  ('default_loan_rate', '5.0', 'Default interest rate for loans'),
  ('min_contribution', '1000', 'Minimum contribution amount'),
  ('withdrawal_min_years', '2', 'Minimum years in service for withdrawal');
