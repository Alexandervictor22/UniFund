import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, TrendingUp, Users, DollarSign } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const Dashboard = () => {
  const [donations, setDonations] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalDonations: 0,
    totalAmount: 0,
    uniqueDonors: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();

    // Subscribe to realtime updates
    const channel = supabase
      .channel('donations-channel')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'donations'
        },
        () => loadDashboardData()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const loadDashboardData = async () => {
    try {
      // Load recent donations with campaign details
      const { data: donationsData, error: donationsError } = await supabase
        .from('donations')
        .select(`
          *,
          campaigns (
            title,
            image_url
          )
        `)
        .order('created_at', { ascending: false })
        .limit(20);

      if (donationsError) throw donationsError;

      // Calculate stats
      const totalDonations = donationsData?.length || 0;
      const totalAmount = donationsData?.reduce((sum, d) => sum + parseFloat(String(d.amount)), 0) || 0;
      const uniqueDonors = new Set(donationsData?.map(d => d.donor_address)).size;

      setDonations(donationsData || []);
      setStats({ totalDonations, totalAmount, uniqueDonors });
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Universal <span className="gradient-text">Dashboard</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Track donations across all chains in real-time
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="glass-strong hover-glow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Donations</CardTitle>
              <TrendingUp className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalDonations}</div>
              <p className="text-xs text-muted-foreground">Across all chains</p>
            </CardContent>
          </Card>

          <Card className="glass-strong hover-glow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Amount</CardTitle>
              <DollarSign className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalAmount.toFixed(4)} PC</div>
              <p className="text-xs text-muted-foreground">Aggregated value</p>
            </CardContent>
          </Card>

          <Card className="glass-strong hover-glow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Unique Donors</CardTitle>
              <Users className="h-4 w-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.uniqueDonors}</div>
              <p className="text-xs text-muted-foreground">Active supporters</p>
            </CardContent>
          </Card>
        </div>

        {/* Donations Feed */}
        <Card className="glass-strong">
          <CardHeader>
            <CardTitle>Recent Donations</CardTitle>
            <CardDescription>Live feed from all supported chains</CardDescription>
          </CardHeader>
          <CardContent>
            {donations.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No donations yet</p>
            ) : (
              <div className="space-y-4">
                {donations.map((donation) => (
                  <div
                    key={donation.id}
                    className="flex items-center gap-4 p-4 glass rounded-lg hover:bg-white/5 transition-colors"
                  >
                    <div className="flex-1">
                      <p className="font-semibold">{donation.campaigns?.title || 'Unknown Campaign'}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="font-mono">{formatAddress(donation.donor_address)}</span>
                        <span>•</span>
                        <span className="px-2 py-0.5 rounded-full glass text-xs">
                          {donation.chain_name}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">{parseFloat(donation.amount).toFixed(4)} PC</p>
                      <p className="text-xs text-muted-foreground">
                        {formatDistanceToNow(new Date(donation.created_at), { addSuffix: true })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
