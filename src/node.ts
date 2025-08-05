import { ethers, toBigInt } from "ethers";
import { RadbotSDK } from "./core.js";
import type {
  RadbotConfig,
  SDKOptions,
  WriteOptions,
  ReadOptions,
  UserAccount,
  SharePurchaseCost,
  ShareRedemptionCost,
} from "./types";

/**
 * Node.js SDK for Radbot Protocol
 * Designed for server-side operations, bots, and scripts
 */
export class RadbotNodeSDK extends RadbotSDK {
  constructor(options: SDKOptions) {
    super(options);
  }

  /**
   * Create SDK instance with HTTP provider
   */
  static withHttpProvider(
    rpcUrl: string,
    config: RadbotConfig,
    privateKey?: string
  ): RadbotNodeSDK {
    const provider = new ethers.JsonRpcProvider(rpcUrl);
    const signer = privateKey
      ? new ethers.Wallet(privateKey, provider)
      : undefined;

    return new RadbotNodeSDK({
      config,
      provider,
      signer,
    });
  }

  /**
   * Create SDK instance with WebSocket provider
   */
  static withWebSocketProvider(
    wsUrl: string,
    config: RadbotConfig,
    privateKey?: string
  ): RadbotNodeSDK {
    const provider = new ethers.WebSocketProvider(wsUrl);
    const signer = privateKey
      ? new ethers.Wallet(privateKey, provider)
      : undefined;

    return new RadbotNodeSDK({
      config,
      provider,
      signer,
    });
  }

  /**
   * Create SDK instance with Alchemy provider
   */
  static withAlchemyProvider(
    apiKey: string,
    config: RadbotConfig,
    privateKey?: string,
    network: string = "mainnet"
  ): RadbotNodeSDK {
    const provider = new ethers.AlchemyProvider(network, apiKey);
    const signer = privateKey
      ? new ethers.Wallet(privateKey, provider)
      : undefined;

    return new RadbotNodeSDK({
      config,
      provider,
      signer,
    });
  }

  /**
   * Create SDK instance with Infura provider
   */
  static withInfuraProvider(
    projectId: string,
    config: RadbotConfig,
    privateKey?: string,
    network: string = "mainnet"
  ): RadbotNodeSDK {
    const provider = new ethers.InfuraProvider(network, projectId);
    const signer = privateKey
      ? new ethers.Wallet(privateKey, provider)
      : undefined;

    return new RadbotNodeSDK({
      config,
      provider,
      signer,
    });
  }

  /**
   * Create SDK instance with custom provider
   */
  static withProvider(
    provider: ethers.Provider,
    config: RadbotConfig,
    privateKey?: string
  ): RadbotNodeSDK {
    const signer = privateKey
      ? new ethers.Wallet(privateKey, provider)
      : undefined;

    return new RadbotNodeSDK({
      config,
      provider,
      signer,
    });
  }

  /**
   * Set private key for signing transactions
   */
  setPrivateKey(privateKey: string): void {
    const signer = new ethers.Wallet(privateKey, this.getProvider());
    this.setSigner(signer);
  }

  /**
   * Get user account information
   */
  override async getUserAccount(
    address: string,
    options?: ReadOptions
  ): Promise<UserAccount> {
    return super.getUserAccount(address, options);
  }

  /**
   * Check if account exists
   */
  async accountExists(
    address: string,
    options?: ReadOptions
  ): Promise<boolean> {
    try {
      return await this.getContracts().protocol.accountExists(
        address,
        options || {}
      );
    } catch (error) {
      throw this.handleError(error, "CHECK_ACCOUNT_EXISTS_FAILED");
    }
  }

  /**
   * Set delegate for user account
   */
  async setDelegate(delegate: string, options?: WriteOptions): Promise<string> {
    if (!this.getSigner()) {
      throw new Error("Signer is required for setting delegate");
    }

    try {
      const tx = await this.getContracts().protocol.setDelegate(
        delegate,
        options || {}
      );
      const receipt = await tx.wait();
      options?.onSuccess?.(tx.hash);

      return tx.hash;
    } catch (error) {
      options?.onError?.(error as Error);
      throw this.handleError(error, "SET_DELEGATE_FAILED");
    }
  }

