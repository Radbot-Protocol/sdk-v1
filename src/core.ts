import { ethers } from "ethers";
import {
  RadbotProtocol__factory,
  RadbotPool__factory,
  RADT__factory,
  SRADT__factory,
  MockUSDC__factory,
  ReferralManager__factory,
  HistoryManager__factory,
  ShareManager__factory,
  TreasuryVault__factory,
} from "../typechain/ethers-contracts/index";
import type {
  RadbotConfig,
  UserAccount,
  SharePurchaseCost,
  ShareRedemptionCost,
  ProtocolStats,
  ContractInstances,
  SDKOptions,
  ReadOptions,
  WriteOptions,
} from "./types";
import { RadbotSDKError } from "./types";

export class RadbotSDK {
  private contracts: ContractInstances;
  private provider: ethers.Provider;
  private signer?: ethers.Signer;
  private config: RadbotConfig;

  constructor(options: SDKOptions) {
    this.config = options.config;

    if (!options.provider) {
      throw new RadbotSDKError("Provider is required", "PROVIDER_REQUIRED");
    }

    this.provider = options.provider;
    this.signer = options.signer;

    // Initialize contract instances
    this.contracts = {
      protocol: RadbotProtocol__factory.connect(
        this.config.protocolAddress,
        this.signer || this.provider
      ),
      pool: RadbotPool__factory.connect(
        this.config.poolAddress,
        this.signer || this.provider
      ),
      radtToken: RADT__factory.connect(
        this.config.radtTokenAddress,
        this.signer || this.provider
      ),
      sRadtToken: SRADT__factory.connect(
        this.config.sRadtTokenAddress,
        this.signer || this.provider
      ),
      usdcToken: MockUSDC__factory.connect(
        this.config.usdcTokenAddress,
        this.signer || this.provider
      ),
      referralManager: ReferralManager__factory.connect(
        this.config.referralManagerAddress,
        this.signer || this.provider
      ),
      historyManager: HistoryManager__factory.connect(
        this.config.historyManagerAddress,
        this.signer || this.provider
      ),
      shareManager: ShareManager__factory.connect(
        this.config.shareManagerAddress,
        this.signer || this.provider
      ),
      treasuryVault: TreasuryVault__factory.connect(
        this.config.treasuryVaultAddress,
        this.signer || this.provider
      ),
    };
  }

  // Account Management
  async createAccount(
    username: string,
    referrer?: string,
    options?: WriteOptions
  ): Promise<string> {
    if (!this.signer) {
      throw new RadbotSDKError(
        "Signer is required for creating account",
        "SIGNER_REQUIRED"
      );
    }

    try {
      const usernameBytes = ethers.toUtf8Bytes(username);
      if (usernameBytes.length > 16) {
        throw new RadbotSDKError(
          "Username must be 16 bytes or less",
          "INVALID_USERNAME"
        );
      }

      const usernameBytes16 = ethers.zeroPadValue(
        ethers.hexlify(usernameBytes),
        16
      );

      const tx = await this.contracts.protocol.createAccount(
        usernameBytes16,
        referrer || ethers.ZeroAddress,
        options || {}
      );

      const receipt = await tx.wait();
      options?.onSuccess?.(tx.hash);

      return tx.hash;
    } catch (error) {
      options?.onError?.(error as Error);
      throw this.handleError(error, "CREATE_ACCOUNT_FAILED");
    }
  }

  async getUserAccount(
    address: string,
    options?: ReadOptions
  ): Promise<UserAccount> {
    try {
      const accountInfo = await this.contracts.protocol.getUserAccountInfo(
        address,
        options || {}
      );

      return {
        username: ethers.toUtf8String(accountInfo.username).replace(/\0/g, ""),
        totalYieldEarned: accountInfo.totalYieldEarned,
        firstSharePurchase: accountInfo.firstSharePurchase,
        delegate: accountInfo.delegate,
        exists: accountInfo.username !== ethers.ZeroHash,
      };
    } catch (error) {
      throw this.handleError(error, "GET_USER_ACCOUNT_FAILED");
    }
  }

  // Share Operations
  async buyShares(
    shareAmount: bigint,
    maxUSDCAmount: bigint,
    options?: WriteOptions
  ): Promise<string> {
    if (!this.signer) {
      throw new RadbotSDKError(
        "Signer is required for buying shares",
        "SIGNER_REQUIRED"
      );
    }

    try {
      const tx = await this.contracts.protocol.buyShares(
        shareAmount,
        maxUSDCAmount,
        options || {}
      );

      options?.onPending?.(tx.hash);
      const receipt = await tx.wait();
      options?.onSuccess?.(tx.hash);

      return tx.hash;
    } catch (error) {
      options?.onError?.(error as Error);
      throw this.handleError(error, "BUY_SHARES_FAILED");
    }
  }

