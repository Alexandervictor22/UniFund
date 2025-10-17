-- Fix function search path security warning by dropping and recreating
DROP TRIGGER IF EXISTS update_campaign_amount_trigger ON public.donations;
DROP FUNCTION IF EXISTS public.update_campaign_amount();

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
$$ LANGUAGE plpgsql SECURITY DEFINER
SET search_path = public;

-- Recreate trigger
CREATE TRIGGER update_campaign_amount_trigger
AFTER INSERT ON public.donations
FOR EACH ROW
EXECUTE FUNCTION public.update_campaign_amount();