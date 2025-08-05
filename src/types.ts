import type {
  RadbotProtocol,
  RadbotPool,
  RADT,
  SRADT,
  MockUSDC,
  ReferralManager,
  HistoryManager,
  ShareManager,
  TreasuryVault,
} from "../typechain/ethers-contracts/index";

export interface RadbotConfig {
  protocolAddress: string;
  poolAddress: string;
  radtTokenAddress: string;
  sRadtTokenAddress: string;
  usdcTokenAddress: string;
  referralManagerAddress: string;
  historyManagerAddress: string;
  shareManagerAddress: string;
  treasuryVaultAddress: string;
  priceOracleAddress: string;
}

export interface UserAccount {
  username: string;
  totalYieldEarned: bigint;
  firstSharePurchase: bigint;
  delegate: string;
  exists: boolean;
}

export interface SharePurchaseCost {
  usdcNeeded: bigint;
  fees: bigint;
  totalUSDCCost: bigint;
}

export interface ShareRedemptionCost {
  usdcToReceive: bigint;
  fees: bigint;
  totalUSDCToReceive: bigint;
}

export interface UserFinancialSummary {
  totalSharesBought: bigint;
  totalSharesRedeemed: bigint;
  totalUSDCSpent: bigint;
  totalUSDCReceived: bigint;
  totalFeesPaid: bigint;
  totalYieldEarned: bigint;
  totalReferralRewards: bigint;
  netProfit: bigint;
}

export interface ReferralInfo {
  referrals: string[];
  totalCount: bigint;
}

export interface TransactionHistory {
  transactionType: number;
  usdcAmount: bigint;
  shareAmount: bigint;
  sharePrice: bigint;
  transactionHash: string;
  timestamp: bigint;
}

export interface ProtocolStats {
  totalSharesIssued: bigint;
  totalUsers: bigint;
  totalActiveUsers: bigint;
  availableShares: bigint;
  maxShares: bigint;
}

export interface YieldDistribution {
  users: string[];
  yieldAmounts: bigint[];
}

export interface ReferralBonusDistribution {
  users: string[];
  bonusAmounts: bigint[];
}

export interface OracleConfig {
  priceOracle: string;
  twapPeriod: number;
  maxSlippageBPS: bigint;
}

export interface ContractAddresses {
  protocol: string;
  pool: string;
  radtToken: string;
  sRadtToken: string;
  usdcToken: string;
  referralManager: string;
  historyManager: string;
  shareManager: string;
  treasuryVault: string;
  priceOracle: string;
}

export type ContractInstances = {
  protocol: RadbotProtocol;
  pool: RadbotPool;
  radtToken: RADT;
  sRadtToken: SRADT;
  usdcToken: MockUSDC;
  referralManager: ReferralManager;
  historyManager: HistoryManager;
  shareManager: ShareManager;
  treasuryVault: TreasuryVault;
};

export interface SDKOptions {
  config: RadbotConfig;
  provider?: any;
  signer?: any;
  chainId?: number;
}

export interface TransactionOptions {
  gasLimit?: bigint;
  gasPrice?: bigint;
  maxFeePerGas?: bigint;
  maxPriorityFeePerGas?: bigint;
  nonce?: number;
}

export interface ReadOptions {
  blockNumber?: bigint;
  blockTag?: "latest" | "earliest" | "pending";
}

export interface WriteOptions extends TransactionOptions {
  onSuccess?: (hash: string) => void;
  onError?: (error: Error) => void;
  onPending?: (hash: string) => void;
}

export interface EventFilter {
  fromBlock?: bigint;
  toBlock?: bigint;
  address?: string;
  topics?: (string | string[])[];
}

export interface AccountCreatedEvent {
  user: string;
  username: string;
  blockNumber: bigint;
  transactionHash: string;
}

export interface SharesBoughtEvent {
  user: string;
  shareAmount: bigint;
  totalUSDCCost: bigint;
  fees: bigint;
  blockNumber: bigint;
  transactionHash: string;
}

export interface SharesRedeemedEvent {
  user: string;
  shareId: bigint;
  shareAmount: bigint;
  usdcReceived: bigint;
  fees: bigint;
  blockNumber: bigint;
  transactionHash: string;
}

export interface YieldClaimedEvent {
  user: string;
  yieldAmount: bigint;
  blockNumber: bigint;
  transactionHash: string;
}

export interface ReferralRewardClaimedEvent {
  user: string;
  rewardAmount: bigint;
  blockNumber: bigint;
  transactionHash: string;
}

export interface DelegateSetEvent {
  user: string;
  delegate: string;
  blockNumber: bigint;
  transactionHash: string;
}

export interface YieldDistributedEvent {
  totalUsersProcessed: bigint;
  totalYieldDistributed: bigint;
  blockNumber: bigint;
  transactionHash: string;
}

export interface ReferralBonusDistributedEvent {
  totalUsersProcessed: bigint;
  totalBonusDistributed: bigint;
  blockNumber: bigint;
  transactionHash: string;
}

export interface ActiveUserStatusChangedEvent {
  user: string;
  isActive: boolean;
  activeShares: bigint;
  blockNumber: bigint;
  transactionHash: string;
}

export type ProtocolEvent =
  | AccountCreatedEvent
  | SharesBoughtEvent
  | SharesRedeemedEvent
  | YieldClaimedEvent
  | ReferralRewardClaimedEvent
  | DelegateSetEvent
  | YieldDistributedEvent
  | ReferralBonusDistributedEvent
  | ActiveUserStatusChangedEvent;

export interface EventListener {
  eventName: string;
  callback: (event: ProtocolEvent) => void;
  filter?: EventFilter;
}

export interface SDKError extends Error {
  code: string;
  details?: any;
}

export class RadbotSDKError extends Error implements SDKError {
  constructor(message: string, public code: string, public details?: any) {
    super(message);
    this.name = "RadbotSDKError";
  }
}