  async redeemShares(
    shareId: bigint,
    minUSDCAmount: bigint,
    options?: WriteOptions
  ): Promise<string> {
    if (!this.signer) {
      throw new RadbotSDKError(
        "Signer is required for redeeming shares",
        "SIGNER_REQUIRED"
      );
    }

    try {
      const tx = await this.contracts.protocol.redeemShares(
        shareId,
        minUSDCAmount,
        options || {}
      );

      options?.onPending?.(tx.hash);
      const receipt = await tx.wait();
      options?.onSuccess?.(tx.hash);

      return tx.hash;
    } catch (error) {
      options?.onError?.(error as Error);
      throw this.handleError(error, "REDEEM_SHARES_FAILED");
    }
  }

  async getSharePurchaseCost(
    shareAmount: bigint,
    options?: ReadOptions
  ): Promise<SharePurchaseCost> {
    try {
      const result = await this.contracts.protocol.getSharePurchaseCost(
        shareAmount,
        options || {}
      );

      return {
        usdcNeeded: result[0],
        fees: result[1],
        totalUSDCCost: result[2],
      };
    } catch (error) {
      throw this.handleError(error, "GET_SHARE_PURCHASE_COST_FAILED");
    }
  }

  async getShareRedemptionCost(
    shareAmount: bigint,
    options?: ReadOptions
  ): Promise<ShareRedemptionCost> {
    try {
      const result = await this.contracts.protocol.getShareRedemptionCost(
        shareAmount,
        options || {}
      );

      return {
        usdcToReceive: result[0],
        fees: result[1],
        totalUSDCToReceive: result[2],
      };
    } catch (error) {
      throw this.handleError(error, "GET_SHARE_REDEMPTION_COST_FAILED");
    }
  }

  // Yield Operations
  async claimYield(options?: WriteOptions): Promise<string> {
    if (!this.signer) {
      throw new RadbotSDKError(
        "Signer is required for claiming yield",
        "SIGNER_REQUIRED"
      );
    }

    try {
      const tx = await this.contracts.protocol.claimYield(options || {});

      options?.onPending?.(tx.hash);
      const receipt = await tx.wait();
      options?.onSuccess?.(tx.hash);

      return tx.hash;
    } catch (error) {
      options?.onError?.(error as Error);
      throw this.handleError(error, "CLAIM_YIELD_FAILED");
    }
  }

  async claimReferralRewards(options?: WriteOptions): Promise<string> {
    if (!this.signer) {
      throw new RadbotSDKError(
        "Signer is required for claiming referral rewards",
        "SIGNER_REQUIRED"
      );
    }

    try {
      const tx = await this.contracts.protocol.claimReferralRewards(
        options || {}
      );

      options?.onPending?.(tx.hash);
      const receipt = await tx.wait();
      options?.onSuccess?.(tx.hash);

      return tx.hash;
    } catch (error) {
      options?.onError?.(error as Error);
      throw this.handleError(error, "CLAIM_REFERRAL_REWARDS_FAILED");
    }
  }

  // Protocol Stats
  async getProtocolStats(options?: ReadOptions): Promise<ProtocolStats> {
    try {
      const [totalSharesIssued, totalUsers, totalActiveUsers, availableShares] =
        await Promise.all([
          this.contracts.protocol.totalSharesIssued(options || {}),
          this.contracts.protocol.totalUsers(options || {}),
          this.contracts.protocol.totalActiveUsers(options || {}),
          this.contracts.protocol.getAvailableShares(options || {}),
        ]);

      return {
        totalSharesIssued,
        totalUsers,
        totalActiveUsers,
        availableShares,
        maxShares: 1000n * 10n ** 18n, // MAX_SHARES * 10^decimals
      };
    } catch (error) {
      throw this.handleError(error, "GET_PROTOCOL_STATS_FAILED");
    }
  }

  // Utility Methods
  getContracts(): ContractInstances {
    return this.contracts;
  }

  getConfig(): RadbotConfig {
    return this.config;
  }

  getProvider(): ethers.Provider {
    return this.provider;
  }

  getSigner(): ethers.Signer | undefined {
    return this.signer;
  }

  setSigner(signer: ethers.Signer): void {
    this.signer = signer;
    // Update contract instances with new signer
    Object.keys(this.contracts).forEach((key) => {
      const contract = this.contracts[key as keyof ContractInstances];
      if (contract.connect) {
        this.contracts[key as keyof ContractInstances] = contract.connect(
          signer
        ) as any;
      }
    });
  }

  protected handleError(error: any, code: string): RadbotSDKError {
    if (error instanceof RadbotSDKError) {
      return error;
    }

    const message =
      error?.message || error?.toString() || "Unknown error occurred";
    return new RadbotSDKError(message, code, error);
  }
}