  /**
   * Check if address is a delegate for a user
   */
  async isDelegate(
    user: string,
    delegate: string,
    options?: ReadOptions
  ): Promise<boolean> {
    try {
      return await this.getContracts().protocol.isDelegate(
        user,
        delegate,
        options || {}
      );
    } catch (error) {
      throw this.handleError(error, "CHECK_DELEGATE_FAILED");
    }
  }

  /**
   * Get which user an address is a delegate for
   */
  async getDelegateUser(
    delegate: string,
    options?: ReadOptions
  ): Promise<string> {
    try {
      return await this.getContracts().protocol.getDelegateUser(
        delegate,
        options || {}
      );
    } catch (error) {
      throw this.handleError(error, "GET_DELEGATE_USER_FAILED");
    }
  }

  /**
   * Get user's active shares
   */
  async getUserActiveShares(
    user: string,
    options?: ReadOptions
  ): Promise<bigint> {
    try {
      return await this.getContracts().protocol.getUserActiveShares(
        user,
        options || {}
      );
    } catch (error) {
      throw this.handleError(error, "GET_USER_ACTIVE_SHARES_FAILED");
    }
  }

  /**
   * Get available shares to buy
   */
  async getAvailableShares(options?: ReadOptions): Promise<bigint> {
    try {
      return await this.getContracts().protocol.getAvailableShares(
        options || {}
      );
    } catch (error) {
      throw this.handleError(error, "GET_AVAILABLE_SHARES_FAILED");
    }
  }

  /**
   * Get user referral information
   */
  async getUserReferralInfo(
    user: string,
    options?: ReadOptions
  ): Promise<{ referrals: string[]; totalCount: bigint }> {
    try {
      const result = await this.getContracts().protocol.getUserReferralInfo(
        user,
        options || {}
      );

      return {
        referrals: result[0],
        totalCount: result[1],
      };
    } catch (error) {
      throw this.handleError(error, "GET_USER_REFERRAL_INFO_FAILED");
    }
  }

  /**
   * Get unclaimed referral rewards
   */
  async getUnclaimedReferralRewards(
    user: string,
    options?: ReadOptions
  ): Promise<bigint> {
    try {
      return await this.getContracts().referralManager.getUnclaimedRewards(
        user,
        options || {}
      );
    } catch (error) {
      throw this.handleError(error, "GET_UNCLAIMED_REFERRAL_REWARDS_FAILED");
    }
  }

  /**
   * Get user financial summary
   */
  async getUserHistory(
    user: string,
    options?: ReadOptions
  ): Promise<{
    totalSharesBought: bigint;
    totalSharesRedeemed: bigint;
    totalUSDCSpent: bigint;
    totalUSDCReceived: bigint;
    totalFeesPaid: bigint;
    totalYieldEarned: bigint;
    totalReferralRewards: bigint;
    netProfit: bigint;
  }> {
    try {
      const summary = await this.getContracts().protocol.getUserHistory(
        user,
        options || {}
      );

      return {
        totalSharesBought: summary.totalSharesBought,
        totalSharesRedeemed: summary.totalSharesRedeemed,
        totalUSDCSpent: summary.totalSpending,
        totalUSDCReceived: summary.totalEarnings,
        totalFeesPaid: 0n, // Not available in contract
        totalYieldEarned: summary.totalEarnings,
        totalReferralRewards: 0n, // Not available in contract
        netProfit: summary.netProfit,
      };
    } catch (error) {
      throw this.handleError(error, "GET_USER_HISTORY_FAILED");
    }
  }

  /**
   * Get oracle configuration
   */
  async getOracleConfig(options?: ReadOptions): Promise<{
    priceOracle: string;
    twapPeriod: number;
    maxSlippageBPS: bigint;
  }> {
    try {
      const [priceOracle, twapPeriod, maxSlippageBPS] = await Promise.all([
        this.getContracts().protocol.priceOracle(options || {}),
        this.getContracts().protocol.twapPeriod(options || {}),
        this.getContracts().protocol.maxSlippageBPS(options || {}),
      ]);

      return {
        priceOracle,
        twapPeriod: Number(twapPeriod),
        maxSlippageBPS,
      };
    } catch (error) {
      throw this.handleError(error, "GET_ORACLE_CONFIG_FAILED");
    }
  }

