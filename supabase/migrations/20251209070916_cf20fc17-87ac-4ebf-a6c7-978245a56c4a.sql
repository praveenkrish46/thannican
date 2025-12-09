-- Create advertiser_leads table
CREATE TABLE public.advertiser_leads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  company TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  estimated_budget TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create distributor_leads table
CREATE TABLE public.distributor_leads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  organization TEXT NOT NULL,
  email TEXT NOT NULL,
  event_date DATE,
  estimated_attendees TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on both tables
ALTER TABLE public.advertiser_leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.distributor_leads ENABLE ROW LEVEL SECURITY;

-- Create policies for public insert (lead forms don't require auth)
CREATE POLICY "Anyone can submit advertiser leads"
ON public.advertiser_leads
FOR INSERT
WITH CHECK (true);

CREATE POLICY "Anyone can submit distributor leads"
ON public.distributor_leads
FOR INSERT
WITH CHECK (true);

-- Create policies for reading leads (admin only - no public read)
-- For demo purposes, we'll allow authenticated users to read
CREATE POLICY "Authenticated users can view advertiser leads"
ON public.advertiser_leads
FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Authenticated users can view distributor leads"
ON public.distributor_leads
FOR SELECT
TO authenticated
USING (true);