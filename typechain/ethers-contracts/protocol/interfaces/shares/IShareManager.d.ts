import type { BaseContract, BigNumberish, BytesLike, FunctionFragment, Result, Interface, EventFragment, AddressLike, ContractRunner, ContractMethod, Listener } from "ethers";
import type { TypedContractEvent, TypedDeferredTopicFilter, TypedEventLog, TypedLogDescription, TypedListener, TypedContractMethod } from "../../../common.js";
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
export interface IShareManagerInterface extends Interface {
    getFunction(nameOrSignature: "canRedeemShare" | "createShare" | "getActiveShareByIndex" | "getAllUserActiveShares" | "getShareRedemptionDelay" | "getTotalActiveShares" | "getUserActiveShares" | "getUserActiveSharesCount" | "getUserShare" | "getUserShareCount" | "getUserShares" | "getUserTotalActiveShares" | "redeemShare"): FunctionFragment;
    getEvent(nameOrSignatureOrTopic: "ShareCreated" | "ShareRedeemed"): EventFragment;
    encodeFunctionData(functionFragment: 'canRedeemShare', values: [AddressLike, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'createShare', values: [AddressLike, BigNumberish, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'getActiveShareByIndex', values: [AddressLike, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'getAllUserActiveShares', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'getShareRedemptionDelay', values?: undefined): string;
    encodeFunctionData(functionFragment: 'getTotalActiveShares', values?: undefined): string;
    encodeFunctionData(functionFragment: 'getUserActiveShares', values: [AddressLike, BigNumberish, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'getUserActiveSharesCount', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'getUserShare', values: [AddressLike, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'getUserShareCount', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'getUserShares', values: [AddressLike, BigNumberish, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'getUserTotalActiveShares', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'redeemShare', values: [AddressLike, BigNumberish]): string;
    decodeFunctionResult(functionFragment: 'canRedeemShare', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'createShare', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getActiveShareByIndex', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getAllUserActiveShares', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getShareRedemptionDelay', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getTotalActiveShares', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getUserActiveShares', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getUserActiveSharesCount', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getUserShare', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getUserShareCount', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getUserShares', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getUserTotalActiveShares', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'redeemShare', data: BytesLike): Result;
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
export interface IShareManager extends BaseContract {
    connect(runner?: ContractRunner | null): IShareManager;
    waitForDeployment(): Promise<this>;
    interface: IShareManagerInterface;
    queryFilter<TCEvent extends TypedContractEvent>(event: TCEvent, fromBlockOrBlockhash?: string | number | undefined, toBlock?: string | number | undefined): Promise<Array<TypedEventLog<TCEvent>>>;
    queryFilter<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, fromBlockOrBlockhash?: string | number | undefined, toBlock?: string | number | undefined): Promise<Array<TypedEventLog<TCEvent>>>;
    on<TCEvent extends TypedContractEvent>(event: TCEvent, listener: TypedListener<TCEvent>): Promise<this>;
    on<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, listener: TypedListener<TCEvent>): Promise<this>;
    once<TCEvent extends TypedContractEvent>(event: TCEvent, listener: TypedListener<TCEvent>): Promise<this>;
    once<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, listener: TypedListener<TCEvent>): Promise<this>;
    listeners<TCEvent extends TypedContractEvent>(event: TCEvent): Promise<Array<TypedListener<TCEvent>>>;
    listeners(eventName?: string): Promise<Array<Listener>>;
    removeAllListeners<TCEvent extends TypedContractEvent>(event?: TCEvent): Promise<this>;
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
    redeemShare: TypedContractMethod<[
        _user: AddressLike,
        _shareId: BigNumberish
    ], [
        [bigint, bigint] & {
            shareAmount: bigint;
            sharePrice: bigint;
        }
    ], 'nonpayable'>;
    getFunction<T extends ContractMethod = ContractMethod>(key: string | FunctionFragment): T;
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
    getFunction(nameOrSignature: 'redeemShare'): TypedContractMethod<[
        _user: AddressLike,
        _shareId: BigNumberish
    ], [
        [bigint, bigint] & {
            shareAmount: bigint;
            sharePrice: bigint;
        }
    ], 'nonpayable'>;
    getEvent(key: 'ShareCreated'): TypedContractEvent<ShareCreatedEvent.InputTuple, ShareCreatedEvent.OutputTuple, ShareCreatedEvent.OutputObject>;
    getEvent(key: 'ShareRedeemed'): TypedContractEvent<ShareRedeemedEvent.InputTuple, ShareRedeemedEvent.OutputTuple, ShareRedeemedEvent.OutputObject>;
    filters: {
        'ShareCreated(address,uint256,uint256,uint256)': TypedContractEvent<ShareCreatedEvent.InputTuple, ShareCreatedEvent.OutputTuple, ShareCreatedEvent.OutputObject>;
        ShareCreated: TypedContractEvent<ShareCreatedEvent.InputTuple, ShareCreatedEvent.OutputTuple, ShareCreatedEvent.OutputObject>;
        'ShareRedeemed(address,uint256,uint256,uint256)': TypedContractEvent<ShareRedeemedEvent.InputTuple, ShareRedeemedEvent.OutputTuple, ShareRedeemedEvent.OutputObject>;
        ShareRedeemed: TypedContractEvent<ShareRedeemedEvent.InputTuple, ShareRedeemedEvent.OutputTuple, ShareRedeemedEvent.OutputObject>;
    };
}
//# sourceMappingURL=IShareManager.d.ts.map