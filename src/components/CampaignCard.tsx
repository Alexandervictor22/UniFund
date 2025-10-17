import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface Campaign {
  id: string;
  title: string;
  description: string;
  image_url: string | null;
  target_amount: number;
  current_amount: number;
  wallet_address: string;
  creator_address: string;
}

interface CampaignCardProps {
  campaign: Campaign;
}

const CampaignCard = ({ campaign }: CampaignCardProps) => {
  const progress = campaign.target_amount > 0 
    ? (campaign.current_amount / campaign.target_amount) * 100 
    : 0;

  return (
    <Card className="glass-strong overflow-hidden hover-glow group">
      {campaign.image_url && (
        <div className="h-48 overflow-hidden">
          <img
            src={campaign.image_url}
            alt={campaign.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
      )}
      <CardHeader>
        <CardTitle className="text-xl">{campaign.title}</CardTitle>
        <CardDescription className="line-clamp-2">{campaign.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-bold">{progress.toFixed(1)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between text-sm">
            <span className="text-primary font-bold">{campaign.current_amount.toFixed(4)} PC</span>
            <span className="text-muted-foreground">of {campaign.target_amount.toFixed(4)} PC</span>
          </div>
        </div>
        <Link to={`/donate/${campaign.id}`}>
          <Button className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 group">
            Donate Now
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
};

export default CampaignCard;
