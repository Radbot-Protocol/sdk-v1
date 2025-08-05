import type { BaseContract, BigNumberish, BytesLike, FunctionFragment, Result, Interface, EventFragment, AddressLike, ContractRunner, ContractMethod, Listener } from "ethers";
import type { TypedContractEvent, TypedDeferredTopicFilter, TypedEventLog, TypedLogDescription, TypedListener, TypedContractMethod } from "../common.js";
export interface ReferralManagerInterface extends Interface {
    getFunction(nameOrSignature: "DEFAULT_ADMIN_ROLE" | "PROTOCOL_ROLE" | "claimReferralRewards" | "distributeReferralBonuses" | "establishReferral" | "getReferralByIndex" | "getReferralCount" | "getReferralInfo" | "getReferrals" | "getRoleAdmin" | "getUnclaimedRewards" | "grantProtocolRole" | "grantRole" | "hasReferrer" | "hasRole" | "isReferredBy" | "referralData" | "renounceRole" | "revokeProtocolRole" | "revokeRole" | "supportsInterface"): FunctionFragment;
    getEvent(nameOrSignatureOrTopic: "ReferralBonusDistributed" | "ReferralRelationshipEstablished" | "ReferralRewardAdded" | "ReferralRewardsClaimed" | "RoleAdminChanged" | "RoleGranted" | "RoleRevoked"): EventFragment;
    encodeFunctionData(functionFragment: 'DEFAULT_ADMIN_ROLE', values?: undefined): string;
    encodeFunctionData(functionFragment: 'PROTOCOL_ROLE', values?: undefined): string;
    encodeFunctionData(functionFragment: 'claimReferralRewards', values: [AddressLike, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'distributeReferralBonuses', values: [AddressLike[], BigNumberish[]]): string;
    encodeFunctionData(functionFragment: 'establishReferral', values: [AddressLike, AddressLike]): string;
    encodeFunctionData(functionFragment: 'getReferralByIndex', values: [AddressLike, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'getReferralCount', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'getReferralInfo', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'getReferrals', values: [AddressLike, BigNumberish, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'getRoleAdmin', values: [BytesLike]): string;
    encodeFunctionData(functionFragment: 'getUnclaimedRewards', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'grantProtocolRole', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'grantRole', values: [BytesLike, AddressLike]): string;
    encodeFunctionData(functionFragment: 'hasReferrer', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'hasRole', values: [BytesLike, AddressLike]): string;
    encodeFunctionData(functionFragment: 'isReferredBy', values: [AddressLike, AddressLike]): string;
    encodeFunctionData(functionFragment: 'referralData', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'renounceRole', values: [BytesLike, AddressLike]): string;
    encodeFunctionData(functionFragment: 'revokeProtocolRole', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'revokeRole', values: [BytesLike, AddressLike]): string;
    encodeFunctionData(functionFragment: 'supportsInterface', values: [BytesLike]): string;
    decodeFunctionResult(functionFragment: 'DEFAULT_ADMIN_ROLE', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'PROTOCOL_ROLE', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'claimReferralRewards', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'distributeReferralBonuses', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'establishReferral', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getReferralByIndex', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getReferralCount', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getReferralInfo', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getReferrals', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getRoleAdmin', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getUnclaimedRewards', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'grantProtocolRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'grantRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'hasReferrer', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'hasRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'isReferredBy', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'referralData', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'renounceRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'revokeProtocolRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'revokeRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'supportsInterface', data: BytesLike): Result;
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
export interface ReferralManager extends BaseContract {
    connect(runner?: ContractRunner | null): ReferralManager;
    waitForDeployment(): Promise<this>;
    interface: ReferralManagerInterface;
    queryFilter<TCEvent extends TypedContractEvent>(event: TCEvent, fromBlockOrBlockhash?: string | number | undefined, toBlock?: string | number | undefined): Promise<Array<TypedEventLog<TCEvent>>>;
    queryFilter<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, fromBlockOrBlockhash?: string | number | undefined, toBlock?: string | number | undefined): Promise<Array<TypedEventLog<TCEvent>>>;
    on<TCEvent extends TypedContractEvent>(event: TCEvent, listener: TypedListener<TCEvent>): Promise<this>;
    on<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, listener: TypedListener<TCEvent>): Promise<this>;
    once<TCEvent extends TypedContractEvent>(event: TCEvent, listener: TypedListener<TCEvent>): Promise<this>;
    once<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, listener: TypedListener<TCEvent>): Promise<this>;
    listeners<TCEvent extends TypedContractEvent>(event: TCEvent): Promise<Array<TypedListener<TCEvent>>>;
    listeners(eventName?: string): Promise<Array<Listener>>;
    removeAllListeners<TCEvent extends TypedContractEvent>(event?: TCEvent): Promise<this>;
    DEFAULT_ADMIN_ROLE: TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    PROTOCOL_ROLE: TypedContractMethod<[
    ], [
        string
    ], 'view'>;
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
    getRoleAdmin: TypedContractMethod<[
        role: BytesLike
    ], [
        string
    ], 'view'>;
    getUnclaimedRewards: TypedContractMethod<[
        _user: AddressLike
    ], [
        bigint
    ], 'view'>;
    grantProtocolRole: TypedContractMethod<[
        _protocol: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    grantRole: TypedContractMethod<[
        role: BytesLike,
        account: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    hasReferrer: TypedContractMethod<[
        _user: AddressLike
    ], [
        boolean
    ], 'view'>;
    hasRole: TypedContractMethod<[
        role: BytesLike,
        account: AddressLike
    ], [
        boolean
    ], 'view'>;
    isReferredBy: TypedContractMethod<[
        _referrer: AddressLike,
        _referee: AddressLike
    ], [
        boolean
    ], 'view'>;
    referralData: TypedContractMethod<[
        arg0: AddressLike
    ], [
        [string, bigint] & {
            referredBy: string;
            unclaimedReferralRewards: bigint;
        }
    ], 'view'>;
    renounceRole: TypedContractMethod<[
        role: BytesLike,
        callerConfirmation: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    revokeProtocolRole: TypedContractMethod<[
        _protocol: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    revokeRole: TypedContractMethod<[
        role: BytesLike,
        account: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    supportsInterface: TypedContractMethod<[
        interfaceId: BytesLike
    ], [
        boolean
    ], 'view'>;
    getFunction<T extends ContractMethod = ContractMethod>(key: string | FunctionFragment): T;
    getFunction(nameOrSignature: 'DEFAULT_ADMIN_ROLE'): TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    getFunction(nameOrSignature: 'PROTOCOL_ROLE'): TypedContractMethod<[
    ], [
        string
    ], 'view'>;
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
    getFunction(nameOrSignature: 'getRoleAdmin'): TypedContractMethod<[
        role: BytesLike
    ], [
        string
    ], 'view'>;
    getFunction(nameOrSignature: 'getUnclaimedRewards'): TypedContractMethod<[
        _user: AddressLike
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'grantProtocolRole'): TypedContractMethod<[
        _protocol: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'grantRole'): TypedContractMethod<[
        role: BytesLike,
        account: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'hasReferrer'): TypedContractMethod<[
        _user: AddressLike
    ], [
        boolean
    ], 'view'>;
    getFunction(nameOrSignature: 'hasRole'): TypedContractMethod<[
        role: BytesLike,
        account: AddressLike
    ], [
        boolean
    ], 'view'>;
    getFunction(nameOrSignature: 'isReferredBy'): TypedContractMethod<[
        _referrer: AddressLike,
        _referee: AddressLike
    ], [
        boolean
    ], 'view'>;
    getFunction(nameOrSignature: 'referralData'): TypedContractMethod<[
        arg0: AddressLike
    ], [
        [string, bigint] & {
            referredBy: string;
            unclaimedReferralRewards: bigint;
        }
    ], 'view'>;
    getFunction(nameOrSignature: 'renounceRole'): TypedContractMethod<[
        role: BytesLike,
        callerConfirmation: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'revokeProtocolRole'): TypedContractMethod<[
        _protocol: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'revokeRole'): TypedContractMethod<[
        role: BytesLike,
        account: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'supportsInterface'): TypedContractMethod<[
        interfaceId: BytesLike
    ], [
        boolean
    ], 'view'>;
    getEvent(key: 'ReferralBonusDistributed'): TypedContractEvent<ReferralBonusDistributedEvent.InputTuple, ReferralBonusDistributedEvent.OutputTuple, ReferralBonusDistributedEvent.OutputObject>;
    getEvent(key: 'ReferralRelationshipEstablished'): TypedContractEvent<ReferralRelationshipEstablishedEvent.InputTuple, ReferralRelationshipEstablishedEvent.OutputTuple, ReferralRelationshipEstablishedEvent.OutputObject>;
    getEvent(key: 'ReferralRewardAdded'): TypedContractEvent<ReferralRewardAddedEvent.InputTuple, ReferralRewardAddedEvent.OutputTuple, ReferralRewardAddedEvent.OutputObject>;
    getEvent(key: 'ReferralRewardsClaimed'): TypedContractEvent<ReferralRewardsClaimedEvent.InputTuple, ReferralRewardsClaimedEvent.OutputTuple, ReferralRewardsClaimedEvent.OutputObject>;
    getEvent(key: 'RoleAdminChanged'): TypedContractEvent<RoleAdminChangedEvent.InputTuple, RoleAdminChangedEvent.OutputTuple, RoleAdminChangedEvent.OutputObject>;
    getEvent(key: 'RoleGranted'): TypedContractEvent<RoleGrantedEvent.InputTuple, RoleGrantedEvent.OutputTuple, RoleGrantedEvent.OutputObject>;
    getEvent(key: 'RoleRevoked'): TypedContractEvent<RoleRevokedEvent.InputTuple, RoleRevokedEvent.OutputTuple, RoleRevokedEvent.OutputObject>;
    filters: {
        'ReferralBonusDistributed(uint256,uint256)': TypedContractEvent<ReferralBonusDistributedEvent.InputTuple, ReferralBonusDistributedEvent.OutputTuple, ReferralBonusDistributedEvent.OutputObject>;
        ReferralBonusDistributed: TypedContractEvent<ReferralBonusDistributedEvent.InputTuple, ReferralBonusDistributedEvent.OutputTuple, ReferralBonusDistributedEvent.OutputObject>;
        'ReferralRelationshipEstablished(address,address)': TypedContractEvent<ReferralRelationshipEstablishedEvent.InputTuple, ReferralRelationshipEstablishedEvent.OutputTuple, ReferralRelationshipEstablishedEvent.OutputObject>;
        ReferralRelationshipEstablished: TypedContractEvent<ReferralRelationshipEstablishedEvent.InputTuple, ReferralRelationshipEstablishedEvent.OutputTuple, ReferralRelationshipEstablishedEvent.OutputObject>;
        'ReferralRewardAdded(address,address,uint256)': TypedContractEvent<ReferralRewardAddedEvent.InputTuple, ReferralRewardAddedEvent.OutputTuple, ReferralRewardAddedEvent.OutputObject>;
        ReferralRewardAdded: TypedContractEvent<ReferralRewardAddedEvent.InputTuple, ReferralRewardAddedEvent.OutputTuple, ReferralRewardAddedEvent.OutputObject>;
        'ReferralRewardsClaimed(address,uint256)': TypedContractEvent<ReferralRewardsClaimedEvent.InputTuple, ReferralRewardsClaimedEvent.OutputTuple, ReferralRewardsClaimedEvent.OutputObject>;
        ReferralRewardsClaimed: TypedContractEvent<ReferralRewardsClaimedEvent.InputTuple, ReferralRewardsClaimedEvent.OutputTuple, ReferralRewardsClaimedEvent.OutputObject>;
        'RoleAdminChanged(bytes32,bytes32,bytes32)': TypedContractEvent<RoleAdminChangedEvent.InputTuple, RoleAdminChangedEvent.OutputTuple, RoleAdminChangedEvent.OutputObject>;
        RoleAdminChanged: TypedContractEvent<RoleAdminChangedEvent.InputTuple, RoleAdminChangedEvent.OutputTuple, RoleAdminChangedEvent.OutputObject>;
        'RoleGranted(bytes32,address,address)': TypedContractEvent<RoleGrantedEvent.InputTuple, RoleGrantedEvent.OutputTuple, RoleGrantedEvent.OutputObject>;
        RoleGranted: TypedContractEvent<RoleGrantedEvent.InputTuple, RoleGrantedEvent.OutputTuple, RoleGrantedEvent.OutputObject>;
        'RoleRevoked(bytes32,address,address)': TypedContractEvent<RoleRevokedEvent.InputTuple, RoleRevokedEvent.OutputTuple, RoleRevokedEvent.OutputObject>;
        RoleRevoked: TypedContractEvent<RoleRevokedEvent.InputTuple, RoleRevokedEvent.OutputTuple, RoleRevokedEvent.OutputObject>;
    };
}
//# sourceMappingURL=ReferralManager.d.ts.map