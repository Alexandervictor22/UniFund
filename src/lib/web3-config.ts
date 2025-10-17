import { createConfig, http } from 'wagmi';
import { mainnet, polygon, base, sepolia } from 'wagmi/chains';
import { injected, walletConnect } from 'wagmi/connectors';

export const pushChain = {
  id: 42101,
  name: 'Push Chain Donut Testnet',
  network: 'push-donut',
  nativeCurrency: {
    decimals: 18,
    name: 'Push Chain',
    symbol: 'PC',
  },
  rpcUrls: {
    default: { http: ['https://evm.rpc-testnet-donut-node1.push.org'] },
    public: { http: ['https://evm.rpc-testnet-donut-node1.push.org'] },
  },
  blockExplorers: {
    default: { name: 'Push Chain Explorer', url: 'https://donut.push.network' },
  },
  testnet: true,
} as const;

export const config = createConfig({
  chains: [mainnet, polygon, base, sepolia, pushChain],
  connectors: [
    injected(),
    walletConnect({
      projectId: 'unifund-push-chain',
  ],
  transports: {
    [mainnet.id]: http(),
    [polygon.id]: http(),
    [base.id]: http(),
    [sepolia.id]: http(),
    [pushChain.id]: http(),
  },
});

export const CHAIN_NAMES: Record<number, string> = {
  1: 'Ethereum',
  137: 'Polygon',
  8453: 'Base',
  11155111: 'Sepolia',
  42101: 'Push Chain Donut',
};
