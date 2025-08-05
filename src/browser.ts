import { useCallback, useMemo } from "react";
import {
  useAccount,
  useClient,
  useConnectorClient,
  usePublicClient,
} from "wagmi";
import { ethers } from "ethers";
import { RadbotSDK } from "./core";
import type {
  RadbotConfig,
  SDKOptions,
  WriteOptions,
  ReadOptions,
  UserAccount,
  SharePurchaseCost,
  ShareRedemptionCost,
  ProtocolStats,
} from "./types";

// Wagmi to Ethers adapters (based on https://wagmi.sh/react/guides/ethers)
function clientToProvider(client: any) {
  const { chain, transport } = client;
  const network = {
    chainId: chain.id,
    name: chain.name,
    ensAddress: chain.contracts?.ensRegistry?.address,
  };
  if (transport.type === "fallback") {
    const providers = transport.transports.map(
      ({ value }: any) => new ethers.JsonRpcProvider(value?.url, network)
    );
    if (providers.length === 1) return providers[0];
    return new ethers.FallbackProvider(providers);
  }
  return new ethers.JsonRpcProvider(transport.url, network);
}

function clientToSigner(client: any) {
  const { account, chain, transport } = client;
  const network = {
    chainId: chain.id,
    name: chain.name,
    ensAddress: chain.contracts?.ensRegistry?.address,
  };
  const provider = new ethers.BrowserProvider(transport, network);
  const signer = new ethers.JsonRpcSigner(provider, account.address);
  return signer;
}

/**
 * Hook to convert a viem Client to an ethers.js Provider
 */
function useEthersProvider({ chainId }: { chainId?: number } = {}) {
  const client = useClient({ chainId });
  return useMemo(
    () => (client ? clientToProvider(client) : undefined),
    [client]
  );
}

/**
 * Hook to convert a viem Client to an ethers.js Signer
 */
function useEthersSigner({ chainId }: { chainId?: number } = {}) {
  const { data: client } = useConnectorClient({ chainId });
  return useMemo(() => (client ? clientToSigner(client) : undefined), [client]);
}

/**
 * React hook for using Radbot SDK in browser environment
 */
export function useRadbotSDK(config: RadbotConfig) {
  const provider = useEthersProvider();
  const signer = useEthersSigner();
  const { address, isConnected } = useAccount();

  const sdk = useMemo(() => {
    if (!provider) return null;

    const options: SDKOptions = {
      config,
      provider,
      signer,
    };

    return new RadbotSDK(options);
  }, [config, provider, signer]);

  // Account Management
  const createAccount = useCallback(
    async (username: string, referrer?: string, options?: WriteOptions) => {
      if (!sdk || !isConnected) {
        throw new Error("SDK not initialized or wallet not connected");
      }
      return sdk.createAccount(username, referrer, options);
    },
    [sdk, isConnected]
  );

  const getUserAccount = useCallback(
    async (userAddress?: string, options?: ReadOptions) => {
      if (!sdk) {
        throw new Error("SDK not initialized");
      }
      const targetAddress = userAddress || address;
      if (!targetAddress) {
        throw new Error("No address provided and no connected wallet");
      }
      return sdk.getUserAccount(targetAddress, options);
    },
    [sdk, address]
  );

  // Share Operations
  const buyShares = useCallback(
    async (
      shareAmount: bigint,
      maxUSDCAmount: bigint,
      options?: WriteOptions
    ) => {
      if (!sdk || !isConnected) {
        throw new Error("SDK not initialized or wallet not connected");
      }
      return sdk.buyShares(shareAmount, maxUSDCAmount, options);
    },
    [sdk, isConnected]
  );

  const redeemShares = useCallback(
    async (shareId: bigint, minUSDCAmount: bigint, options?: WriteOptions) => {
      if (!sdk || !isConnected) {
        throw new Error("SDK not initialized or wallet not connected");
      }
      return sdk.redeemShares(shareId, minUSDCAmount, options);
    },
    [sdk, isConnected]
  );

  const getSharePurchaseCost = useCallback(
    async (shareAmount: bigint, options?: ReadOptions) => {
      if (!sdk) {
        throw new Error("SDK not initialized");
      }
      return sdk.getSharePurchaseCost(shareAmount, options);
    },
    [sdk]
  );

  const getShareRedemptionCost = useCallback(
    async (shareAmount: bigint, options?: ReadOptions) => {
      if (!sdk) {
        throw new Error("SDK not initialized");
      }
      return sdk.getShareRedemptionCost(shareAmount, options);
    },
    [sdk]
  );

  // Yield Operations
  const claimYield = useCallback(
    async (options?: WriteOptions) => {
      if (!sdk || !isConnected) {
        throw new Error("SDK not initialized or wallet not connected");
      }
      return sdk.claimYield(options);
    },
    [sdk, isConnected]
  );

  const claimReferralRewards = useCallback(
    async (options?: WriteOptions) => {
      if (!sdk || !isConnected) {
        throw new Error("SDK not initialized or wallet not connected");
      }
      return sdk.claimReferralRewards(options);
    },
    [sdk, isConnected]
  );

  // Protocol Stats
  const getProtocolStats = useCallback(
    async (options?: ReadOptions) => {
      if (!sdk) {
        throw new Error("SDK not initialized");
      }
      return sdk.getProtocolStats(options);
    },
    [sdk]
  );

  return {
    sdk,
    isConnected,
    address,
    provider,
    signer,

    // Account Management
    createAccount,
    getUserAccount,

    // Share Operations
    buyShares,
    redeemShares,
    getSharePurchaseCost,
    getShareRedemptionCost,

    // Yield Operations
    claimYield,
    claimReferralRewards,

    // Protocol Stats
    getProtocolStats,
  };
}

