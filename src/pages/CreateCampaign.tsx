import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePushWalletContext, usePushChainClient, PushUI } from "@pushchain/ui-kit";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2, ArrowRight } from "lucide-react";

const CreateCampaign = () => {
  const { connectionStatus } = usePushWalletContext();
  const { pushChainClient } = usePushChainClient();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const isConnected = connectionStatus === PushUI.CONSTANTS.CONNECTION.STATUS.CONNECTED;
  const address = pushChainClient?.universal.account;
  
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    targetAmount: "",
    walletAddress: "",
  });
  const [creating, setCreating] = useState(false);

  const handleCreate = async () => {
    if (!isConnected || !address) {
      toast({
        title: "Connect Wallet",
        description: "Please connect your wallet to create a campaign",
        variant: "destructive",
      });
      return;
    }

    if (!formData.title || !formData.description || !formData.targetAmount || !formData.walletAddress) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    setCreating(true);
    try {
      const { error } = await supabase
        .from('campaigns')
        .insert({
          title: formData.title,
          description: formData.description,
          image_url: null,
          target_amount: parseFloat(formData.targetAmount),
          wallet_address: formData.walletAddress,
          creator_address: address,
        });

      if (error) throw error;

      toast({
        title: "Success!",
        description: "Campaign created successfully",
      });

      setTimeout(() => navigate('/campaigns'), 1500);
    } catch (error: any) {
      console.error('Campaign creation error:', error);
      toast({
        title: "Creation Failed",
        description: error.message || "Failed to create campaign",
        variant: "destructive",
      });
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Create <span className="gradient-text">Campaign</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Launch your campaign and accept donations from any blockchain
            </p>
          </div>

          <div className="space-y-6">
            <Card className="glass-strong">
              <CardHeader>
                <CardTitle>Campaign Details</CardTitle>
                <CardDescription>Basic information about your campaign</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Campaign Title *</Label>
                  <Input
                    id="title"
                    placeholder="Help Build a Community Center"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="glass"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Tell your story and why you need support..."
                    rows={5}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="glass"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="targetAmount">Target Amount (PC) *</Label>
                  <Input
                    id="targetAmount"
                    type="number"
                    step="0.1"
                    placeholder="10.0"
                    value={formData.targetAmount}
                    onChange={(e) => setFormData({ ...formData, targetAmount: e.target.value })}
                    className="glass"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="walletAddress">Receiving Wallet Address *</Label>
                  <Input
                    id="walletAddress"
                    placeholder="0x..."
                    value={formData.walletAddress}
                    onChange={(e) => setFormData({ ...formData, walletAddress: e.target.value })}
                    className="glass font-mono"
                  />
                </div>
              </CardContent>
            </Card>

            <Button
              onClick={handleCreate}
              disabled={creating || !isConnected}
              variant="gradient"
              className="w-full h-12 text-lg group"
            >
              {creating ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Creating Campaign...
                </>
              ) : (
                <>
                  Create Campaign
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateCampaign;
