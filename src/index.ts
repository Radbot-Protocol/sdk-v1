// Core SDK
export { RadbotSDK } from "./core";
export { RadbotNodeSDK } from "./node";

// Import types for internal use
import type { RadbotConfig } from "./types";
import { ethers } from "ethers";
import { RadbotNodeSDK } from "./node";

// Browser-specific hooks
export {
  useRadbotSDK,
  useUserAccount,
  useProtocolStats,
  useShareOperations,
  useYieldOperations,
} from "./browser";

// Types
export type {
  RadbotConfig,
  UserAccount,
  SharePurchaseCost,
  ShareRedemptionCost,
  UserFinancialSummary,
  ReferralInfo,
  TransactionHistory,
  ProtocolStats,
  YieldDistribution,
  ReferralBonusDistribution,
  OracleConfig,
  ContractAddresses,
  ContractInstances,
  SDKOptions,
  TransactionOptions,
  ReadOptions,
  WriteOptions,
  EventFilter,
  ProtocolEvent,
  EventListener,
  SDKError,
  RadbotSDKError,
} from "./types";

// Re-export ethers for convenience
export { ethers } from "ethers";

// Utility functions for creating SDK instances
export function createBrowserSDK(config: RadbotConfig) {
  // This is a placeholder - in browser, use the useRadbotSDK hook
  throw new Error(
    "Use useRadbotSDK hook in React components instead of createBrowserSDK"
  );
}

export function createNodeSDK(
  provider: ethers.Provider,
  config: RadbotConfig,
  privateKey?: string
) {
  return RadbotNodeSDK.withProvider(provider, config, privateKey);
}

export function createHttpSDK(
  rpcUrl: string,
  config: RadbotConfig,
  privateKey?: string
) {
  return RadbotNodeSDK.withHttpProvider(rpcUrl, config, privateKey);
}

export function createWebSocketSDK(
  wsUrl: string,
  config: RadbotConfig,
  privateKey?: string
) {
  return RadbotNodeSDK.withWebSocketProvider(wsUrl, config, privateKey);
}

export function createAlchemySDK(
  apiKey: string,
  config: RadbotConfig,
  privateKey?: string,
  network: string = "mainnet"
) {
  return RadbotNodeSDK.withAlchemyProvider(apiKey, config, privateKey, network);
}

export function createInfuraSDK(
  projectId: string,
  config: RadbotConfig,
  privateKey?: string,
  network: string = "mainnet"
) {
  return RadbotNodeSDK.withInfuraProvider(
    projectId,
    config,
    privateKey,
    network
  );
}

// Constants
export const CONSTANTS = {
  YIELD_CLAIM_DELAY: 60n, // 1 minute in seconds
  MAX_SHARES: 1000n,
  FEE_PERCENTAGE: 500n, // 5% in basis points
  BASIS_POINTS: 10000n,
  REFERRAL_BONUS_PERCENTAGE: 3000n, // 30% in basis points
} as const;

// Error codes
export const ERROR_CODES = {
  PROVIDER_REQUIRED: "PROVIDER_REQUIRED",
  SIGNER_REQUIRED: "SIGNER_REQUIRED",
  CREATE_ACCOUNT_FAILED: "CREATE_ACCOUNT_FAILED",
  GET_USER_ACCOUNT_FAILED: "GET_USER_ACCOUNT_FAILED",
  BUY_SHARES_FAILED: "BUY_SHARES_FAILED",
  REDEEM_SHARES_FAILED: "REDEEM_SHARES_FAILED",
  GET_SHARE_PURCHASE_COST_FAILED: "GET_SHARE_PURCHASE_COST_FAILED",
  GET_SHARE_REDEMPTION_COST_FAILED: "GET_SHARE_REDEMPTION_COST_FAILED",
  CLAIM_YIELD_FAILED: "CLAIM_YIELD_FAILED",
  CLAIM_REFERRAL_REWARDS_FAILED: "CLAIM_REFERRAL_REWARDS_FAILED",
  GET_PROTOCOL_STATS_FAILED: "GET_PROTOCOL_STATS_FAILED",
  CHECK_ACCOUNT_EXISTS_FAILED: "CHECK_ACCOUNT_EXISTS_FAILED",
  SET_DELEGATE_FAILED: "SET_DELEGATE_FAILED",
  CHECK_DELEGATE_FAILED: "CHECK_DELEGATE_FAILED",
  GET_DELEGATE_USER_FAILED: "GET_DELEGATE_USER_FAILED",
  GET_USER_ACTIVE_SHARES_FAILED: "GET_USER_ACTIVE_SHARES_FAILED",
  GET_AVAILABLE_SHARES_FAILED: "GET_AVAILABLE_SHARES_FAILED",
  GET_USER_REFERRAL_INFO_FAILED: "GET_USER_REFERRAL_INFO_FAILED",
  GET_UNCLAIMED_REFERRAL_REWARDS_FAILED:
    "GET_UNCLAIMED_REFERRAL_REWARDS_FAILED",
  GET_USER_HISTORY_FAILED: "GET_USER_HISTORY_FAILED",
  GET_ORACLE_CONFIG_FAILED: "GET_ORACLE_CONFIG_FAILED",
  CHECK_USER_ACTIVE_FAILED: "CHECK_USER_ACTIVE_FAILED",
  CHECK_ACTIVE_STATUS_FAILED: "CHECK_ACTIVE_STATUS_FAILED",
  FILTER_ACTIVE_USERS_FAILED: "FILTER_ACTIVE_USERS_FAILED",
  UPDATE_YIELD_FAILED: "UPDATE_YIELD_FAILED",
  DISTRIBUTE_REFERRAL_BONUSES_FAILED: "DISTRIBUTE_REFERRAL_BONUSES_FAILED",
  UPDATE_ORACLE_CONFIG_FAILED: "UPDATE_ORACLE_CONFIG_FAILED",
  GET_USDC_BALANCE_FAILED: "GET_USDC_BALANCE_FAILED",
  GET_RADT_BALANCE_FAILED: "GET_RADT_BALANCE_FAILED",
  GET_SRADT_BALANCE_FAILED: "GET_SRADT_BALANCE_FAILED",
  APPROVE_USDC_FAILED: "APPROVE_USDC_FAILED",
  GET_USDC_ALLOWANCE_FAILED: "GET_USDC_ALLOWANCE_FAILED",
} as const;