/**
 * Hook for reading user account data
 */
export function useUserAccount(userAddress?: string) {
  const { getUserAccount, isConnected, address } = useRadbotSDK({
    // This will be overridden by the actual config
    protocolAddress: "",
    poolAddress: "",
    radtTokenAddress: "",
    sRadtTokenAddress: "",
    usdcTokenAddress: "",
    referralManagerAddress: "",
    historyManagerAddress: "",
    shareManagerAddress: "",
    treasuryVaultAddress: "",
    priceOracleAddress: "",
  });

  const targetAddress = userAddress || address;

  return {
    getUserAccount: () => getUserAccount(userAddress),
    isConnected,
    address: targetAddress,
  };
}

/**
 * Hook for reading protocol statistics
 */
export function useProtocolStats() {
  const { getProtocolStats } = useRadbotSDK({
    // This will be overridden by the actual config
    protocolAddress: "",
    poolAddress: "",
    radtTokenAddress: "",
    sRadtTokenAddress: "",
    usdcTokenAddress: "",
    referralManagerAddress: "",
    historyManagerAddress: "",
    shareManagerAddress: "",
    treasuryVaultAddress: "",
    priceOracleAddress: "",
  });

  return {
    getProtocolStats,
  };
}

/**
 * Hook for share operations
 */
export function useShareOperations() {
  const {
    buyShares,
    redeemShares,
    getSharePurchaseCost,
    getShareRedemptionCost,
    isConnected,
  } = useRadbotSDK({
    // This will be overridden by the actual config
    protocolAddress: "",
    poolAddress: "",
    radtTokenAddress: "",
    sRadtTokenAddress: "",
    usdcTokenAddress: "",
    referralManagerAddress: "",
    historyManagerAddress: "",
    shareManagerAddress: "",
    treasuryVaultAddress: "",
    priceOracleAddress: "",
  });

  return {
    buyShares,
    redeemShares,
    getSharePurchaseCost,
    getShareRedemptionCost,
    isConnected,
  };
}

/**
 * Hook for yield operations
 */
export function useYieldOperations() {
  const { claimYield, claimReferralRewards, isConnected } = useRadbotSDK({
    // This will be overridden by the actual config
    protocolAddress: "",
    poolAddress: "",
    radtTokenAddress: "",
    sRadtTokenAddress: "",
    usdcTokenAddress: "",
    referralManagerAddress: "",
    historyManagerAddress: "",
    shareManagerAddress: "",
    treasuryVaultAddress: "",
    priceOracleAddress: "",
  });

  return {
    claimYield,
    claimReferralRewards,
    isConnected,
  };
}
