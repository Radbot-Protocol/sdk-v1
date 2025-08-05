import type { BaseContract, BigNumberish, BytesLike, FunctionFragment, Result, Interface, AddressLike, ContractRunner, ContractMethod, Listener } from "ethers";
import type { TypedContractEvent, TypedDeferredTopicFilter, TypedEventLog, TypedListener, TypedContractMethod } from "../../common.js";
export interface IRadbotPoolInterface extends Interface {
    getFunction(nameOrSignature: "getBalance" | "receiveFrom" | "sendTo"): FunctionFragment;
    encodeFunctionData(functionFragment: 'getBalance', values?: undefined): string;
    encodeFunctionData(functionFragment: 'receiveFrom', values: [AddressLike, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'sendTo', values: [AddressLike, BigNumberish]): string;
    decodeFunctionResult(functionFragment: 'getBalance', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'receiveFrom', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'sendTo', data: BytesLike): Result;
}
export interface IRadbotPool extends BaseContract {
    connect(runner?: ContractRunner | null): IRadbotPool;
    waitForDeployment(): Promise<this>;
    interface: IRadbotPoolInterface;
    queryFilter<TCEvent extends TypedContractEvent>(event: TCEvent, fromBlockOrBlockhash?: string | number | undefined, toBlock?: string | number | undefined): Promise<Array<TypedEventLog<TCEvent>>>;
    queryFilter<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, fromBlockOrBlockhash?: string | number | undefined, toBlock?: string | number | undefined): Promise<Array<TypedEventLog<TCEvent>>>;
    on<TCEvent extends TypedContractEvent>(event: TCEvent, listener: TypedListener<TCEvent>): Promise<this>;
    on<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, listener: TypedListener<TCEvent>): Promise<this>;
    once<TCEvent extends TypedContractEvent>(event: TCEvent, listener: TypedListener<TCEvent>): Promise<this>;
    once<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, listener: TypedListener<TCEvent>): Promise<this>;
    listeners<TCEvent extends TypedContractEvent>(event: TCEvent): Promise<Array<TypedListener<TCEvent>>>;
    listeners(eventName?: string): Promise<Array<Listener>>;
    removeAllListeners<TCEvent extends TypedContractEvent>(event?: TCEvent): Promise<this>;
    getBalance: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    receiveFrom: TypedContractMethod<[
        from: AddressLike,
        amount: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    sendTo: TypedContractMethod<[
        to: AddressLike,
        amount: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    getFunction<T extends ContractMethod = ContractMethod>(key: string | FunctionFragment): T;
    getFunction(nameOrSignature: 'getBalance'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'receiveFrom'): TypedContractMethod<[
        from: AddressLike,
        amount: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'sendTo'): TypedContractMethod<[
        to: AddressLike,
        amount: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    filters: {};
}
//# sourceMappingURL=IRadbotPool.d.ts.map