-- Create campaigns table
CREATE TABLE public.campaigns (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT,
  target_amount DECIMAL(20, 6) DEFAULT 0,
  current_amount DECIMAL(20, 6) DEFAULT 0,
  wallet_address TEXT NOT NULL,
  creator_address TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create donations table
CREATE TABLE public.donations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  campaign_id UUID NOT NULL REFERENCES public.campaigns(id) ON DELETE CASCADE,
  donor_address TEXT NOT NULL,
  amount DECIMAL(20, 6) NOT NULL,
  chain_id INTEGER NOT NULL,
  chain_name TEXT NOT NULL,
  tx_hash TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.donations ENABLE ROW LEVEL SECURITY;

-- Create policies for campaigns (public read, anyone can create)
CREATE POLICY "Campaigns are viewable by everyone"
ON public.campaigns FOR SELECT
USING (true);

CREATE POLICY "Anyone can create campaigns"
ON public.campaigns FOR INSERT
WITH CHECK (true);

CREATE POLICY "Campaign creators can update their campaigns"
ON public.campaigns FOR UPDATE
USING (true);

-- Create policies for donations (public read, anyone can donate)
CREATE POLICY "Donations are viewable by everyone"
ON public.donations FOR SELECT
USING (true);

CREATE POLICY "Anyone can create donations"
ON public.donations FOR INSERT
WITH CHECK (true);

-- Create indexes for better query performance
CREATE INDEX idx_campaigns_created_at ON public.campaigns(created_at DESC);
CREATE INDEX idx_donations_campaign_id ON public.donations(campaign_id);
CREATE INDEX idx_donations_created_at ON public.donations(created_at DESC);

-- Create function to update campaign amount
CREATE OR REPLACE FUNCTION public.update_campaign_amount()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.campaigns
  SET current_amount = (
    SELECT COALESCE(SUM(amount), 0)
    FROM public.donations
    WHERE campaign_id = NEW.campaign_id
  ),
  updated_at = now()
  WHERE id = NEW.campaign_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger to automatically update campaign amount on new donation
CREATE TRIGGER update_campaign_amount_trigger
AFTER INSERT ON public.donations
FOR EACH ROW
EXECUTE FUNCTION public.update_campaign_amount();

-- Enable realtime for both tables
ALTER PUBLICATION supabase_realtime ADD TABLE public.campaigns;
ALTER PUBLICATION supabase_realtime ADD TABLE public.donations;