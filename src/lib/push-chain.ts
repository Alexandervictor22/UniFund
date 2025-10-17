import { parseEther } from 'viem';
import type { WalletClient } from 'viem';

export interface UniversalTxParams {
  from: string;
  to: string;
  amount: string;
  chainId: number;
}

export interface UniversalTxResult {
  hash: string;
  chainId: number;
  status: 'pending' | 'confirmed' | 'failed';
}

export async function executeUniversalTransaction(
  walletClient: WalletClient,
  params: UniversalTxParams
): Promise<UniversalTxResult> {
  try {
    const hash = await walletClient.sendTransaction({
      to: params.to as `0x${string}`,
      value: parseEther(params.amount),
    } as any);

    return {
      hash,
      chainId: params.chainId,
      status: 'pending',
    };
  } catch (error) {
    console.error('Universal transaction failed:', error);
    throw error;
  }
}


export async function getUniversalTxStatus(txHash: string): Promise<UniversalTxResult['status']> {
  // Placeholder - will use Push Chain's cross-chain status checker
  return 'confirmed';
}

export async function calculateUniversalRoute(params: UniversalTxParams) {
  // Placeholder - Push Chain will handle routing optimization
  return {
    estimatedGas: '0.001',
    estimatedTime: '30 seconds',
    route: ['User Chain', 'Push Chain', 'Campaign Chain'],
  };
}
