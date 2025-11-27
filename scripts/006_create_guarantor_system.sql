-- Create Guarantors table for managing guarantor relationships
CREATE TABLE IF NOT EXISTS public.guarantors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  guarantor_user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  status TEXT DEFAULT 'active', -- 'active', 'pending_verification', 'rejected', 'revoked'
  approved_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, guarantor_user_id)
);

-- Create Guarantor Requests table for tracking guarantee requests
CREATE TABLE IF NOT EXISTS public.guarantor_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  guarantor_user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  reason TEXT,
  amount_needed DECIMAL(12, 2),
  status TEXT DEFAULT 'pending', -- 'pending', 'accepted', 'rejected'
  responded_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.guarantors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guarantor_requests ENABLE ROW LEVEL SECURITY;

-- RLS Policies for guarantors
CREATE POLICY "Users can view their guarantors" ON public.guarantors FOR SELECT USING (
  auth.uid() = user_id OR auth.uid() = guarantor_user_id
);
CREATE POLICY "Users can create guarantor relationships" ON public.guarantors FOR INSERT WITH CHECK (
  auth.uid() = user_id
);
CREATE POLICY "Admins can view all guarantors" ON public.guarantors FOR SELECT USING (
  auth.uid() IN (SELECT id FROM public.profiles WHERE role = 'admin')
);

-- RLS Policies for guarantor requests
CREATE POLICY "Users can view their guarantor requests" ON public.guarantor_requests FOR SELECT USING (
  auth.uid() = user_id OR auth.uid() = guarantor_user_id
);
CREATE POLICY "Users can create requests" ON public.guarantor_requests FOR INSERT WITH CHECK (
  auth.uid() = user_id
);
CREATE POLICY "Users can update their requests" ON public.guarantor_requests FOR UPDATE USING (
  auth.uid() = guarantor_user_id
);
CREATE POLICY "Admins can view all requests" ON public.guarantor_requests FOR SELECT USING (
  auth.uid() IN (SELECT id FROM public.profiles WHERE role = 'admin')
);