  /**
   * Check if user is active
   */
  async isUserActive(user: string, options?: ReadOptions): Promise<boolean> {
    try {
      return await this.getContracts().protocol.isUserActive(
        user,
        options || {}
      );
    } catch (error) {
      throw this.handleError(error, "CHECK_USER_ACTIVE_FAILED");
    }
  }

  /**
   * Check active status for multiple users
   */
  async checkActiveStatus(
    addresses: string[],
    options?: ReadOptions
  ): Promise<boolean[]> {
    try {
      return await this.getContracts().protocol.checkActiveStatus(
        addresses,
        options || {}
      );
    } catch (error) {
      throw this.handleError(error, "CHECK_ACTIVE_STATUS_FAILED");
    }
  }

  /**
   * Filter addresses to return only active users
   */
  async filterActiveUsers(
    addresses: string[],
    options?: ReadOptions
  ): Promise<string[]> {
    try {
      return await this.getContracts().protocol.filterActiveUsers(
        addresses,
        options || {}
      );
    } catch (error) {
      throw this.handleError(error, "FILTER_ACTIVE_USERS_FAILED");
    }
  }

  /**
   * Update yield for users (admin only)
   */
  async updateYield(
    users: string[],
    yieldAmounts: bigint[],
    options?: WriteOptions
  ): Promise<string> {
    if (!this.getSigner()) {
      throw new Error("Signer is required for updating yield");
    }

    try {
      const tx = await this.getContracts().protocol.updateYield(
        users,
        yieldAmounts,
        options || {}
      );

      options?.onPending?.(tx.hash);
      const receipt = await tx.wait();
      options?.onSuccess?.(tx.hash);

      return tx.hash;
    } catch (error) {
      options?.onError?.(error as Error);
      throw this.handleError(error, "UPDATE_YIELD_FAILED");
    }
  }

  /**
   * Distribute referral bonuses (admin only)
   */
  async distributeReferralBonuses(
    users: string[],
    bonusAmounts: bigint[],
    options?: WriteOptions
  ): Promise<string> {
    if (!this.getSigner()) {
      throw new Error("Signer is required for distributing referral bonuses");
    }

    try {
      const tx = await this.getContracts().protocol.distributeReferralBonuses(
        users,
        bonusAmounts,
        options || {}
      );

      options?.onPending?.(tx.hash);
      const receipt = await tx.wait();
      options?.onSuccess?.(tx.hash);

      return tx.hash;
    } catch (error) {
      options?.onError?.(error as Error);
      throw this.handleError(error, "DISTRIBUTE_REFERRAL_BONUSES_FAILED");
    }
  }

  /**
   * Update oracle configuration (admin only)
   */
  async updateOracleConfig(
    newOracle: string,
    newTwapPeriod: number,
    newMaxSlippageBPS: bigint,
    options?: WriteOptions
  ): Promise<string> {
    if (!this.getSigner()) {
      throw new Error("Signer is required for updating oracle config");
    }

    try {
      const tx = await this.getContracts().protocol.updateOracleConfig(
        newOracle,
        newTwapPeriod,
        newMaxSlippageBPS,
        options || {}
      );

      options?.onPending?.(tx.hash);
      const receipt = await tx.wait();
      options?.onSuccess?.(tx.hash);

      return tx.hash;
    } catch (error) {
      options?.onError?.(error as Error);
      throw this.handleError(error, "UPDATE_ORACLE_CONFIG_FAILED");
    }
  }

  /**
   * Get USDC balance for user
   */
  async getUSDCBalance(user: string, options?: ReadOptions): Promise<bigint> {
    try {
      return await this.getContracts().usdcToken.balanceOf(user, options || {});
    } catch (error) {
      throw this.handleError(error, "GET_USDC_BALANCE_FAILED");
    }
  }

