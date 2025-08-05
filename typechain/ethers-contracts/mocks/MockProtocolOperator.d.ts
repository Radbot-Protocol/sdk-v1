import type { BaseContract, BigNumberish, BytesLike, FunctionFragment, Result, Interface, AddressLike, ContractRunner, ContractMethod, Listener } from "ethers";
import type { TypedContractEvent, TypedDeferredTopicFilter, TypedEventLog, TypedListener, TypedContractMethod } from "../common.js";
export interface MockProtocolOperatorInterface extends Interface {
    getFunction(nameOrSignature: "claimReferralRewards" | "createShare" | "distributeReferralBonuses" | "establishReferral" | "receiveFrom" | "recordTransaction" | "redeemShare" | "sendTo"): FunctionFragment;
    encodeFunctionData(functionFragment: 'claimReferralRewards', values: [AddressLike, AddressLike, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'createShare', values: [AddressLike, AddressLike, BigNumberish, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'distributeReferralBonuses', values: [AddressLike, AddressLike[], BigNumberish[]]): string;
    encodeFunctionData(functionFragment: 'establishReferral', values: [AddressLike, AddressLike, AddressLike]): string;
    encodeFunctionData(functionFragment: 'receiveFrom', values: [AddressLike, AddressLike, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'recordTransaction', values: [AddressLike, AddressLike, BigNumberish, BigNumberish, BigNumberish, BigNumberish, BytesLike]): string;
    encodeFunctionData(functionFragment: 'redeemShare', values: [AddressLike, AddressLike, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'sendTo', values: [AddressLike, AddressLike, BigNumberish]): string;
    decodeFunctionResult(functionFragment: 'claimReferralRewards', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'createShare', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'distributeReferralBonuses', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'establishReferral', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'receiveFrom', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'recordTransaction', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'redeemShare', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'sendTo', data: BytesLike): Result;
}
export interface MockProtocolOperator extends BaseContract {
    connect(runner?: ContractRunner | null): MockProtocolOperator;
    waitForDeployment(): Promise<this>;
    interface: MockProtocolOperatorInterface;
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
        referralManager: AddressLike,
        user: AddressLike,
        amount: BigNumberish
    ], [
        bigint
    ], 'nonpayable'>;
    createShare: TypedContractMethod<[
        shareManager: AddressLike,
        user: AddressLike,
        shareAmount: BigNumberish,
        sharePrice: BigNumberish
    ], [
        bigint
    ], 'nonpayable'>;
    distributeReferralBonuses: TypedContractMethod<[
        referralManager: AddressLike,
        users: AddressLike[],
        bonusAmounts: BigNumberish[]
    ], [
        void
    ], 'nonpayable'>;
    establishReferral: TypedContractMethod<[
        referralManager: AddressLike,
        user: AddressLike,
        referrer: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    receiveFrom: TypedContractMethod<[
        treasuryVault: AddressLike,
        from: AddressLike,
        amount: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    recordTransaction: TypedContractMethod<[
        historyManager: AddressLike,
        user: AddressLike,
        transactionType: BigNumberish,
        usdcAmount: BigNumberish,
        shareAmount: BigNumberish,
        sharePrice: BigNumberish,
        details: BytesLike
    ], [
        void
    ], 'nonpayable'>;
    redeemShare: TypedContractMethod<[
        shareManager: AddressLike,
        user: AddressLike,
        shareId: BigNumberish
    ], [
        [bigint, bigint] & {
            shareAmount: bigint;
            sharePrice: bigint;
        }
    ], 'nonpayable'>;
    sendTo: TypedContractMethod<[
        treasuryVault: AddressLike,
        to: AddressLike,
        amount: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    getFunction<T extends ContractMethod = ContractMethod>(key: string | FunctionFragment): T;
    getFunction(nameOrSignature: 'claimReferralRewards'): TypedContractMethod<[
        referralManager: AddressLike,
        user: AddressLike,
        amount: BigNumberish
    ], [
        bigint
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'createShare'): TypedContractMethod<[
        shareManager: AddressLike,
        user: AddressLike,
        shareAmount: BigNumberish,
        sharePrice: BigNumberish
    ], [
        bigint
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'distributeReferralBonuses'): TypedContractMethod<[
        referralManager: AddressLike,
        users: AddressLike[],
        bonusAmounts: BigNumberish[]
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'establishReferral'): TypedContractMethod<[
        referralManager: AddressLike,
        user: AddressLike,
        referrer: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'receiveFrom'): TypedContractMethod<[
        treasuryVault: AddressLike,
        from: AddressLike,
        amount: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'recordTransaction'): TypedContractMethod<[
        historyManager: AddressLike,
        user: AddressLike,
        transactionType: BigNumberish,
        usdcAmount: BigNumberish,
        shareAmount: BigNumberish,
        sharePrice: BigNumberish,
        details: BytesLike
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'redeemShare'): TypedContractMethod<[
        shareManager: AddressLike,
        user: AddressLike,
        shareId: BigNumberish
    ], [
        [bigint, bigint] & {
            shareAmount: bigint;
            sharePrice: bigint;
        }
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'sendTo'): TypedContractMethod<[
        treasuryVault: AddressLike,
        to: AddressLike,
        amount: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    filters: {};
}
//# sourceMappingURL=MockProtocolOperator.d.ts.map