import type { BaseContract, BigNumberish, BytesLike, FunctionFragment, Result, Interface, EventFragment, AddressLike, ContractRunner, ContractMethod, Listener } from "ethers";
import type { TypedContractEvent, TypedDeferredTopicFilter, TypedEventLog, TypedLogDescription, TypedListener, TypedContractMethod } from "../common.js";
export declare namespace IShare {
    type ShareStruct = {
        boughtAt: BigNumberish;
        redeemedAt: BigNumberish;
        shareAmount: BigNumberish;
        sharePrice: BigNumberish;
        redeemed: boolean;
    };
    type ShareStructOutput = [boughtAt: bigint, redeemedAt: bigint, shareAmount: bigint, sharePrice: bigint, redeemed: boolean] & {
        boughtAt: bigint;
        redeemedAt: bigint;
        shareAmount: bigint;
        sharePrice: bigint;
        redeemed: boolean;
    };
}
export interface ShareManagerInterface extends Interface {
    getFunction(nameOrSignature: "DEFAULT_ADMIN_ROLE" | "PROTOCOL_ROLE" | "canRedeemShare" | "createShare" | "getActiveShareByIndex" | "getAllUserActiveShares" | "getRoleAdmin" | "getShareRedemptionDelay" | "getTotalActiveShares" | "getUserActiveShares" | "getUserActiveSharesCount" | "getUserShare" | "getUserShareCount" | "getUserShares" | "getUserTotalActiveShares" | "grantProtocolRole" | "grantRole" | "hasRole" | "redeemShare" | "renounceRole" | "revokeProtocolRole" | "revokeRole" | "shareRedemptionDelay" | "supportsInterface" | "updateShareRedemptionDelay" | "userShareCount" | "userTotalActiveShares"): FunctionFragment;
    getEvent(nameOrSignatureOrTopic: "RoleAdminChanged" | "RoleGranted" | "RoleRevoked" | "ShareCreated" | "ShareRedeemed"): EventFragment;
    encodeFunctionData(functionFragment: 'DEFAULT_ADMIN_ROLE', values?: undefined): string;
    encodeFunctionData(functionFragment: 'PROTOCOL_ROLE', values?: undefined): string;
    encodeFunctionData(functionFragment: 'canRedeemShare', values: [AddressLike, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'createShare', values: [AddressLike, BigNumberish, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'getActiveShareByIndex', values: [AddressLike, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'getAllUserActiveShares', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'getRoleAdmin', values: [BytesLike]): string;
    encodeFunctionData(functionFragment: 'getShareRedemptionDelay', values?: undefined): string;
    encodeFunctionData(functionFragment: 'getTotalActiveShares', values?: undefined): string;
    encodeFunctionData(functionFragment: 'getUserActiveShares', values: [AddressLike, BigNumberish, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'getUserActiveSharesCount', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'getUserShare', values: [AddressLike, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'getUserShareCount', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'getUserShares', values: [AddressLike, BigNumberish, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'getUserTotalActiveShares', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'grantProtocolRole', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'grantRole', values: [BytesLike, AddressLike]): string;
    encodeFunctionData(functionFragment: 'hasRole', values: [BytesLike, AddressLike]): string;
    encodeFunctionData(functionFragment: 'redeemShare', values: [AddressLike, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'renounceRole', values: [BytesLike, AddressLike]): string;
    encodeFunctionData(functionFragment: 'revokeProtocolRole', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'revokeRole', values: [BytesLike, AddressLike]): string;
    encodeFunctionData(functionFragment: 'shareRedemptionDelay', values?: undefined): string;
    encodeFunctionData(functionFragment: 'supportsInterface', values: [BytesLike]): string;
    encodeFunctionData(functionFragment: 'updateShareRedemptionDelay', values: [BigNumberish]): string;
    encodeFunctionData(functionFragment: 'userShareCount', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'userTotalActiveShares', values: [AddressLike]): string;
    decodeFunctionResult(functionFragment: 'DEFAULT_ADMIN_ROLE', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'PROTOCOL_ROLE', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'canRedeemShare', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'createShare', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getActiveShareByIndex', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getAllUserActiveShares', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getRoleAdmin', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getShareRedemptionDelay', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getTotalActiveShares', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getUserActiveShares', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getUserActiveSharesCount', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getUserShare', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getUserShareCount', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getUserShares', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getUserTotalActiveShares', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'grantProtocolRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'grantRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'hasRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'redeemShare', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'renounceRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'revokeProtocolRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'revokeRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'shareRedemptionDelay', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'supportsInterface', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'updateShareRedemptionDelay', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'userShareCount', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'userTotalActiveShares', data: BytesLike): Result;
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
export declare namespace ShareCreatedEvent {
    type InputTuple = [user: AddressLike, shareId: BigNumberish, shareAmount: BigNumberish, sharePrice: BigNumberish];
    type OutputTuple = [user: string, shareId: bigint, shareAmount: bigint, sharePrice: bigint];
    interface OutputObject {
        user: string;
        shareId: bigint;
        shareAmount: bigint;
        sharePrice: bigint;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace ShareRedeemedEvent {
    type InputTuple = [user: AddressLike, shareId: BigNumberish, shareAmount: BigNumberish, sharePrice: BigNumberish];
    type OutputTuple = [user: string, shareId: bigint, shareAmount: bigint, sharePrice: bigint];
    interface OutputObject {
        user: string;
        shareId: bigint;
        shareAmount: bigint;
        sharePrice: bigint;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export interface ShareManager extends BaseContract {
    connect(runner?: ContractRunner | null): ShareManager;
    waitForDeployment(): Promise<this>;
    interface: ShareManagerInterface;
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
    canRedeemShare: TypedContractMethod<[
        _user: AddressLike,
        _shareId: BigNumberish
    ], [
        boolean
    ], 'view'>;
    createShare: TypedContractMethod<[
        _user: AddressLike,
        _shareAmount: BigNumberish,
        _sharePrice: BigNumberish
    ], [
        bigint
    ], 'nonpayable'>;
    getActiveShareByIndex: TypedContractMethod<[
        _user: AddressLike,
        _activeIndex: BigNumberish
    ], [
        IShare.ShareStructOutput
    ], 'view'>;
    getAllUserActiveShares: TypedContractMethod<[
        _user: AddressLike
    ], [
        IShare.ShareStructOutput[]
    ], 'view'>;
    getRoleAdmin: TypedContractMethod<[
        role: BytesLike
    ], [
        string
    ], 'view'>;
    getShareRedemptionDelay: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getTotalActiveShares: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getUserActiveShares: TypedContractMethod<[
        _user: AddressLike,
        _offset: BigNumberish,
        _limit: BigNumberish
    ], [
        [IShare.ShareStructOutput[], bigint] & {
            activeShares: IShare.ShareStructOutput[];
            totalActiveCount: bigint;
        }
    ], 'view'>;
    getUserActiveSharesCount: TypedContractMethod<[
        _user: AddressLike
    ], [
        bigint
    ], 'view'>;
    getUserShare: TypedContractMethod<[
        _user: AddressLike,
        _shareId: BigNumberish
    ], [
        IShare.ShareStructOutput
    ], 'view'>;
    getUserShareCount: TypedContractMethod<[
        _user: AddressLike
    ], [
        bigint
    ], 'view'>;
    getUserShares: TypedContractMethod<[
        _user: AddressLike,
        _offset: BigNumberish,
        _limit: BigNumberish
    ], [
        [IShare.ShareStructOutput[], bigint] & {
            shares: IShare.ShareStructOutput[];
            totalCount: bigint;
        }
    ], 'view'>;
    getUserTotalActiveShares: TypedContractMethod<[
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
    hasRole: TypedContractMethod<[
        role: BytesLike,
        account: AddressLike
    ], [
        boolean
    ], 'view'>;
    redeemShare: TypedContractMethod<[
        _user: AddressLike,
        _shareId: BigNumberish
    ], [
        [bigint, bigint] & {
            shareAmount: bigint;
            sharePrice: bigint;
        }
    ], 'nonpayable'>;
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
    shareRedemptionDelay: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    supportsInterface: TypedContractMethod<[
        interfaceId: BytesLike
    ], [
        boolean
    ], 'view'>;
    updateShareRedemptionDelay: TypedContractMethod<[
        _newDelay: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    userShareCount: TypedContractMethod<[
        arg0: AddressLike
    ], [
        bigint
    ], 'view'>;
    userTotalActiveShares: TypedContractMethod<[
        arg0: AddressLike
    ], [
        bigint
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
    getFunction(nameOrSignature: 'canRedeemShare'): TypedContractMethod<[
        _user: AddressLike,
        _shareId: BigNumberish
    ], [
        boolean
    ], 'view'>;
    getFunction(nameOrSignature: 'createShare'): TypedContractMethod<[
        _user: AddressLike,
        _shareAmount: BigNumberish,
        _sharePrice: BigNumberish
    ], [
        bigint
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'getActiveShareByIndex'): TypedContractMethod<[
        _user: AddressLike,
        _activeIndex: BigNumberish
    ], [
        IShare.ShareStructOutput
    ], 'view'>;
    getFunction(nameOrSignature: 'getAllUserActiveShares'): TypedContractMethod<[
        _user: AddressLike
    ], [
        IShare.ShareStructOutput[]
    ], 'view'>;
    getFunction(nameOrSignature: 'getRoleAdmin'): TypedContractMethod<[
        role: BytesLike
    ], [
        string
    ], 'view'>;
    getFunction(nameOrSignature: 'getShareRedemptionDelay'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'getTotalActiveShares'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'getUserActiveShares'): TypedContractMethod<[
        _user: AddressLike,
        _offset: BigNumberish,
        _limit: BigNumberish
    ], [
        [IShare.ShareStructOutput[], bigint] & {
            activeShares: IShare.ShareStructOutput[];
            totalActiveCount: bigint;
        }
    ], 'view'>;
    getFunction(nameOrSignature: 'getUserActiveSharesCount'): TypedContractMethod<[
        _user: AddressLike
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'getUserShare'): TypedContractMethod<[
        _user: AddressLike,
        _shareId: BigNumberish
    ], [
        IShare.ShareStructOutput
    ], 'view'>;
    getFunction(nameOrSignature: 'getUserShareCount'): TypedContractMethod<[
        _user: AddressLike
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'getUserShares'): TypedContractMethod<[
        _user: AddressLike,
        _offset: BigNumberish,
        _limit: BigNumberish
    ], [
        [IShare.ShareStructOutput[], bigint] & {
            shares: IShare.ShareStructOutput[];
            totalCount: bigint;
        }
    ], 'view'>;
    getFunction(nameOrSignature: 'getUserTotalActiveShares'): TypedContractMethod<[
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
    getFunction(nameOrSignature: 'hasRole'): TypedContractMethod<[
        role: BytesLike,
        account: AddressLike
    ], [
        boolean
    ], 'view'>;
    getFunction(nameOrSignature: 'redeemShare'): TypedContractMethod<[
        _user: AddressLike,
        _shareId: BigNumberish
    ], [
        [bigint, bigint] & {
            shareAmount: bigint;
            sharePrice: bigint;
        }
    ], 'nonpayable'>;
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
    getFunction(nameOrSignature: 'shareRedemptionDelay'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'supportsInterface'): TypedContractMethod<[
        interfaceId: BytesLike
    ], [
        boolean
    ], 'view'>;
    getFunction(nameOrSignature: 'updateShareRedemptionDelay'): TypedContractMethod<[
        _newDelay: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'userShareCount'): TypedContractMethod<[
        arg0: AddressLike
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'userTotalActiveShares'): TypedContractMethod<[
        arg0: AddressLike
    ], [
        bigint
    ], 'view'>;
    getEvent(key: 'RoleAdminChanged'): TypedContractEvent<RoleAdminChangedEvent.InputTuple, RoleAdminChangedEvent.OutputTuple, RoleAdminChangedEvent.OutputObject>;
    getEvent(key: 'RoleGranted'): TypedContractEvent<RoleGrantedEvent.InputTuple, RoleGrantedEvent.OutputTuple, RoleGrantedEvent.OutputObject>;
    getEvent(key: 'RoleRevoked'): TypedContractEvent<RoleRevokedEvent.InputTuple, RoleRevokedEvent.OutputTuple, RoleRevokedEvent.OutputObject>;
    getEvent(key: 'ShareCreated'): TypedContractEvent<ShareCreatedEvent.InputTuple, ShareCreatedEvent.OutputTuple, ShareCreatedEvent.OutputObject>;
    getEvent(key: 'ShareRedeemed'): TypedContractEvent<ShareRedeemedEvent.InputTuple, ShareRedeemedEvent.OutputTuple, ShareRedeemedEvent.OutputObject>;
    filters: {
        'RoleAdminChanged(bytes32,bytes32,bytes32)': TypedContractEvent<RoleAdminChangedEvent.InputTuple, RoleAdminChangedEvent.OutputTuple, RoleAdminChangedEvent.OutputObject>;
        RoleAdminChanged: TypedContractEvent<RoleAdminChangedEvent.InputTuple, RoleAdminChangedEvent.OutputTuple, RoleAdminChangedEvent.OutputObject>;
        'RoleGranted(bytes32,address,address)': TypedContractEvent<RoleGrantedEvent.InputTuple, RoleGrantedEvent.OutputTuple, RoleGrantedEvent.OutputObject>;
        RoleGranted: TypedContractEvent<RoleGrantedEvent.InputTuple, RoleGrantedEvent.OutputTuple, RoleGrantedEvent.OutputObject>;
        'RoleRevoked(bytes32,address,address)': TypedContractEvent<RoleRevokedEvent.InputTuple, RoleRevokedEvent.OutputTuple, RoleRevokedEvent.OutputObject>;
        RoleRevoked: TypedContractEvent<RoleRevokedEvent.InputTuple, RoleRevokedEvent.OutputTuple, RoleRevokedEvent.OutputObject>;
        'ShareCreated(address,uint256,uint256,uint256)': TypedContractEvent<ShareCreatedEvent.InputTuple, ShareCreatedEvent.OutputTuple, ShareCreatedEvent.OutputObject>;
        ShareCreated: TypedContractEvent<ShareCreatedEvent.InputTuple, ShareCreatedEvent.OutputTuple, ShareCreatedEvent.OutputObject>;
        'ShareRedeemed(address,uint256,uint256,uint256)': TypedContractEvent<ShareRedeemedEvent.InputTuple, ShareRedeemedEvent.OutputTuple, ShareRedeemedEvent.OutputObject>;
        ShareRedeemed: TypedContractEvent<ShareRedeemedEvent.InputTuple, ShareRedeemedEvent.OutputTuple, ShareRedeemedEvent.OutputObject>;
    };
}
//# sourceMappingURL=ShareManager.d.ts.map