  /**
   * Get RADT balance for user
   */
  async getRADTBalance(user: string, options?: ReadOptions): Promise<bigint> {
    try {
      return await this.getContracts().radtToken.balanceOf(user, options || {});
    } catch (error) {
      throw this.handleError(error, "GET_RADT_BALANCE_FAILED");
    }
  }

  /**
   * Get sRADT balance for user
   */
  async getSRADTBalance(user: string, options?: ReadOptions): Promise<bigint> {
    try {
      return await this.getContracts().sRadtToken.balanceOf(
        user,
        options || {}
      );
    } catch (error) {
      throw this.handleError(error, "GET_SRADT_BALANCE_FAILED");
    }
  }

  /**
   * Approve USDC spending for protocol
   */
  async approveUSDC(amount: bigint, options?: WriteOptions): Promise<string> {
    if (!this.getSigner()) {
      throw new Error("Signer is required for approving USDC");
    }

    try {
      const tx = await this.getContracts().usdcToken.approve(
        this.getConfig().protocolAddress,
        amount,
        options || {}
      );

      options?.onPending?.(tx.hash);
      const receipt = await tx.wait();
      options?.onSuccess?.(tx.hash);

      return tx.hash;
    } catch (error) {
      options?.onError?.(error as Error);
      throw this.handleError(error, "APPROVE_USDC_FAILED");
    }
  }

  /**
   * Get USDC allowance for protocol
   */
  async getUSDCAllowance(
    owner: string,
    options?: ReadOptions
  ): Promise<bigint> {
    try {
      return await this.getContracts().usdcToken.allowance(
        owner,
        this.getConfig().protocolAddress,
        options || {}
      );
    } catch (error) {
      throw this.handleError(error, "GET_USDC_ALLOWANCE_FAILED");
    }
  }

  /**
   * Batch operations for multiple users
   */
  async batchGetUserAccounts(
    addresses: string[],
    options?: ReadOptions
  ): Promise<Map<string, UserAccount>> {
    const results = new Map<string, UserAccount>();

    await Promise.all(
      addresses.map(async (address) => {
        try {
          const account = await this.getUserAccount(address, options);
          results.set(address, account);
        } catch (error) {
          console.warn(`Failed to get account for ${address}:`, error);
        }
      })
    );

    return results;
  }

  /**
   * Batch operations for share costs
   */
  async batchGetSharePurchaseCosts(
    shareAmounts: bigint[],
    options?: ReadOptions
  ): Promise<Map<bigint, SharePurchaseCost>> {
    const results = new Map<bigint, SharePurchaseCost>();

    await Promise.all(
      shareAmounts.map(async (amount) => {
        try {
          const cost = await this.getSharePurchaseCost(amount, options);
          results.set(amount, cost);
        } catch (error) {
          console.warn(`Failed to get purchase cost for ${amount}:`, error);
        }
      })
    );

    return results;
  }

  /**
   * Batch operations for share redemption costs
   */
  async batchGetShareRedemptionCosts(
    shareAmounts: bigint[],
    options?: ReadOptions
  ): Promise<Map<bigint, ShareRedemptionCost>> {
    const results = new Map<bigint, ShareRedemptionCost>();

    await Promise.all(
      shareAmounts.map(async (amount) => {
        try {
          const cost = await this.getShareRedemptionCost(amount, options);
          results.set(amount, cost);
        } catch (error) {
          console.warn(`Failed to get redemption cost for ${amount}:`, error);
        }
      })
    );

    return results;
  }

  /**
   * Get current block number
   */
  async getBlockNumber(): Promise<bigint> {
    const blockNumber = await this.getProvider().getBlockNumber();
    return toBigInt(blockNumber);
  }

  /**
   * Get current gas price
   */
  async getGasPrice(): Promise<bigint> {
    return await this.getProvider()
      .getFeeData()
      .then((fee) => fee.gasPrice || 0n);
  }

  /**
   * Estimate gas for a transaction
   */
  async estimateGas(to: string, data: string, value?: bigint): Promise<bigint> {
    return await this.getProvider().estimateGas({
      to,
      data,
      value: value || 0n,
    });
  }
}
