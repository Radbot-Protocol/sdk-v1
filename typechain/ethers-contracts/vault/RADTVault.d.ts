import type { BaseContract, BigNumberish, BytesLike, FunctionFragment, Result, Interface, EventFragment, AddressLike, ContractRunner, ContractMethod, Listener } from "ethers";
import type { TypedContractEvent, TypedDeferredTopicFilter, TypedEventLog, TypedLogDescription, TypedListener, TypedContractMethod } from "../common.js";
export interface RADTVaultInterface extends Interface {
    getFunction(nameOrSignature: "VAULT_CAP" | "deposit" | "getBalance" | "getVaultCapacity" | "hasDeposited" | "token"): FunctionFragment;
    getEvent(nameOrSignatureOrTopic: "Deposited"): EventFragment;
    encodeFunctionData(functionFragment: 'VAULT_CAP', values?: undefined): string;
    encodeFunctionData(functionFragment: 'deposit', values?: undefined): string;
    encodeFunctionData(functionFragment: 'getBalance', values?: undefined): string;
    encodeFunctionData(functionFragment: 'getVaultCapacity', values?: undefined): string;
    encodeFunctionData(functionFragment: 'hasDeposited', values?: undefined): string;
    encodeFunctionData(functionFragment: 'token', values?: undefined): string;
    decodeFunctionResult(functionFragment: 'VAULT_CAP', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'deposit', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getBalance', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getVaultCapacity', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'hasDeposited', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'token', data: BytesLike): Result;
}
export declare namespace DepositedEvent {
    type InputTuple = [depositor: AddressLike, amount: BigNumberish];
    type OutputTuple = [depositor: string, amount: bigint];
    interface OutputObject {
        depositor: string;
        amount: bigint;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export interface RADTVault extends BaseContract {
    connect(runner?: ContractRunner | null): RADTVault;
    waitForDeployment(): Promise<this>;
    interface: RADTVaultInterface;
    queryFilter<TCEvent extends TypedContractEvent>(event: TCEvent, fromBlockOrBlockhash?: string | number | undefined, toBlock?: string | number | undefined): Promise<Array<TypedEventLog<TCEvent>>>;
    queryFilter<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, fromBlockOrBlockhash?: string | number | undefined, toBlock?: string | number | undefined): Promise<Array<TypedEventLog<TCEvent>>>;
    on<TCEvent extends TypedContractEvent>(event: TCEvent, listener: TypedListener<TCEvent>): Promise<this>;
    on<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, listener: TypedListener<TCEvent>): Promise<this>;
    once<TCEvent extends TypedContractEvent>(event: TCEvent, listener: TypedListener<TCEvent>): Promise<this>;
    once<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, listener: TypedListener<TCEvent>): Promise<this>;
    listeners<TCEvent extends TypedContractEvent>(event: TCEvent): Promise<Array<TypedListener<TCEvent>>>;
    listeners(eventName?: string): Promise<Array<Listener>>;
    removeAllListeners<TCEvent extends TypedContractEvent>(event?: TCEvent): Promise<this>;
    VAULT_CAP: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    deposit: TypedContractMethod<[
    ], [
        void
    ], 'nonpayable'>;
    getBalance: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getVaultCapacity: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    hasDeposited: TypedContractMethod<[
    ], [
        boolean
    ], 'view'>;
    token: TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    getFunction<T extends ContractMethod = ContractMethod>(key: string | FunctionFragment): T;
    getFunction(nameOrSignature: 'VAULT_CAP'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'deposit'): TypedContractMethod<[
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'getBalance'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'getVaultCapacity'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'hasDeposited'): TypedContractMethod<[
    ], [
        boolean
    ], 'view'>;
    getFunction(nameOrSignature: 'token'): TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    getEvent(key: 'Deposited'): TypedContractEvent<DepositedEvent.InputTuple, DepositedEvent.OutputTuple, DepositedEvent.OutputObject>;
    filters: {
        'Deposited(address,uint256)': TypedContractEvent<DepositedEvent.InputTuple, DepositedEvent.OutputTuple, DepositedEvent.OutputObject>;
        Deposited: TypedContractEvent<DepositedEvent.InputTuple, DepositedEvent.OutputTuple, DepositedEvent.OutputObject>;
    };
}
//# sourceMappingURL=RADTVault.d.ts.map