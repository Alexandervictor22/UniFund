import { WagmiProvider } from 'wagmi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createWeb3Modal } from '@web3modal/wagmi/react';
import { config } from '@/lib/web3-config';
import { ReactNode } from 'react';

const queryClient = new QueryClient();

createWeb3Modal({
  wagmiConfig: config,
  projectId: 'unifund-push-chain',
  themeMode: 'dark',
  themeVariables: {
    '--w3m-accent': 'hsl(263 70% 60%)',
  },
  defaultChain: config.chains.find(c => c.id === 42101), // Push Chain Donut
});

interface Web3ProviderProps {
  children: ReactNode;
}

const Web3Provider = ({ children }: Web3ProviderProps) => {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </WagmiProvider>
  );
};

export default Web3Provider;
