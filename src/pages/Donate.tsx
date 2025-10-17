import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { usePushWalletContext, usePushChainClient, PushUI } from '@pushchain/ui-kit';
import { PushChain } from '@pushchain/core';
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { Loader2, ArrowRight, Info } from "lucide-react";

const Donate = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { connectionStatus } = usePushWalletContext();
  const { pushChainClient } = usePushChainClient();
  const { toast } = useToast();
  
  const isConnected = connectionStatus === PushUI.CONSTANTS.CONNECTION.STATUS.CONNECTED;
  
  const [campaign, setCampaign] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [donating, setDonating] = useState(false);
  const [amount, setAmount] = useState("");

  useEffect(() => {
    loadCampaign();
  }, [id]);

  const loadCampaign = async () => {
    try {
      const { data, error } = await supabase
        .from('campaigns')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      setCampaign(data);
    } catch (error) {
      console.error('Error loading campaign:', error);
      toast({
        title: "Error",
        description: "Failed to load campaign",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDonate = async () => {
    if (!isConnected || !pushChainClient) {
      toast({
        title: "Connect Wallet",
        description: "Please connect your Push Chain wallet to donate",
        variant: "destructive",
      });
      return;
    }

    if (!amount || parseFloat(amount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid donation amount",
        variant: "destructive",
      });
      return;
    }

    setDonating(true);
    try {
      // Execute universal transaction via Push Chain
      const result = await pushChainClient.universal.sendTransaction({
        to: campaign.wallet_address,
        value: PushChain.utils.helpers.parseUnits(amount, 18), // Convert to PC wei
      });

      // Get the account address from the Push Chain client
      const donorAddress = pushChainClient.universal.account;

      // Record donation in database
      const { error: dbError } = await supabase
        .from('donations')
        .insert({
          campaign_id: id,
          donor_address: donorAddress,
          amount: parseFloat(amount),
          chain_id: 42101, // Push Chain Donut
          chain_name: 'Push Chain Donut',
          tx_hash: result.hash,
        });

      if (dbError) throw dbError;

      toast({
        title: "Success!",
        description: `Donated ${amount} PC to ${campaign.title}`,
      });

      setAmount("");
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (error: any) {
      console.error('Donation error:', error);
      toast({
        title: "Donation Failed",
        description: error.message || "Failed to process donation",
        variant: "destructive",
      });
    } finally {
      setDonating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-muted-foreground">Campaign not found</p>
      </div>
    );
  }

  const progress = campaign.target_amount > 0 
    ? (campaign.current_amount / campaign.target_amount) * 100 
    : 0;

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-4xl mx-auto">
          {campaign.image_url && (
            <div className="h-64 md:h-96 rounded-2xl overflow-hidden mb-8">
              <img
                src={campaign.image_url}
                alt={campaign.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <h1 className="text-4xl font-bold mb-4">{campaign.title}</h1>
              <p className="text-lg text-muted-foreground mb-6">{campaign.description}</p>
              
              <Card className="glass-strong">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Info className="w-5 h-5 text-primary" />
                    About Push Chain
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    This campaign uses Push Chain's universal blockchain technology.
                    You can donate from any supported chain (Ethereum, Polygon, Base, etc.)
                    without switching networks. Push Chain handles the routing automatically.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="glass-strong">
                <CardHeader>
                  <CardTitle>Campaign Progress</CardTitle>
                  <CardDescription>
                    {campaign.current_amount.toFixed(4)} PC raised of {campaign.target_amount.toFixed(4)} PC
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Progress value={progress} className="h-3" />
                  <p className="text-2xl font-bold text-primary">{progress.toFixed(1)}%</p>
                </CardContent>
              </Card>

              <Card className="glass-strong">
                <CardHeader>
                  <CardTitle>Make a Donation</CardTitle>
                  <CardDescription>
                    {isConnected 
                      ? 'Connected to Push Chain ✓'
                      : 'Connect your wallet to donate'
                    }
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="amount">Amount (PC)</Label>
                    <Input
                      id="amount"
                      type="number"
                      step="0.001"
                      placeholder="0.1"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      disabled={!isConnected || donating}
                      className="glass"
                    />
                  </div>
                  <Button
                    onClick={handleDonate}
                    disabled={!isConnected || donating || !amount}
                    className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 group"
                  >
                    {donating ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        Donate Now
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donate;
