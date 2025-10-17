# UniFund - Universal Cross-Chain Crowdfunding Platform

[![Push Chain](https://img.shields.io/badge/Powered%20by-Push%20Chain-blue)](https://push.org)

UniFund is a modern, cross-chain crowdfunding platform that leverages Push Chain's Universal Wallet to enable seamless fundraising across multiple blockchain networks. Built with a beautiful glassmorphic UI and powered by Web3 technology, UniFund makes it easy for anyone to create campaigns and receive donations using PC (Push Chain) tokens.

## 🌟 Key Features

### Universal Wallet Integration
- **Push Chain UI Kit**: Fully integrated with `@pushchain/ui-kit` for seamless Web3 authentication
- **Multiple Login Methods**: Users can connect via:
  - Email & Password
  - Google OAuth
  - External crypto wallets (MetaMask, WalletConnect, etc.)
- **Universal Account**: One account works across all supported blockchain networks
- **Cross-Chain Support**: Send and receive transactions on Push Chain testnet

### Campaign Management
- **Create Campaigns**: Launch fundraising campaigns with custom goals and descriptions
- **AI-Powered Images**: Automatic campaign image generation via edge functions
- **Real-Time Progress**: Track donation progress with beautiful progress bars
- **Campaign Discovery**: Browse all active campaigns with filtering and search

### Donation System
- **Instant Donations**: Send PC tokens directly to campaign creators
- **Transparent Tracking**: All donations recorded on-chain and in database
- **Wallet Connection**: Connect once, donate to multiple campaigns
- **Transaction History**: View all your contributions in the dashboard

### Beautiful UI/UX
- **Glassmorphic Design**: Modern frosted-glass aesthetic with backdrop blur effects
- **Gradient Accents**: Eye-catching color gradients throughout the interface
- **Responsive Layout**: Fully mobile-responsive design
- **Smooth Animations**: Floating elements and hover effects for engaging interactions

## 🛠️ Technology Stack

### Frontend
- **React 18**: Modern React with hooks and functional components
- **TypeScript**: Type-safe development experience
- **Vite**: Lightning-fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **shadcn/ui**: Beautiful, accessible component library

### Web3 Integration
- **@pushchain/ui-kit**: Universal wallet provider and authentication UI
- **@pushchain/core**: Push Chain blockchain interaction utilities
- **Push Chain Testnet**: Decentralized transaction processing

### Backend
- **Supabase**: PostgreSQL database for campaign and donation data
- **Edge Functions**: Serverless functions for AI image generation
- **Row Level Security**: Database-level security policies
- **Realtime Subscriptions**: Live data updates
