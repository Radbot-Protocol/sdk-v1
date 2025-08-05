import type { BaseContract, BigNumberish, BytesLike, FunctionFragment, Result, Interface, AddressLike, ContractRunner, ContractMethod, Listener } from "ethers";
import type { TypedContractEvent, TypedDeferredTopicFilter, TypedEventLog, TypedListener, TypedContractMethod } from "../common.js";
export interface MockStaticOracleInterface extends Interface {
    getFunction(nameOrSignature: "getPrice" | "quoteAllAvailablePoolsWithTimePeriod" | "setPrice"): FunctionFragment;
    encodeFunctionData(functionFragment: 'getPrice', values?: undefined): string;
    encodeFunctionData(functionFragment: 'quoteAllAvailablePoolsWithTimePeriod', values: [BigNumberish, AddressLike, AddressLike, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'setPrice', values: [BigNumberish]): string;
    decodeFunctionResult(functionFragment: 'getPrice', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'quoteAllAvailablePoolsWithTimePeriod', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'setPrice', data: BytesLike): Result;
}
export interface MockStaticOracle extends BaseContract {
    connect(runner?: ContractRunner | null): MockStaticOracle;
    waitForDeployment(): Promise<this>;
    interface: MockStaticOracleInterface;
    queryFilter<TCEvent extends TypedContractEvent>(event: TCEvent, fromBlockOrBlockhash?: string | number | undefined, toBlock?: string | number | undefined): Promise<Array<TypedEventLog<TCEvent>>>;
    queryFilter<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, fromBlockOrBlockhash?: string | number | undefined, toBlock?: string | number | undefined): Promise<Array<TypedEventLog<TCEvent>>>;
    on<TCEvent extends TypedContractEvent>(event: TCEvent, listener: TypedListener<TCEvent>): Promise<this>;
    on<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, listener: TypedListener<TCEvent>): Promise<this>;
    once<TCEvent extends TypedContractEvent>(event: TCEvent, listener: TypedListener<TCEvent>): Promise<this>;
    once<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, listener: TypedListener<TCEvent>): Promise<this>;
    listeners<TCEvent extends TypedContractEvent>(event: TCEvent): Promise<Array<TypedListener<TCEvent>>>;
    listeners(eventName?: string): Promise<Array<Listener>>;
    removeAllListeners<TCEvent extends TypedContractEvent>(event?: TCEvent): Promise<this>;
    getPrice: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    quoteAllAvailablePoolsWithTimePeriod: TypedContractMethod<[
        baseAmount: BigNumberish,
        baseToken: AddressLike,
        quoteToken: AddressLike,
        period: BigNumberish
    ], [
        [bigint, string[]] & {
            quoteAmount: bigint;
            queriedPools: string[];
        }
    ], 'view'>;
    setPrice: TypedContractMethod<[
        price: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    getFunction<T extends ContractMethod = ContractMethod>(key: string | FunctionFragment): T;
    getFunction(nameOrSignature: 'getPrice'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'quoteAllAvailablePoolsWithTimePeriod'): TypedContractMethod<[
        baseAmount: BigNumberish,
        baseToken: AddressLike,
        quoteToken: AddressLike,
        period: BigNumberish
    ], [
        [bigint, string[]] & {
            quoteAmount: bigint;
            queriedPools: string[];
        }
    ], 'view'>;
    getFunction(nameOrSignature: 'setPrice'): TypedContractMethod<[
        price: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    filters: {};
}
//# sourceMappingURL=MockStaticOracle.d.ts.map