// Default configuration template
export const DEFAULT_CONFIG: RadbotConfig = {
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
};

// Helper function to validate configuration
export function validateConfig(
  config: Partial<RadbotConfig>
): config is RadbotConfig {
  const requiredFields = [
    "protocolAddress",
    "poolAddress",
    "radtTokenAddress",
    "sRadtTokenAddress",
    "usdcTokenAddress",
    "referralManagerAddress",
    "historyManagerAddress",
    "shareManagerAddress",
    "treasuryVaultAddress",
    "priceOracleAddress",
  ] as const;

  for (const field of requiredFields) {
    if (!config[field] || typeof config[field] !== "string") {
      throw new Error(`Missing or invalid ${field} in configuration`);
    }
  }

  return true;
}

// Helper function to format USDC amounts (6 decimals)
export function formatUSDC(amount: bigint): string {
  return ethers.formatUnits(amount, 6);
}

// Helper function to parse USDC amounts (6 decimals)
export function parseUSDC(amount: string): bigint {
  return ethers.parseUnits(amount, 6);
}

// Helper function to format RADT amounts (18 decimals)
export function formatRADT(amount: bigint): string {
  return ethers.formatUnits(amount, 18);
}

// Helper function to parse RADT amounts (18 decimals)
export function parseRADT(amount: string): bigint {
  return ethers.parseUnits(amount, 18);
}

// Helper function to format share amounts (18 decimals)
export function formatShares(amount: bigint): string {
  return ethers.formatUnits(amount, 18);
}

// Helper function to parse share amounts (18 decimals)
export function parseShares(amount: string): bigint {
  return ethers.parseUnits(amount, 18);
}

// Helper function to calculate percentage
export function calculatePercentage(amount: bigint, total: bigint): number {
  if (total === 0n) return 0;
  return Number((amount * 10000n) / total) / 100;
}

// Helper function to calculate basis points
export function calculateBasisPoints(amount: bigint, total: bigint): bigint {
  if (total === 0n) return 0n;
  return (amount * 10000n) / total;
}

// Helper function to apply slippage
export function applySlippage(
  amount: bigint,
  slippageBPS: bigint,
  isIncrease: boolean = false
): bigint {
  const slippageMultiplier = isIncrease
    ? 10000n + slippageBPS
    : 10000n - slippageBPS;
  return (amount * slippageMultiplier) / 10000n;
}

// Helper function to check if address is valid
export function isValidAddress(address: string): boolean {
  return ethers.isAddress(address);
}

// Helper function to shorten address for display
export function shortenAddress(address: string, chars: number = 4): string {
  if (!isValidAddress(address)) return address;
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
}

// Helper function to format username from bytes
export function formatUsername(usernameBytes: string): string {
  try {
    return ethers.toUtf8String(usernameBytes).replace(/\0/g, "");
  } catch {
    return "Invalid Username";
  }
}

// Helper function to convert username to bytes
export function usernameToBytes(username: string): string {
  const bytes = ethers.toUtf8Bytes(username);
  if (bytes.length > 16) {
    throw new Error("Username must be 16 bytes or less");
  }
  return ethers.zeroPadValue(ethers.hexlify(bytes), 16);
}
