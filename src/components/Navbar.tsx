import { Link } from "react-router-dom";
import { PushUniversalAccountButton } from '@pushchain/ui-kit';

const Navbar = () => {

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary via-secondary to-secondary flex items-center justify-center shadow-lg">
            <span className="text-xl font-bold text-white">U</span>
          </div>
          <span className="text-xl font-bold gradient-text">UniFund</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className="hover:text-primary transition-colors font-medium">
            Home
          </Link>
          <Link to="/campaigns" className="hover:text-primary transition-colors font-medium">
            Campaigns
          </Link>
          <Link to="/create" className="hover:text-primary transition-colors font-medium">
            Create Campaign
          </Link>
          <Link to="/dashboard" className="hover:text-primary transition-colors font-medium">
            Dashboard
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <PushUniversalAccountButton />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
