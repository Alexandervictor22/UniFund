import { Button } from "./ui/button";
import { ArrowRight, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 pt-16 relative overflow-hidden">
      {}
      <div className="absolute top-20 right-10 w-72 h-72 bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 glass-strong px-6 py-3 rounded-full mb-8 animate-float">
          <Zap className="w-5 h-5 text-secondary" />
          <span className="text-sm font-medium">Powered by Push Chain</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">
          Donate to Any Campaign
          <br />
          <span className="gradient-text">From Any Chain</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
          UniFund uses Push Chain's universal blockchain technology to enable
          seamless cross-chain donations. No network switching, no bridges—just donate.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/campaigns">
            <Button
              size="lg"
              variant="gradient"
              className="group"
            >
              Explore Campaigns
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Link to="/create">
            <Button
              size="lg"
              variant="outline"
            >
              Create Campaign
            </Button>
          </Link>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="glass-strong p-8 rounded-2xl hover-glow transition-all">
            <h3 className="text-4xl font-bold text-primary mb-2">1M+</h3>
            <p className="text-muted-foreground font-medium">Total Donations</p>
          </div>
          <div className="glass-strong p-8 rounded-2xl hover-glow transition-all">
            <h3 className="text-4xl font-bold text-secondary mb-2">5+</h3>
            <p className="text-muted-foreground font-medium">Supported Chains</p>
          </div>
          <div className="glass-strong p-8 rounded-2xl hover-glow transition-all">
            <h3 className="text-4xl font-bold text-secondary mb-2">500+</h3>
            <p className="text-muted-foreground font-medium">Active Campaigns</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
