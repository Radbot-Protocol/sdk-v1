import type { BaseContract, BigNumberish, BytesLike, FunctionFragment, Interface, EventFragment, AddressLike, ContractRunner, ContractMethod, Listener } from "ethers";
import type { TypedContractEvent, TypedDeferredTopicFilter, TypedEventLog, TypedLogDescription, TypedListener } from "../../../common.js";
export interface IRadbotProtocolEventsInterface extends Interface {
    getEvent(nameOrSignatureOrTopic: "AccountCreated" | "ActiveUserStatusChanged" | "AdminAdded" | "AdminRemoved" | "DelegateSet" | "FeeTreasuryUpdated" | "ReferralBonusDistributed" | "ReferralRelationshipEstablished" | "ReferralRewardClaimed" | "ReferralUsed" | "SharesBought" | "SharesRedeemed" | "YieldBufferUpdated" | "YieldClaimed" | "YieldDistributed"): EventFragment;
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
export interface IRadbotProtocolEvents extends BaseContract {
    connect(runner?: ContractRunner | null): IRadbotProtocolEvents;
    waitForDeployment(): Promise<this>;
    interface: IRadbotProtocolEventsInterface;
    queryFilter<TCEvent extends TypedContractEvent>(event: TCEvent, fromBlockOrBlockhash?: string | number | undefined, toBlock?: string | number | undefined): Promise<Array<TypedEventLog<TCEvent>>>;
    queryFilter<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, fromBlockOrBlockhash?: string | number | undefined, toBlock?: string | number | undefined): Promise<Array<TypedEventLog<TCEvent>>>;
    on<TCEvent extends TypedContractEvent>(event: TCEvent, listener: TypedListener<TCEvent>): Promise<this>;
    on<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, listener: TypedListener<TCEvent>): Promise<this>;
    once<TCEvent extends TypedContractEvent>(event: TCEvent, listener: TypedListener<TCEvent>): Promise<this>;
    once<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, listener: TypedListener<TCEvent>): Promise<this>;
    listeners<TCEvent extends TypedContractEvent>(event: TCEvent): Promise<Array<TypedListener<TCEvent>>>;
    listeners(eventName?: string): Promise<Array<Listener>>;
    removeAllListeners<TCEvent extends TypedContractEvent>(event?: TCEvent): Promise<this>;
    getFunction<T extends ContractMethod = ContractMethod>(key: string | FunctionFragment): T;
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
//# sourceMappingURL=IRadbotProtocolEvents.d.ts.map