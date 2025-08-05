import type { BaseContract, BigNumberish, BytesLike, FunctionFragment, Result, Interface, EventFragment, AddressLike, ContractRunner, ContractMethod, Listener } from "ethers";
import type { TypedContractEvent, TypedDeferredTopicFilter, TypedEventLog, TypedLogDescription, TypedListener, TypedContractMethod } from "../../../common.js";
export declare namespace IHistoryManager {
    type FinancialEntryStruct = {
        timestamp: BigNumberish;
        transactionType: BigNumberish;
        usdcAmount: BigNumberish;
        shareAmount: BigNumberish;
        sharePrice: BigNumberish;
        isEarning: boolean;
        details: BytesLike;
    };
    type FinancialEntryStructOutput = [timestamp: bigint, transactionType: bigint, usdcAmount: bigint, shareAmount: bigint, sharePrice: bigint, isEarning: boolean, details: string] & {
        timestamp: bigint;
        transactionType: bigint;
        usdcAmount: bigint;
        shareAmount: bigint;
        sharePrice: bigint;
        isEarning: boolean;
        details: string;
    };
}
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
export interface IHistoryManagerInterface extends Interface {
    getFunction(nameOrSignature: "calculateUserProfit" | "getRecentTransactions" | "getTransaction" | "getTransactionCount" | "getUserCashFlow" | "getUserFinancialHistory" | "getUserFinancialSummary" | "recordTransaction"): FunctionFragment;
    getEvent(nameOrSignatureOrTopic: "FinancialEntryAdded" | "ProfitCalculated"): EventFragment;
    encodeFunctionData(functionFragment: 'calculateUserProfit', values: [AddressLike, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'getRecentTransactions', values: [AddressLike, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'getTransaction', values: [AddressLike, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'getTransactionCount', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'getUserCashFlow', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'getUserFinancialHistory', values: [AddressLike, BigNumberish, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'getUserFinancialSummary', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'recordTransaction', values: [AddressLike, BigNumberish, BigNumberish, BigNumberish, BigNumberish, BytesLike]): string;
    decodeFunctionResult(functionFragment: 'calculateUserProfit', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getRecentTransactions', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getTransaction', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getTransactionCount', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getUserCashFlow', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getUserFinancialHistory', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getUserFinancialSummary', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'recordTransaction', data: BytesLike): Result;
}
export declare namespace FinancialEntryAddedEvent {
    type InputTuple = [user: AddressLike, transactionType: BigNumberish, usdcAmount: BigNumberish, isEarning: boolean];
    type OutputTuple = [user: string, transactionType: bigint, usdcAmount: bigint, isEarning: boolean];
    interface OutputObject {
        user: string;
        transactionType: bigint;
        usdcAmount: bigint;
        isEarning: boolean;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace ProfitCalculatedEvent {
    type InputTuple = [user: AddressLike, netProfit: BigNumberish, timestamp: BigNumberish];
    type OutputTuple = [user: string, netProfit: bigint, timestamp: bigint];
    interface OutputObject {
        user: string;
        netProfit: bigint;
        timestamp: bigint;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export interface IHistoryManager extends BaseContract {
    connect(runner?: ContractRunner | null): IHistoryManager;
    waitForDeployment(): Promise<this>;
    interface: IHistoryManagerInterface;
    queryFilter<TCEvent extends TypedContractEvent>(event: TCEvent, fromBlockOrBlockhash?: string | number | undefined, toBlock?: string | number | undefined): Promise<Array<TypedEventLog<TCEvent>>>;
    queryFilter<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, fromBlockOrBlockhash?: string | number | undefined, toBlock?: string | number | undefined): Promise<Array<TypedEventLog<TCEvent>>>;
    on<TCEvent extends TypedContractEvent>(event: TCEvent, listener: TypedListener<TCEvent>): Promise<this>;
    on<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, listener: TypedListener<TCEvent>): Promise<this>;
    once<TCEvent extends TypedContractEvent>(event: TCEvent, listener: TypedListener<TCEvent>): Promise<this>;
    once<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, listener: TypedListener<TCEvent>): Promise<this>;
    listeners<TCEvent extends TypedContractEvent>(event: TCEvent): Promise<Array<TypedListener<TCEvent>>>;
    listeners(eventName?: string): Promise<Array<Listener>>;
    removeAllListeners<TCEvent extends TypedContractEvent>(event?: TCEvent): Promise<this>;
    calculateUserProfit: TypedContractMethod<[
        _user: AddressLike,
        _currentSharePrice: BigNumberish
    ], [
        [bigint, bigint, bigint] & {
            realizedProfit: bigint;
            unrealizedProfit: bigint;
            totalProfit: bigint;
        }
    ], 'view'>;
    getRecentTransactions: TypedContractMethod<[
        _user: AddressLike,
        _count: BigNumberish
    ], [
        IHistoryManager.FinancialEntryStructOutput[]
    ], 'view'>;
    getTransaction: TypedContractMethod<[
        _user: AddressLike,
        _transactionIndex: BigNumberish
    ], [
        IHistoryManager.FinancialEntryStructOutput
    ], 'view'>;
    getTransactionCount: TypedContractMethod<[
        _user: AddressLike
    ], [
        bigint
    ], 'view'>;
    getUserCashFlow: TypedContractMethod<[
        _user: AddressLike
    ], [
        [bigint, bigint, bigint] & {
            totalEarnings: bigint;
            totalSpending: bigint;
            netCashFlow: bigint;
        }
    ], 'view'>;
    getUserFinancialHistory: TypedContractMethod<[
        _user: AddressLike,
        _offset: BigNumberish,
        _limit: BigNumberish
    ], [
        [IHistoryManager.FinancialEntryStructOutput[], bigint] & {
            history: IHistoryManager.FinancialEntryStructOutput[];
            totalCount: bigint;
        }
    ], 'view'>;
    getUserFinancialSummary: TypedContractMethod<[
        _user: AddressLike
    ], [
        IUserFinancialSummary.UserFinancialSummaryStructOutput
    ], 'view'>;
    recordTransaction: TypedContractMethod<[
        _user: AddressLike,
        _transactionType: BigNumberish,
        _usdcAmount: BigNumberish,
        _shareAmount: BigNumberish,
        _sharePrice: BigNumberish,
        _details: BytesLike
    ], [
        void
    ], 'nonpayable'>;
    getFunction<T extends ContractMethod = ContractMethod>(key: string | FunctionFragment): T;
    getFunction(nameOrSignature: 'calculateUserProfit'): TypedContractMethod<[
        _user: AddressLike,
        _currentSharePrice: BigNumberish
    ], [
        [bigint, bigint, bigint] & {
            realizedProfit: bigint;
            unrealizedProfit: bigint;
            totalProfit: bigint;
        }
    ], 'view'>;
    getFunction(nameOrSignature: 'getRecentTransactions'): TypedContractMethod<[
        _user: AddressLike,
        _count: BigNumberish
    ], [
        IHistoryManager.FinancialEntryStructOutput[]
    ], 'view'>;
    getFunction(nameOrSignature: 'getTransaction'): TypedContractMethod<[
        _user: AddressLike,
        _transactionIndex: BigNumberish
    ], [
        IHistoryManager.FinancialEntryStructOutput
    ], 'view'>;
    getFunction(nameOrSignature: 'getTransactionCount'): TypedContractMethod<[
        _user: AddressLike
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'getUserCashFlow'): TypedContractMethod<[
        _user: AddressLike
    ], [
        [bigint, bigint, bigint] & {
            totalEarnings: bigint;
            totalSpending: bigint;
            netCashFlow: bigint;
        }
    ], 'view'>;
    getFunction(nameOrSignature: 'getUserFinancialHistory'): TypedContractMethod<[
        _user: AddressLike,
        _offset: BigNumberish,
        _limit: BigNumberish
    ], [
        [IHistoryManager.FinancialEntryStructOutput[], bigint] & {
            history: IHistoryManager.FinancialEntryStructOutput[];
            totalCount: bigint;
        }
    ], 'view'>;
    getFunction(nameOrSignature: 'getUserFinancialSummary'): TypedContractMethod<[
        _user: AddressLike
    ], [
        IUserFinancialSummary.UserFinancialSummaryStructOutput
    ], 'view'>;
    getFunction(nameOrSignature: 'recordTransaction'): TypedContractMethod<[
        _user: AddressLike,
        _transactionType: BigNumberish,
        _usdcAmount: BigNumberish,
        _shareAmount: BigNumberish,
        _sharePrice: BigNumberish,
        _details: BytesLike
    ], [
        void
    ], 'nonpayable'>;
    getEvent(key: 'FinancialEntryAdded'): TypedContractEvent<FinancialEntryAddedEvent.InputTuple, FinancialEntryAddedEvent.OutputTuple, FinancialEntryAddedEvent.OutputObject>;
    getEvent(key: 'ProfitCalculated'): TypedContractEvent<ProfitCalculatedEvent.InputTuple, ProfitCalculatedEvent.OutputTuple, ProfitCalculatedEvent.OutputObject>;
    filters: {
        'FinancialEntryAdded(address,uint8,uint256,bool)': TypedContractEvent<FinancialEntryAddedEvent.InputTuple, FinancialEntryAddedEvent.OutputTuple, FinancialEntryAddedEvent.OutputObject>;
        FinancialEntryAdded: TypedContractEvent<FinancialEntryAddedEvent.InputTuple, FinancialEntryAddedEvent.OutputTuple, FinancialEntryAddedEvent.OutputObject>;
        'ProfitCalculated(address,int256,uint256)': TypedContractEvent<ProfitCalculatedEvent.InputTuple, ProfitCalculatedEvent.OutputTuple, ProfitCalculatedEvent.OutputObject>;
        ProfitCalculated: TypedContractEvent<ProfitCalculatedEvent.InputTuple, ProfitCalculatedEvent.OutputTuple, ProfitCalculatedEvent.OutputObject>;
    };
}
//# sourceMappingURL=IHistoryManager.d.ts.map