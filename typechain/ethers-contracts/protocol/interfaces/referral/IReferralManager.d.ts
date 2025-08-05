import type { BaseContract, BigNumberish, BytesLike, FunctionFragment, Result, Interface, EventFragment, AddressLike, ContractRunner, ContractMethod, Listener } from "ethers";
import type { TypedContractEvent, TypedDeferredTopicFilter, TypedEventLog, TypedLogDescription, TypedListener, TypedContractMethod } from "../../../common.js";
export interface IReferralManagerInterface extends Interface {
    getFunction(nameOrSignature: "claimReferralRewards" | "distributeReferralBonuses" | "establishReferral" | "getReferralByIndex" | "getReferralCount" | "getReferralInfo" | "getReferrals" | "getUnclaimedRewards" | "hasReferrer" | "isReferredBy"): FunctionFragment;
    getEvent(nameOrSignatureOrTopic: "ReferralBonusDistributed" | "ReferralRelationshipEstablished" | "ReferralRewardAdded" | "ReferralRewardsClaimed"): EventFragment;
    encodeFunctionData(functionFragment: 'claimReferralRewards', values: [AddressLike, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'distributeReferralBonuses', values: [AddressLike[], BigNumberish[]]): string;
    encodeFunctionData(functionFragment: 'establishReferral', values: [AddressLike, AddressLike]): string;
    encodeFunctionData(functionFragment: 'getReferralByIndex', values: [AddressLike, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'getReferralCount', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'getReferralInfo', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'getReferrals', values: [AddressLike, BigNumberish, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'getUnclaimedRewards', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'hasReferrer', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'isReferredBy', values: [AddressLike, AddressLike]): string;
    decodeFunctionResult(functionFragment: 'claimReferralRewards', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'distributeReferralBonuses', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'establishReferral', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getReferralByIndex', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getReferralCount', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getReferralInfo', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getReferrals', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getUnclaimedRewards', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'hasReferrer', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'isReferredBy', data: BytesLike): Result;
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
export declare namespace ReferralRewardAddedEvent {
    type InputTuple = [referrer: AddressLike, referee: AddressLike, amount: BigNumberish];
    type OutputTuple = [referrer: string, referee: string, amount: bigint];
    interface OutputObject {
        referrer: string;
        referee: string;
        amount: bigint;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace ReferralRewardsClaimedEvent {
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
export interface IReferralManager extends BaseContract {
    connect(runner?: ContractRunner | null): IReferralManager;
    waitForDeployment(): Promise<this>;
    interface: IReferralManagerInterface;
    queryFilter<TCEvent extends TypedContractEvent>(event: TCEvent, fromBlockOrBlockhash?: string | number | undefined, toBlock?: string | number | undefined): Promise<Array<TypedEventLog<TCEvent>>>;
    queryFilter<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, fromBlockOrBlockhash?: string | number | undefined, toBlock?: string | number | undefined): Promise<Array<TypedEventLog<TCEvent>>>;
    on<TCEvent extends TypedContractEvent>(event: TCEvent, listener: TypedListener<TCEvent>): Promise<this>;
    on<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, listener: TypedListener<TCEvent>): Promise<this>;
    once<TCEvent extends TypedContractEvent>(event: TCEvent, listener: TypedListener<TCEvent>): Promise<this>;
    once<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, listener: TypedListener<TCEvent>): Promise<this>;
    listeners<TCEvent extends TypedContractEvent>(event: TCEvent): Promise<Array<TypedListener<TCEvent>>>;
    listeners(eventName?: string): Promise<Array<Listener>>;
    removeAllListeners<TCEvent extends TypedContractEvent>(event?: TCEvent): Promise<this>;
    claimReferralRewards: TypedContractMethod<[
        _user: AddressLike,
        _amount: BigNumberish
    ], [
        bigint
    ], 'nonpayable'>;
    distributeReferralBonuses: TypedContractMethod<[
        _users: AddressLike[],
        _bonusAmounts: BigNumberish[]
    ], [
        void
    ], 'nonpayable'>;
    establishReferral: TypedContractMethod<[
        _referee: AddressLike,
        _referrer: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    getReferralByIndex: TypedContractMethod<[
        _user: AddressLike,
        _index: BigNumberish
    ], [
        string
    ], 'view'>;
    getReferralCount: TypedContractMethod<[
        _user: AddressLike
    ], [
        bigint
    ], 'view'>;
    getReferralInfo: TypedContractMethod<[
        _user: AddressLike
    ], [
        [string, bigint, bigint] & {
            referredBy: string;
            referralCount: bigint;
            unclaimedRewards: bigint;
        }
    ], 'view'>;
    getReferrals: TypedContractMethod<[
        _user: AddressLike,
        _offset: BigNumberish,
        _limit: BigNumberish
    ], [
        [string[], bigint] & {
            referrals: string[];
            totalCount: bigint;
        }
    ], 'view'>;
    getUnclaimedRewards: TypedContractMethod<[
        _user: AddressLike
    ], [
        bigint
    ], 'view'>;
    hasReferrer: TypedContractMethod<[
        _user: AddressLike
    ], [
        boolean
    ], 'view'>;
    isReferredBy: TypedContractMethod<[
        _referrer: AddressLike,
        _referee: AddressLike
    ], [
        boolean
    ], 'view'>;
    getFunction<T extends ContractMethod = ContractMethod>(key: string | FunctionFragment): T;
    getFunction(nameOrSignature: 'claimReferralRewards'): TypedContractMethod<[
        _user: AddressLike,
        _amount: BigNumberish
    ], [
        bigint
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'distributeReferralBonuses'): TypedContractMethod<[
        _users: AddressLike[],
        _bonusAmounts: BigNumberish[]
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'establishReferral'): TypedContractMethod<[
        _referee: AddressLike,
        _referrer: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'getReferralByIndex'): TypedContractMethod<[
        _user: AddressLike,
        _index: BigNumberish
    ], [
        string
    ], 'view'>;
    getFunction(nameOrSignature: 'getReferralCount'): TypedContractMethod<[
        _user: AddressLike
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'getReferralInfo'): TypedContractMethod<[
        _user: AddressLike
    ], [
        [string, bigint, bigint] & {
            referredBy: string;
            referralCount: bigint;
            unclaimedRewards: bigint;
        }
    ], 'view'>;
    getFunction(nameOrSignature: 'getReferrals'): TypedContractMethod<[
        _user: AddressLike,
        _offset: BigNumberish,
        _limit: BigNumberish
    ], [
        [string[], bigint] & {
            referrals: string[];
            totalCount: bigint;
        }
    ], 'view'>;
    getFunction(nameOrSignature: 'getUnclaimedRewards'): TypedContractMethod<[
        _user: AddressLike
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'hasReferrer'): TypedContractMethod<[
        _user: AddressLike
    ], [
        boolean
    ], 'view'>;
    getFunction(nameOrSignature: 'isReferredBy'): TypedContractMethod<[
        _referrer: AddressLike,
        _referee: AddressLike
    ], [
        boolean
    ], 'view'>;
    getEvent(key: 'ReferralBonusDistributed'): TypedContractEvent<ReferralBonusDistributedEvent.InputTuple, ReferralBonusDistributedEvent.OutputTuple, ReferralBonusDistributedEvent.OutputObject>;
    getEvent(key: 'ReferralRelationshipEstablished'): TypedContractEvent<ReferralRelationshipEstablishedEvent.InputTuple, ReferralRelationshipEstablishedEvent.OutputTuple, ReferralRelationshipEstablishedEvent.OutputObject>;
    getEvent(key: 'ReferralRewardAdded'): TypedContractEvent<ReferralRewardAddedEvent.InputTuple, ReferralRewardAddedEvent.OutputTuple, ReferralRewardAddedEvent.OutputObject>;
    getEvent(key: 'ReferralRewardsClaimed'): TypedContractEvent<ReferralRewardsClaimedEvent.InputTuple, ReferralRewardsClaimedEvent.OutputTuple, ReferralRewardsClaimedEvent.OutputObject>;
    filters: {
        'ReferralBonusDistributed(uint256,uint256)': TypedContractEvent<ReferralBonusDistributedEvent.InputTuple, ReferralBonusDistributedEvent.OutputTuple, ReferralBonusDistributedEvent.OutputObject>;
        ReferralBonusDistributed: TypedContractEvent<ReferralBonusDistributedEvent.InputTuple, ReferralBonusDistributedEvent.OutputTuple, ReferralBonusDistributedEvent.OutputObject>;
        'ReferralRelationshipEstablished(address,address)': TypedContractEvent<ReferralRelationshipEstablishedEvent.InputTuple, ReferralRelationshipEstablishedEvent.OutputTuple, ReferralRelationshipEstablishedEvent.OutputObject>;
        ReferralRelationshipEstablished: TypedContractEvent<ReferralRelationshipEstablishedEvent.InputTuple, ReferralRelationshipEstablishedEvent.OutputTuple, ReferralRelationshipEstablishedEvent.OutputObject>;
        'ReferralRewardAdded(address,address,uint256)': TypedContractEvent<ReferralRewardAddedEvent.InputTuple, ReferralRewardAddedEvent.OutputTuple, ReferralRewardAddedEvent.OutputObject>;
        ReferralRewardAdded: TypedContractEvent<ReferralRewardAddedEvent.InputTuple, ReferralRewardAddedEvent.OutputTuple, ReferralRewardAddedEvent.OutputObject>;
        'ReferralRewardsClaimed(address,uint256)': TypedContractEvent<ReferralRewardsClaimedEvent.InputTuple, ReferralRewardsClaimedEvent.OutputTuple, ReferralRewardsClaimedEvent.OutputObject>;
        ReferralRewardsClaimed: TypedContractEvent<ReferralRewardsClaimedEvent.InputTuple, ReferralRewardsClaimedEvent.OutputTuple, ReferralRewardsClaimedEvent.OutputObject>;
    };
}
//# sourceMappingURL=IReferralManager.d.ts.map