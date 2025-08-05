import type { BaseContract, BigNumberish, BytesLike, FunctionFragment, Result, Interface, ContractRunner, ContractMethod, Listener } from "ethers";
import type { TypedContractEvent, TypedDeferredTopicFilter, TypedEventLog, TypedListener, TypedContractMethod } from "../../../common.js";
export interface IUniswapOracleConsumerInterface extends Interface {
    getFunction(nameOrSignature: "getPrice" | "getRADT_USDC_Quote" | "getUSDC_RADT_Quote"): FunctionFragment;
    encodeFunctionData(functionFragment: 'getPrice', values?: undefined): string;
    encodeFunctionData(functionFragment: 'getRADT_USDC_Quote', values: [BigNumberish]): string;
    encodeFunctionData(functionFragment: 'getUSDC_RADT_Quote', values: [BigNumberish]): string;
    decodeFunctionResult(functionFragment: 'getPrice', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getRADT_USDC_Quote', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getUSDC_RADT_Quote', data: BytesLike): Result;
}
export interface IUniswapOracleConsumer extends BaseContract {
    connect(runner?: ContractRunner | null): IUniswapOracleConsumer;
    waitForDeployment(): Promise<this>;
    interface: IUniswapOracleConsumerInterface;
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
    getRADT_USDC_Quote: TypedContractMethod<[
        amount: BigNumberish
    ], [
        bigint
    ], 'view'>;
    getUSDC_RADT_Quote: TypedContractMethod<[
        amount: BigNumberish
    ], [
        bigint
    ], 'view'>;
    getFunction<T extends ContractMethod = ContractMethod>(key: string | FunctionFragment): T;
    getFunction(nameOrSignature: 'getPrice'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'getRADT_USDC_Quote'): TypedContractMethod<[
        amount: BigNumberish
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'getUSDC_RADT_Quote'): TypedContractMethod<[
        amount: BigNumberish
    ], [
        bigint
    ], 'view'>;
    filters: {};
}
//# sourceMappingURL=IUniswapOracleConsumer.d.ts.map