import type { BaseContract, BigNumberish, BytesLike, FunctionFragment, Result, Interface, EventFragment, AddressLike, ContractRunner, ContractMethod, Listener } from "ethers";
import type { TypedContractEvent, TypedDeferredTopicFilter, TypedEventLog, TypedLogDescription, TypedListener, TypedContractMethod } from "../../common.js";
export declare namespace IUserFinancialSummary {
    type UserFinancialSummaryStruct = {
        totalEarnings: BigNumberish;
        totalSpending: BigNumberish;
        totalSharesBought: BigNumberish;
        totalSharesRedeemed: BigNumberish;
        avgBuyPrice: BigNumberish;
        avgSellPrice: BigNumberish;
        netProfit: BigNumberish;
        lastUpdateTime: BigNumberish;
    };
    type UserFinancialSummaryStructOutput = [totalEarnings: bigint, totalSpending: bigint, totalSharesBought: bigint, totalSharesRedeemed: bigint, avgBuyPrice: bigint, avgSellPrice: bigint, netProfit: bigint, lastUpdateTime: bigint] & {
        totalEarnings: bigint;
        totalSpending: bigint;
        totalSharesBought: bigint;
        totalSharesRedeemed: bigint;
        avgBuyPrice: bigint;
        avgSellPrice: bigint;
        netProfit: bigint;
        lastUpdateTime: bigint;
    };
}
export interface RadbotProtocolInterface extends Interface {
    getFunction(nameOrSignature: "ADMIN_ROLE" | "BASIS_POINTS" | "DEFAULT_ADMIN_ROLE" | "FEE_PERCENTAGE" | "MAX_SHARES" | "REFERRAL_BONUS_PERCENTAGE" | "YIELD_CLAIM_DELAY" | "accountExists" | "accounts" | "addAdmin" | "buyShares" | "checkActiveStatus" | "claimReferralRewards" | "claimYield" | "createAccount" | "delegateToUser" | "distributeReferralBonuses" | "filterActiveUsers" | "getAvailableShares" | "getDelegateUser" | "getRoleAdmin" | "getSharePurchaseCost" | "getShareRedemptionCost" | "getUserAccountInfo" | "getUserActiveShares" | "getUserHistory" | "getUserReferralInfo" | "grantRole" | "hasRole" | "historyManager" | "isActiveUser" | "isDelegate" | "isRegisteredUser" | "isUserActive" | "maxSlippageBPS" | "priceOracle" | "radBotPool" | "radtToken" | "redeemShares" | "referralManager" | "removeAdmin" | "renounceRole" | "revokeRole" | "sRADTToken" | "setDelegate" | "setPriceOracle" | "shareManager" | "supportsInterface" | "totalActiveUsers" | "totalSharesIssued" | "totalUsers" | "treasuryVault" | "twapPeriod" | "updateOracleConfig" | "updateYield" | "usdcToken" | "usernameTaken"): FunctionFragment;
    getEvent(nameOrSignatureOrTopic: "AccountCreated" | "ActiveUserStatusChanged" | "AdminAdded" | "AdminRemoved" | "DelegateSet" | "FeeTreasuryUpdated" | "ReferralBonusDistributed" | "ReferralRelationshipEstablished" | "ReferralRewardClaimed" | "ReferralUsed" | "RoleAdminChanged" | "RoleGranted" | "RoleRevoked" | "SharesBought" | "SharesRedeemed" | "YieldBufferUpdated" | "YieldClaimed" | "YieldDistributed"): EventFragment;
    encodeFunctionData(functionFragment: 'ADMIN_ROLE', values?: undefined): string;
    encodeFunctionData(functionFragment: 'BASIS_POINTS', values?: undefined): string;
    encodeFunctionData(functionFragment: 'DEFAULT_ADMIN_ROLE', values?: undefined): string;
    encodeFunctionData(functionFragment: 'FEE_PERCENTAGE', values?: undefined): string;
    encodeFunctionData(functionFragment: 'MAX_SHARES', values?: undefined): string;
    encodeFunctionData(functionFragment: 'REFERRAL_BONUS_PERCENTAGE', values?: undefined): string;
    encodeFunctionData(functionFragment: 'YIELD_CLAIM_DELAY', values?: undefined): string;
    encodeFunctionData(functionFragment: 'accountExists', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'accounts', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'addAdmin', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'buyShares', values: [BigNumberish, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'checkActiveStatus', values: [AddressLike[]]): string;
    encodeFunctionData(functionFragment: 'claimReferralRewards', values?: undefined): string;
    encodeFunctionData(functionFragment: 'claimYield', values?: undefined): string;
    encodeFunctionData(functionFragment: 'createAccount', values: [BytesLike, AddressLike]): string;
    encodeFunctionData(functionFragment: 'delegateToUser', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'distributeReferralBonuses', values: [AddressLike[], BigNumberish[]]): string;
    encodeFunctionData(functionFragment: 'filterActiveUsers', values: [AddressLike[]]): string;
    encodeFunctionData(functionFragment: 'getAvailableShares', values?: undefined): string;
    encodeFunctionData(functionFragment: 'getDelegateUser', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'getRoleAdmin', values: [BytesLike]): string;
    encodeFunctionData(functionFragment: 'getSharePurchaseCost', values: [BigNumberish]): string;
    encodeFunctionData(functionFragment: 'getShareRedemptionCost', values: [BigNumberish]): string;
    encodeFunctionData(functionFragment: 'getUserAccountInfo', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'getUserActiveShares', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'getUserHistory', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'getUserReferralInfo', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'grantRole', values: [BytesLike, AddressLike]): string;
    encodeFunctionData(functionFragment: 'hasRole', values: [BytesLike, AddressLike]): string;
    encodeFunctionData(functionFragment: 'historyManager', values?: undefined): string;
    encodeFunctionData(functionFragment: 'isActiveUser', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'isDelegate', values: [AddressLike, AddressLike]): string;
    encodeFunctionData(functionFragment: 'isRegisteredUser', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'isUserActive', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'maxSlippageBPS', values?: undefined): string;
    encodeFunctionData(functionFragment: 'priceOracle', values?: undefined): string;
    encodeFunctionData(functionFragment: 'radBotPool', values?: undefined): string;
    encodeFunctionData(functionFragment: 'radtToken', values?: undefined): string;
    encodeFunctionData(functionFragment: 'redeemShares', values: [BigNumberish, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'referralManager', values?: undefined): string;
    encodeFunctionData(functionFragment: 'removeAdmin', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'renounceRole', values: [BytesLike, AddressLike]): string;
    encodeFunctionData(functionFragment: 'revokeRole', values: [BytesLike, AddressLike]): string;
    encodeFunctionData(functionFragment: 'sRADTToken', values?: undefined): string;
    encodeFunctionData(functionFragment: 'setDelegate', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'setPriceOracle', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'shareManager', values?: undefined): string;
    encodeFunctionData(functionFragment: 'supportsInterface', values: [BytesLike]): string;
    encodeFunctionData(functionFragment: 'totalActiveUsers', values?: undefined): string;
    encodeFunctionData(functionFragment: 'totalSharesIssued', values?: undefined): string;
    encodeFunctionData(functionFragment: 'totalUsers', values?: undefined): string;
    encodeFunctionData(functionFragment: 'treasuryVault', values?: undefined): string;
    encodeFunctionData(functionFragment: 'twapPeriod', values?: undefined): string;
    encodeFunctionData(functionFragment: 'updateOracleConfig', values: [AddressLike, BigNumberish, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'updateYield', values: [AddressLike[], BigNumberish[]]): string;
    encodeFunctionData(functionFragment: 'usdcToken', values?: undefined): string;
    encodeFunctionData(functionFragment: 'usernameTaken', values: [BytesLike]): string;
    decodeFunctionResult(functionFragment: 'ADMIN_ROLE', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'BASIS_POINTS', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'DEFAULT_ADMIN_ROLE', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'FEE_PERCENTAGE', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'MAX_SHARES', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'REFERRAL_BONUS_PERCENTAGE', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'YIELD_CLAIM_DELAY', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'accountExists', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'accounts', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'addAdmin', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'buyShares', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'checkActiveStatus', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'claimReferralRewards', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'claimYield', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'createAccount', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'delegateToUser', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'distributeReferralBonuses', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'filterActiveUsers', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getAvailableShares', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getDelegateUser', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getRoleAdmin', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getSharePurchaseCost', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getShareRedemptionCost', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getUserAccountInfo', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getUserActiveShares', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getUserHistory', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getUserReferralInfo', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'grantRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'hasRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'historyManager', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'isActiveUser', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'isDelegate', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'isRegisteredUser', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'isUserActive', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'maxSlippageBPS', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'priceOracle', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'radBotPool', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'radtToken', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'redeemShares', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'referralManager', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'removeAdmin', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'renounceRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'revokeRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'sRADTToken', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'setDelegate', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'setPriceOracle', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'shareManager', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'supportsInterface', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'totalActiveUsers', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'totalSharesIssued', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'totalUsers', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'treasuryVault', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'twapPeriod', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'updateOracleConfig', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'updateYield', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'usdcToken', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'usernameTaken', data: BytesLike): Result;
}
export declare namespace AccountCreatedEvent {
    type InputTuple = [user: AddressLike, username: BytesLike];
    type OutputTuple = [user: string, username: string];
    interface OutputObject {
        user: string;
        username: string;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace ActiveUserStatusChangedEvent {
    type InputTuple = [user: AddressLike, isActive: boolean, activeShares: BigNumberish];
    type OutputTuple = [user: string, isActive: boolean, activeShares: bigint];
    interface OutputObject {
        user: string;
        isActive: boolean;
        activeShares: bigint;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace AdminAddedEvent {
    type InputTuple = [admin: AddressLike];
    type OutputTuple = [admin: string];
    interface OutputObject {
        admin: string;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace AdminRemovedEvent {
    type InputTuple = [admin: AddressLike];
    type OutputTuple = [admin: string];
    interface OutputObject {
        admin: string;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace DelegateSetEvent {
    type InputTuple = [user: AddressLike, delegate: AddressLike];
    type OutputTuple = [user: string, delegate: string];
    interface OutputObject {
        user: string;
        delegate: string;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace FeeTreasuryUpdatedEvent {
    type InputTuple = [newTreasury: AddressLike];
    type OutputTuple = [newTreasury: string];
    interface OutputObject {
        newTreasury: string;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace ReferralBonusDistributedEvent {
    type InputTuple = [totalReferrers: BigNumberish, totalBonusAmount: BigNumberish];
    type OutputTuple = [totalReferrers: bigint, totalBonusAmount: bigint];
    interface OutputObject {
        totalReferrers: bigint;
        totalBonusAmount: bigint;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace ReferralRelationshipEstablishedEvent {
    type InputTuple = [referee: AddressLike, referrer: AddressLike];
    type OutputTuple = [referee: string, referrer: string];
    interface OutputObject {
        referee: string;
        referrer: string;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace ReferralRewardClaimedEvent {
    type InputTuple = [referrer: AddressLike, amount: BigNumberish];
    type OutputTuple = [referrer: string, amount: bigint];
    interface OutputObject {
        referrer: string;
        amount: bigint;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace ReferralUsedEvent {
    type InputTuple = [referee: AddressLike, referrer: AddressLike, rewardAmount: BigNumberish];
    type OutputTuple = [referee: string, referrer: string, rewardAmount: bigint];
    interface OutputObject {
        referee: string;
        referrer: string;
        rewardAmount: bigint;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace RoleAdminChangedEvent {
    type InputTuple = [role: BytesLike, previousAdminRole: BytesLike, newAdminRole: BytesLike];
    type OutputTuple = [role: string, previousAdminRole: string, newAdminRole: string];
    interface OutputObject {
        role: string;
        previousAdminRole: string;
        newAdminRole: string;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace RoleGrantedEvent {
    type InputTuple = [role: BytesLike, account: AddressLike, sender: AddressLike];
    type OutputTuple = [role: string, account: string, sender: string];
    interface OutputObject {
        role: string;
        account: string;
        sender: string;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace RoleRevokedEvent {
    type InputTuple = [role: BytesLike, account: AddressLike, sender: AddressLike];
    type OutputTuple = [role: string, account: string, sender: string];
    interface OutputObject {
        role: string;
        account: string;
        sender: string;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace SharesBoughtEvent {
    type InputTuple = [user: AddressLike, shareAmount: BigNumberish, totalCost: BigNumberish, fees: BigNumberish];
    type OutputTuple = [user: string, shareAmount: bigint, totalCost: bigint, fees: bigint];
    interface OutputObject {
        user: string;
        shareAmount: bigint;
        totalCost: bigint;
        fees: bigint;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace SharesRedeemedEvent {
    type InputTuple = [user: AddressLike, shareId: BigNumberish, shareAmount: BigNumberish, redeemValue: BigNumberish, fees: BigNumberish];
    type OutputTuple = [user: string, shareId: bigint, shareAmount: bigint, redeemValue: bigint, fees: bigint];
    interface OutputObject {
        user: string;
        shareId: bigint;
        shareAmount: bigint;
        redeemValue: bigint;
        fees: bigint;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace YieldBufferUpdatedEvent {
    type InputTuple = [newBuffer: BigNumberish, amount: BigNumberish, isAddition: boolean];
    type OutputTuple = [newBuffer: bigint, amount: bigint, isAddition: boolean];
    interface OutputObject {
        newBuffer: bigint;
        amount: bigint;
        isAddition: boolean;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace YieldClaimedEvent {
    type InputTuple = [user: AddressLike, amount: BigNumberish];
    type OutputTuple = [user: string, amount: bigint];
    interface OutputObject {
        user: string;
        amount: bigint;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace YieldDistributedEvent {
    type InputTuple = [totalUsers: BigNumberish, totalYieldAmount: BigNumberish];
    type OutputTuple = [totalUsers: bigint, totalYieldAmount: bigint];
    interface OutputObject {
        totalUsers: bigint;
        totalYieldAmount: bigint;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export interface RadbotProtocol extends BaseContract {
    connect(runner?: ContractRunner | null): RadbotProtocol;
    waitForDeployment(): Promise<this>;
    interface: RadbotProtocolInterface;
    queryFilter<TCEvent extends TypedContractEvent>(event: TCEvent, fromBlockOrBlockhash?: string | number | undefined, toBlock?: string | number | undefined): Promise<Array<TypedEventLog<TCEvent>>>;
    queryFilter<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, fromBlockOrBlockhash?: string | number | undefined, toBlock?: string | number | undefined): Promise<Array<TypedEventLog<TCEvent>>>;
    on<TCEvent extends TypedContractEvent>(event: TCEvent, listener: TypedListener<TCEvent>): Promise<this>;
    on<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, listener: TypedListener<TCEvent>): Promise<this>;
    once<TCEvent extends TypedContractEvent>(event: TCEvent, listener: TypedListener<TCEvent>): Promise<this>;
    once<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, listener: TypedListener<TCEvent>): Promise<this>;
    listeners<TCEvent extends TypedContractEvent>(event: TCEvent): Promise<Array<TypedListener<TCEvent>>>;
    listeners(eventName?: string): Promise<Array<Listener>>;
    removeAllListeners<TCEvent extends TypedContractEvent>(event?: TCEvent): Promise<this>;
    ADMIN_ROLE: TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    BASIS_POINTS: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    DEFAULT_ADMIN_ROLE: TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    FEE_PERCENTAGE: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    MAX_SHARES: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    REFERRAL_BONUS_PERCENTAGE: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    YIELD_CLAIM_DELAY: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    accountExists: TypedContractMethod<[
        _user: AddressLike
    ], [
        boolean
    ], 'view'>;
    accounts: TypedContractMethod<[
        arg0: AddressLike
    ], [
        [string, boolean, bigint, bigint, string] & {
            username: string;
            exists: boolean;
            totalYieldEarned: bigint;
            firstSharePurchase: bigint;
            delegate: string;
        }
    ], 'view'>;
    addAdmin: TypedContractMethod<[
        _admin: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    buyShares: TypedContractMethod<[
        _shareAmount: BigNumberish,
        _maxUSDCAmount: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    checkActiveStatus: TypedContractMethod<[
        _addresses: AddressLike[]
    ], [
        boolean[]
    ], 'view'>;
    claimReferralRewards: TypedContractMethod<[
    ], [
        void
    ], 'nonpayable'>;
    claimYield: TypedContractMethod<[
    ], [
        void
    ], 'nonpayable'>;
    createAccount: TypedContractMethod<[
        _username: BytesLike,
        _referrer: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    delegateToUser: TypedContractMethod<[
        arg0: AddressLike
    ], [
        string
    ], 'view'>;
    distributeReferralBonuses: TypedContractMethod<[
        _users: AddressLike[],
        _bonusAmounts: BigNumberish[]
    ], [
        void
    ], 'nonpayable'>;
    filterActiveUsers: TypedContractMethod<[
        _addresses: AddressLike[]
    ], [
        string[]
    ], 'view'>;
    getAvailableShares: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getDelegateUser: TypedContractMethod<[
        _delegate: AddressLike
    ], [
        string
    ], 'view'>;
    getRoleAdmin: TypedContractMethod<[
        role: BytesLike
    ], [
        string
    ], 'view'>;
    getSharePurchaseCost: TypedContractMethod<[
        _shareAmount: BigNumberish
    ], [
        [bigint, bigint, bigint]
    ], 'view'>;
    getShareRedemptionCost: TypedContractMethod<[
        _shareAmount: BigNumberish
    ], [
        [bigint, bigint, bigint]
    ], 'view'>;
    getUserAccountInfo: TypedContractMethod<[
        _address: AddressLike
    ], [
        [string, bigint, bigint, string] & {
            username: string;
            totalYieldEarned: bigint;
            firstSharePurchase: bigint;
            delegate: string;
        }
    ], 'view'>;
    getUserActiveShares: TypedContractMethod<[
        _user: AddressLike
    ], [
        bigint
    ], 'view'>;
    getUserHistory: TypedContractMethod<[
        _user: AddressLike
    ], [
        IUserFinancialSummary.UserFinancialSummaryStructOutput
    ], 'view'>;
    getUserReferralInfo: TypedContractMethod<[
        _user: AddressLike
    ], [
        [string[], bigint] & {
            referrals: string[];
            totalCount: bigint;
        }
    ], 'view'>;
    grantRole: TypedContractMethod<[
        role: BytesLike,
        account: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    hasRole: TypedContractMethod<[
        role: BytesLike,
        account: AddressLike
    ], [
        boolean
    ], 'view'>;
    historyManager: TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    isActiveUser: TypedContractMethod<[
        arg0: AddressLike
    ], [
        boolean
    ], 'view'>;
    isDelegate: TypedContractMethod<[
        _user: AddressLike,
        _delegate: AddressLike
    ], [
        boolean
    ], 'view'>;
    isRegisteredUser: TypedContractMethod<[
        arg0: AddressLike
    ], [
        boolean
    ], 'view'>;
    isUserActive: TypedContractMethod<[
        _user: AddressLike
    ], [
        boolean
    ], 'view'>;
    maxSlippageBPS: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    priceOracle: TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    radBotPool: TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    radtToken: TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    redeemShares: TypedContractMethod<[
        _shareId: BigNumberish,
        _minUSDCAmount: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    referralManager: TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    removeAdmin: TypedContractMethod<[
        _admin: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    renounceRole: TypedContractMethod<[
        role: BytesLike,
        callerConfirmation: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    revokeRole: TypedContractMethod<[
        role: BytesLike,
        account: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    sRADTToken: TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    setDelegate: TypedContractMethod<[
        _delegate: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    setPriceOracle: TypedContractMethod<[
        _priceOracle: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    shareManager: TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    supportsInterface: TypedContractMethod<[
        interfaceId: BytesLike
    ], [
        boolean
    ], 'view'>;
    totalActiveUsers: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    totalSharesIssued: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    totalUsers: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    treasuryVault: TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    twapPeriod: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    updateOracleConfig: TypedContractMethod<[
        _newOracle: AddressLike,
        _newTwapPeriod: BigNumberish,
        _newMaxSlippageBPS: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    updateYield: TypedContractMethod<[
        _users: AddressLike[],
        _yieldAmounts: BigNumberish[]
    ], [
        void
    ], 'nonpayable'>;
    usdcToken: TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    usernameTaken: TypedContractMethod<[
        arg0: BytesLike
    ], [
        boolean
    ], 'view'>;
    getFunction<T extends ContractMethod = ContractMethod>(key: string | FunctionFragment): T;
    getFunction(nameOrSignature: 'ADMIN_ROLE'): TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    getFunction(nameOrSignature: 'BASIS_POINTS'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'DEFAULT_ADMIN_ROLE'): TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    getFunction(nameOrSignature: 'FEE_PERCENTAGE'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'MAX_SHARES'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'REFERRAL_BONUS_PERCENTAGE'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'YIELD_CLAIM_DELAY'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'accountExists'): TypedContractMethod<[
        _user: AddressLike
    ], [
        boolean
    ], 'view'>;
    getFunction(nameOrSignature: 'accounts'): TypedContractMethod<[
        arg0: AddressLike
    ], [
        [string, boolean, bigint, bigint, string] & {
            username: string;
            exists: boolean;
            totalYieldEarned: bigint;
            firstSharePurchase: bigint;
            delegate: string;
        }
    ], 'view'>;
    getFunction(nameOrSignature: 'addAdmin'): TypedContractMethod<[
        _admin: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'buyShares'): TypedContractMethod<[
        _shareAmount: BigNumberish,
        _maxUSDCAmount: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'checkActiveStatus'): TypedContractMethod<[
        _addresses: AddressLike[]
    ], [
        boolean[]
    ], 'view'>;
    getFunction(nameOrSignature: 'claimReferralRewards'): TypedContractMethod<[
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'claimYield'): TypedContractMethod<[
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'createAccount'): TypedContractMethod<[
        _username: BytesLike,
        _referrer: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'delegateToUser'): TypedContractMethod<[
        arg0: AddressLike
    ], [
        string
    ], 'view'>;
    getFunction(nameOrSignature: 'distributeReferralBonuses'): TypedContractMethod<[
        _users: AddressLike[],
        _bonusAmounts: BigNumberish[]
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'filterActiveUsers'): TypedContractMethod<[
        _addresses: AddressLike[]
    ], [
        string[]
    ], 'view'>;
    getFunction(nameOrSignature: 'getAvailableShares'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'getDelegateUser'): TypedContractMethod<[
        _delegate: AddressLike
    ], [
        string
    ], 'view'>;
    getFunction(nameOrSignature: 'getRoleAdmin'): TypedContractMethod<[
        role: BytesLike
    ], [
        string
    ], 'view'>;
    getFunction(nameOrSignature: 'getSharePurchaseCost'): TypedContractMethod<[
        _shareAmount: BigNumberish
    ], [
        [bigint, bigint, bigint]
    ], 'view'>;
    getFunction(nameOrSignature: 'getShareRedemptionCost'): TypedContractMethod<[
        _shareAmount: BigNumberish
    ], [
        [bigint, bigint, bigint]
    ], 'view'>;
    getFunction(nameOrSignature: 'getUserAccountInfo'): TypedContractMethod<[
        _address: AddressLike
    ], [
        [string, bigint, bigint, string] & {
            username: string;
            totalYieldEarned: bigint;
            firstSharePurchase: bigint;
            delegate: string;
        }
    ], 'view'>;
    getFunction(nameOrSignature: 'getUserActiveShares'): TypedContractMethod<[
        _user: AddressLike
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'getUserHistory'): TypedContractMethod<[
        _user: AddressLike
    ], [
        IUserFinancialSummary.UserFinancialSummaryStructOutput
    ], 'view'>;
    getFunction(nameOrSignature: 'getUserReferralInfo'): TypedContractMethod<[
        _user: AddressLike
    ], [
        [string[], bigint] & {
            referrals: string[];
            totalCount: bigint;
        }
    ], 'view'>;
    getFunction(nameOrSignature: 'grantRole'): TypedContractMethod<[
        role: BytesLike,
        account: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'hasRole'): TypedContractMethod<[
        role: BytesLike,
        account: AddressLike
    ], [
        boolean
    ], 'view'>;
    getFunction(nameOrSignature: 'historyManager'): TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    getFunction(nameOrSignature: 'isActiveUser'): TypedContractMethod<[
        arg0: AddressLike
    ], [
        boolean
    ], 'view'>;
    getFunction(nameOrSignature: 'isDelegate'): TypedContractMethod<[
        _user: AddressLike,
        _delegate: AddressLike
    ], [
        boolean
    ], 'view'>;
    getFunction(nameOrSignature: 'isRegisteredUser'): TypedContractMethod<[
        arg0: AddressLike
    ], [
        boolean
    ], 'view'>;
    getFunction(nameOrSignature: 'isUserActive'): TypedContractMethod<[
        _user: AddressLike
    ], [
        boolean
    ], 'view'>;
    getFunction(nameOrSignature: 'maxSlippageBPS'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'priceOracle'): TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    getFunction(nameOrSignature: 'radBotPool'): TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    getFunction(nameOrSignature: 'radtToken'): TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    getFunction(nameOrSignature: 'redeemShares'): TypedContractMethod<[
        _shareId: BigNumberish,
        _minUSDCAmount: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'referralManager'): TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    getFunction(nameOrSignature: 'removeAdmin'): TypedContractMethod<[
        _admin: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'renounceRole'): TypedContractMethod<[
        role: BytesLike,
        callerConfirmation: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'revokeRole'): TypedContractMethod<[
        role: BytesLike,
        account: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'sRADTToken'): TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    getFunction(nameOrSignature: 'setDelegate'): TypedContractMethod<[
        _delegate: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'setPriceOracle'): TypedContractMethod<[
        _priceOracle: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'shareManager'): TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    getFunction(nameOrSignature: 'supportsInterface'): TypedContractMethod<[
        interfaceId: BytesLike
    ], [
        boolean
    ], 'view'>;
    getFunction(nameOrSignature: 'totalActiveUsers'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'totalSharesIssued'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'totalUsers'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'treasuryVault'): TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    getFunction(nameOrSignature: 'twapPeriod'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'updateOracleConfig'): TypedContractMethod<[
        _newOracle: AddressLike,
        _newTwapPeriod: BigNumberish,
        _newMaxSlippageBPS: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'updateYield'): TypedContractMethod<[
        _users: AddressLike[],
        _yieldAmounts: BigNumberish[]
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'usdcToken'): TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    getFunction(nameOrSignature: 'usernameTaken'): TypedContractMethod<[
        arg0: BytesLike
    ], [
        boolean
    ], 'view'>;
    getEvent(key: 'AccountCreated'): TypedContractEvent<AccountCreatedEvent.InputTuple, AccountCreatedEvent.OutputTuple, AccountCreatedEvent.OutputObject>;
    getEvent(key: 'ActiveUserStatusChanged'): TypedContractEvent<ActiveUserStatusChangedEvent.InputTuple, ActiveUserStatusChangedEvent.OutputTuple, ActiveUserStatusChangedEvent.OutputObject>;
    getEvent(key: 'AdminAdded'): TypedContractEvent<AdminAddedEvent.InputTuple, AdminAddedEvent.OutputTuple, AdminAddedEvent.OutputObject>;
    getEvent(key: 'AdminRemoved'): TypedContractEvent<AdminRemovedEvent.InputTuple, AdminRemovedEvent.OutputTuple, AdminRemovedEvent.OutputObject>;
    getEvent(key: 'DelegateSet'): TypedContractEvent<DelegateSetEvent.InputTuple, DelegateSetEvent.OutputTuple, DelegateSetEvent.OutputObject>;
    getEvent(key: 'FeeTreasuryUpdated'): TypedContractEvent<FeeTreasuryUpdatedEvent.InputTuple, FeeTreasuryUpdatedEvent.OutputTuple, FeeTreasuryUpdatedEvent.OutputObject>;
    getEvent(key: 'ReferralBonusDistributed'): TypedContractEvent<ReferralBonusDistributedEvent.InputTuple, ReferralBonusDistributedEvent.OutputTuple, ReferralBonusDistributedEvent.OutputObject>;
    getEvent(key: 'ReferralRelationshipEstablished'): TypedContractEvent<ReferralRelationshipEstablishedEvent.InputTuple, ReferralRelationshipEstablishedEvent.OutputTuple, ReferralRelationshipEstablishedEvent.OutputObject>;
    getEvent(key: 'ReferralRewardClaimed'): TypedContractEvent<ReferralRewardClaimedEvent.InputTuple, ReferralRewardClaimedEvent.OutputTuple, ReferralRewardClaimedEvent.OutputObject>;
    getEvent(key: 'ReferralUsed'): TypedContractEvent<ReferralUsedEvent.InputTuple, ReferralUsedEvent.OutputTuple, ReferralUsedEvent.OutputObject>;
    getEvent(key: 'RoleAdminChanged'): TypedContractEvent<RoleAdminChangedEvent.InputTuple, RoleAdminChangedEvent.OutputTuple, RoleAdminChangedEvent.OutputObject>;
    getEvent(key: 'RoleGranted'): TypedContractEvent<RoleGrantedEvent.InputTuple, RoleGrantedEvent.OutputTuple, RoleGrantedEvent.OutputObject>;
    getEvent(key: 'RoleRevoked'): TypedContractEvent<RoleRevokedEvent.InputTuple, RoleRevokedEvent.OutputTuple, RoleRevokedEvent.OutputObject>;
    getEvent(key: 'SharesBought'): TypedContractEvent<SharesBoughtEvent.InputTuple, SharesBoughtEvent.OutputTuple, SharesBoughtEvent.OutputObject>;
    getEvent(key: 'SharesRedeemed'): TypedContractEvent<SharesRedeemedEvent.InputTuple, SharesRedeemedEvent.OutputTuple, SharesRedeemedEvent.OutputObject>;
    getEvent(key: 'YieldBufferUpdated'): TypedContractEvent<YieldBufferUpdatedEvent.InputTuple, YieldBufferUpdatedEvent.OutputTuple, YieldBufferUpdatedEvent.OutputObject>;
    getEvent(key: 'YieldClaimed'): TypedContractEvent<YieldClaimedEvent.InputTuple, YieldClaimedEvent.OutputTuple, YieldClaimedEvent.OutputObject>;
    getEvent(key: 'YieldDistributed'): TypedContractEvent<YieldDistributedEvent.InputTuple, YieldDistributedEvent.OutputTuple, YieldDistributedEvent.OutputObject>;
    filters: {
        'AccountCreated(address,bytes16)': TypedContractEvent<AccountCreatedEvent.InputTuple, AccountCreatedEvent.OutputTuple, AccountCreatedEvent.OutputObject>;
        AccountCreated: TypedContractEvent<AccountCreatedEvent.InputTuple, AccountCreatedEvent.OutputTuple, AccountCreatedEvent.OutputObject>;
        'ActiveUserStatusChanged(address,bool,uint256)': TypedContractEvent<ActiveUserStatusChangedEvent.InputTuple, ActiveUserStatusChangedEvent.OutputTuple, ActiveUserStatusChangedEvent.OutputObject>;
        ActiveUserStatusChanged: TypedContractEvent<ActiveUserStatusChangedEvent.InputTuple, ActiveUserStatusChangedEvent.OutputTuple, ActiveUserStatusChangedEvent.OutputObject>;
        'AdminAdded(address)': TypedContractEvent<AdminAddedEvent.InputTuple, AdminAddedEvent.OutputTuple, AdminAddedEvent.OutputObject>;
        AdminAdded: TypedContractEvent<AdminAddedEvent.InputTuple, AdminAddedEvent.OutputTuple, AdminAddedEvent.OutputObject>;
        'AdminRemoved(address)': TypedContractEvent<AdminRemovedEvent.InputTuple, AdminRemovedEvent.OutputTuple, AdminRemovedEvent.OutputObject>;
        AdminRemoved: TypedContractEvent<AdminRemovedEvent.InputTuple, AdminRemovedEvent.OutputTuple, AdminRemovedEvent.OutputObject>;
        'DelegateSet(address,address)': TypedContractEvent<DelegateSetEvent.InputTuple, DelegateSetEvent.OutputTuple, DelegateSetEvent.OutputObject>;
        DelegateSet: TypedContractEvent<DelegateSetEvent.InputTuple, DelegateSetEvent.OutputTuple, DelegateSetEvent.OutputObject>;
        'FeeTreasuryUpdated(address)': TypedContractEvent<FeeTreasuryUpdatedEvent.InputTuple, FeeTreasuryUpdatedEvent.OutputTuple, FeeTreasuryUpdatedEvent.OutputObject>;
        FeeTreasuryUpdated: TypedContractEvent<FeeTreasuryUpdatedEvent.InputTuple, FeeTreasuryUpdatedEvent.OutputTuple, FeeTreasuryUpdatedEvent.OutputObject>;
        'ReferralBonusDistributed(uint256,uint256)': TypedContractEvent<ReferralBonusDistributedEvent.InputTuple, ReferralBonusDistributedEvent.OutputTuple, ReferralBonusDistributedEvent.OutputObject>;
        ReferralBonusDistributed: TypedContractEvent<ReferralBonusDistributedEvent.InputTuple, ReferralBonusDistributedEvent.OutputTuple, ReferralBonusDistributedEvent.OutputObject>;
        'ReferralRelationshipEstablished(address,address)': TypedContractEvent<ReferralRelationshipEstablishedEvent.InputTuple, ReferralRelationshipEstablishedEvent.OutputTuple, ReferralRelationshipEstablishedEvent.OutputObject>;
        ReferralRelationshipEstablished: TypedContractEvent<ReferralRelationshipEstablishedEvent.InputTuple, ReferralRelationshipEstablishedEvent.OutputTuple, ReferralRelationshipEstablishedEvent.OutputObject>;
        'ReferralRewardClaimed(address,uint256)': TypedContractEvent<ReferralRewardClaimedEvent.InputTuple, ReferralRewardClaimedEvent.OutputTuple, ReferralRewardClaimedEvent.OutputObject>;
        ReferralRewardClaimed: TypedContractEvent<ReferralRewardClaimedEvent.InputTuple, ReferralRewardClaimedEvent.OutputTuple, ReferralRewardClaimedEvent.OutputObject>;
        'ReferralUsed(address,address,uint256)': TypedContractEvent<ReferralUsedEvent.InputTuple, ReferralUsedEvent.OutputTuple, ReferralUsedEvent.OutputObject>;
        ReferralUsed: TypedContractEvent<ReferralUsedEvent.InputTuple, ReferralUsedEvent.OutputTuple, ReferralUsedEvent.OutputObject>;
        'RoleAdminChanged(bytes32,bytes32,bytes32)': TypedContractEvent<RoleAdminChangedEvent.InputTuple, RoleAdminChangedEvent.OutputTuple, RoleAdminChangedEvent.OutputObject>;
        RoleAdminChanged: TypedContractEvent<RoleAdminChangedEvent.InputTuple, RoleAdminChangedEvent.OutputTuple, RoleAdminChangedEvent.OutputObject>;
        'RoleGranted(bytes32,address,address)': TypedContractEvent<RoleGrantedEvent.InputTuple, RoleGrantedEvent.OutputTuple, RoleGrantedEvent.OutputObject>;
        RoleGranted: TypedContractEvent<RoleGrantedEvent.InputTuple, RoleGrantedEvent.OutputTuple, RoleGrantedEvent.OutputObject>;
        'RoleRevoked(bytes32,address,address)': TypedContractEvent<RoleRevokedEvent.InputTuple, RoleRevokedEvent.OutputTuple, RoleRevokedEvent.OutputObject>;
        RoleRevoked: TypedContractEvent<RoleRevokedEvent.InputTuple, RoleRevokedEvent.OutputTuple, RoleRevokedEvent.OutputObject>;
        'SharesBought(address,uint256,uint256,uint256)': TypedContractEvent<SharesBoughtEvent.InputTuple, SharesBoughtEvent.OutputTuple, SharesBoughtEvent.OutputObject>;
        SharesBought: TypedContractEvent<SharesBoughtEvent.InputTuple, SharesBoughtEvent.OutputTuple, SharesBoughtEvent.OutputObject>;
        'SharesRedeemed(address,uint256,uint256,uint256,uint256)': TypedContractEvent<SharesRedeemedEvent.InputTuple, SharesRedeemedEvent.OutputTuple, SharesRedeemedEvent.OutputObject>;
        SharesRedeemed: TypedContractEvent<SharesRedeemedEvent.InputTuple, SharesRedeemedEvent.OutputTuple, SharesRedeemedEvent.OutputObject>;
        'YieldBufferUpdated(uint256,uint256,bool)': TypedContractEvent<YieldBufferUpdatedEvent.InputTuple, YieldBufferUpdatedEvent.OutputTuple, YieldBufferUpdatedEvent.OutputObject>;
        YieldBufferUpdated: TypedContractEvent<YieldBufferUpdatedEvent.InputTuple, YieldBufferUpdatedEvent.OutputTuple, YieldBufferUpdatedEvent.OutputObject>;
        'YieldClaimed(address,uint256)': TypedContractEvent<YieldClaimedEvent.InputTuple, YieldClaimedEvent.OutputTuple, YieldClaimedEvent.OutputObject>;
        YieldClaimed: TypedContractEvent<YieldClaimedEvent.InputTuple, YieldClaimedEvent.OutputTuple, YieldClaimedEvent.OutputObject>;
        'YieldDistributed(uint256,uint256)': TypedContractEvent<YieldDistributedEvent.InputTuple, YieldDistributedEvent.OutputTuple, YieldDistributedEvent.OutputObject>;
        YieldDistributed: TypedContractEvent<YieldDistributedEvent.InputTuple, YieldDistributedEvent.OutputTuple, YieldDistributedEvent.OutputObject>;
    };
}
//# sourceMappingURL=RadbotProtocol.d.ts.map