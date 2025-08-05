import type { BaseContract, BigNumberish, BytesLike, FunctionFragment, Result, Interface, EventFragment, AddressLike, ContractRunner, ContractMethod, Listener } from "ethers";
import type { TypedContractEvent, TypedDeferredTopicFilter, TypedEventLog, TypedLogDescription, TypedListener, TypedContractMethod } from "../common.js";
export interface RadbotPoolInterface extends Interface {
    getFunction(nameOrSignature: "DEFAULT_ADMIN_ROLE" | "EPOCH_DURATION" | "MAX_WITHDRAWAL_PER_PERIOD" | "PROTOCOL_ROLE" | "getBalance" | "getEpochInfo" | "getRoleAdmin" | "getWithdrawalLimit" | "grantPoolOperatorRole" | "grantRole" | "hasRole" | "poolToken" | "receiveFrom" | "renounceRole" | "revokePoolOperatorRole" | "revokeRole" | "sendTo" | "startNewEpoch" | "supportsInterface" | "withdraw"): FunctionFragment;
    getEvent(nameOrSignatureOrTopic: "EmergencyPause" | "EmergencyUnpause" | "EpochStarted" | "EpochWithdrawalLimitReached" | "PoolOperatorGranted" | "PoolOperatorRevoked" | "RoleAdminChanged" | "RoleGranted" | "RoleRevoked" | "TokensReceived" | "TokensSent" | "Withdraw"): EventFragment;
    encodeFunctionData(functionFragment: 'DEFAULT_ADMIN_ROLE', values?: undefined): string;
    encodeFunctionData(functionFragment: 'EPOCH_DURATION', values?: undefined): string;
    encodeFunctionData(functionFragment: 'MAX_WITHDRAWAL_PER_PERIOD', values?: undefined): string;
    encodeFunctionData(functionFragment: 'PROTOCOL_ROLE', values?: undefined): string;
    encodeFunctionData(functionFragment: 'getBalance', values?: undefined): string;
    encodeFunctionData(functionFragment: 'getEpochInfo', values?: undefined): string;
    encodeFunctionData(functionFragment: 'getRoleAdmin', values: [BytesLike]): string;
    encodeFunctionData(functionFragment: 'getWithdrawalLimit', values?: undefined): string;
    encodeFunctionData(functionFragment: 'grantPoolOperatorRole', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'grantRole', values: [BytesLike, AddressLike]): string;
    encodeFunctionData(functionFragment: 'hasRole', values: [BytesLike, AddressLike]): string;
    encodeFunctionData(functionFragment: 'poolToken', values?: undefined): string;
    encodeFunctionData(functionFragment: 'receiveFrom', values: [AddressLike, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'renounceRole', values: [BytesLike, AddressLike]): string;
    encodeFunctionData(functionFragment: 'revokePoolOperatorRole', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'revokeRole', values: [BytesLike, AddressLike]): string;
    encodeFunctionData(functionFragment: 'sendTo', values: [AddressLike, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'startNewEpoch', values?: undefined): string;
    encodeFunctionData(functionFragment: 'supportsInterface', values: [BytesLike]): string;
    encodeFunctionData(functionFragment: 'withdraw', values: [AddressLike, BigNumberish]): string;
    decodeFunctionResult(functionFragment: 'DEFAULT_ADMIN_ROLE', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'EPOCH_DURATION', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'MAX_WITHDRAWAL_PER_PERIOD', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'PROTOCOL_ROLE', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getBalance', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getEpochInfo', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getRoleAdmin', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getWithdrawalLimit', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'grantPoolOperatorRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'grantRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'hasRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'poolToken', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'receiveFrom', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'renounceRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'revokePoolOperatorRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'revokeRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'sendTo', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'startNewEpoch', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'supportsInterface', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'withdraw', data: BytesLike): Result;
}
export declare namespace EmergencyPauseEvent {
    type InputTuple = [pauser: AddressLike];
    type OutputTuple = [pauser: string];
    interface OutputObject {
        pauser: string;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace EmergencyUnpauseEvent {
    type InputTuple = [unpauser: AddressLike];
    type OutputTuple = [unpauser: string];
    interface OutputObject {
        unpauser: string;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace EpochStartedEvent {
    type InputTuple = [epoch: BigNumberish, balanceSnapshot: BigNumberish, startTime: BigNumberish];
    type OutputTuple = [epoch: bigint, balanceSnapshot: bigint, startTime: bigint];
    interface OutputObject {
        epoch: bigint;
        balanceSnapshot: bigint;
        startTime: bigint;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace EpochWithdrawalLimitReachedEvent {
    type InputTuple = [epoch: BigNumberish, withdrawnAmount: BigNumberish, limit: BigNumberish];
    type OutputTuple = [epoch: bigint, withdrawnAmount: bigint, limit: bigint];
    interface OutputObject {
        epoch: bigint;
        withdrawnAmount: bigint;
        limit: bigint;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace PoolOperatorGrantedEvent {
    type InputTuple = [operator: AddressLike];
    type OutputTuple = [operator: string];
    interface OutputObject {
        operator: string;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace PoolOperatorRevokedEvent {
    type InputTuple = [operator: AddressLike];
    type OutputTuple = [operator: string];
    interface OutputObject {
        operator: string;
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
export declare namespace TokensReceivedEvent {
    type InputTuple = [from: AddressLike, amount: BigNumberish, operator: AddressLike];
    type OutputTuple = [from: string, amount: bigint, operator: string];
    interface OutputObject {
        from: string;
        amount: bigint;
        operator: string;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace TokensSentEvent {
    type InputTuple = [to: AddressLike, amount: BigNumberish, operator: AddressLike];
    type OutputTuple = [to: string, amount: bigint, operator: string];
    interface OutputObject {
        to: string;
        amount: bigint;
        operator: string;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace WithdrawEvent {
    type InputTuple = [to: AddressLike, amount: BigNumberish];
    type OutputTuple = [to: string, amount: bigint];
    interface OutputObject {
        to: string;
        amount: bigint;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export interface RadbotPool extends BaseContract {
    connect(runner?: ContractRunner | null): RadbotPool;
    waitForDeployment(): Promise<this>;
    interface: RadbotPoolInterface;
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
    EPOCH_DURATION: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    MAX_WITHDRAWAL_PER_PERIOD: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    PROTOCOL_ROLE: TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    getBalance: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getEpochInfo: TypedContractMethod<[
    ], [
        [bigint, bigint, bigint, bigint, bigint, bigint, bigint] & {
            epoch: bigint;
            startTime: bigint;
            timeRemaining: bigint;
            withdrawnAmount: bigint;
            withdrawalLimit: bigint;
            currentBalance: bigint;
            tokenDecimals: bigint;
        }
    ], 'view'>;
    getRoleAdmin: TypedContractMethod<[
        role: BytesLike
    ], [
        string
    ], 'view'>;
    getWithdrawalLimit: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    grantPoolOperatorRole: TypedContractMethod<[
        _operator: AddressLike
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
    poolToken: TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    receiveFrom: TypedContractMethod<[
        _from: AddressLike,
        _amount: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    renounceRole: TypedContractMethod<[
        role: BytesLike,
        callerConfirmation: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    revokePoolOperatorRole: TypedContractMethod<[
        _operator: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    revokeRole: TypedContractMethod<[
        role: BytesLike,
        account: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    sendTo: TypedContractMethod<[
        _to: AddressLike,
        _amount: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    startNewEpoch: TypedContractMethod<[
    ], [
        void
    ], 'nonpayable'>;
    supportsInterface: TypedContractMethod<[
        interfaceId: BytesLike
    ], [
        boolean
    ], 'view'>;
    withdraw: TypedContractMethod<[
        _to: AddressLike,
        _amount: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    getFunction<T extends ContractMethod = ContractMethod>(key: string | FunctionFragment): T;
    getFunction(nameOrSignature: 'DEFAULT_ADMIN_ROLE'): TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    getFunction(nameOrSignature: 'EPOCH_DURATION'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'MAX_WITHDRAWAL_PER_PERIOD'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'PROTOCOL_ROLE'): TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    getFunction(nameOrSignature: 'getBalance'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'getEpochInfo'): TypedContractMethod<[
    ], [
        [bigint, bigint, bigint, bigint, bigint, bigint, bigint] & {
            epoch: bigint;
            startTime: bigint;
            timeRemaining: bigint;
            withdrawnAmount: bigint;
            withdrawalLimit: bigint;
            currentBalance: bigint;
            tokenDecimals: bigint;
        }
    ], 'view'>;
    getFunction(nameOrSignature: 'getRoleAdmin'): TypedContractMethod<[
        role: BytesLike
    ], [
        string
    ], 'view'>;
    getFunction(nameOrSignature: 'getWithdrawalLimit'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'grantPoolOperatorRole'): TypedContractMethod<[
        _operator: AddressLike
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
    getFunction(nameOrSignature: 'poolToken'): TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    getFunction(nameOrSignature: 'receiveFrom'): TypedContractMethod<[
        _from: AddressLike,
        _amount: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'renounceRole'): TypedContractMethod<[
        role: BytesLike,
        callerConfirmation: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'revokePoolOperatorRole'): TypedContractMethod<[
        _operator: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'revokeRole'): TypedContractMethod<[
        role: BytesLike,
        account: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'sendTo'): TypedContractMethod<[
        _to: AddressLike,
        _amount: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'startNewEpoch'): TypedContractMethod<[
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'supportsInterface'): TypedContractMethod<[
        interfaceId: BytesLike
    ], [
        boolean
    ], 'view'>;
    getFunction(nameOrSignature: 'withdraw'): TypedContractMethod<[
        _to: AddressLike,
        _amount: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    getEvent(key: 'EmergencyPause'): TypedContractEvent<EmergencyPauseEvent.InputTuple, EmergencyPauseEvent.OutputTuple, EmergencyPauseEvent.OutputObject>;
    getEvent(key: 'EmergencyUnpause'): TypedContractEvent<EmergencyUnpauseEvent.InputTuple, EmergencyUnpauseEvent.OutputTuple, EmergencyUnpauseEvent.OutputObject>;
    getEvent(key: 'EpochStarted'): TypedContractEvent<EpochStartedEvent.InputTuple, EpochStartedEvent.OutputTuple, EpochStartedEvent.OutputObject>;
    getEvent(key: 'EpochWithdrawalLimitReached'): TypedContractEvent<EpochWithdrawalLimitReachedEvent.InputTuple, EpochWithdrawalLimitReachedEvent.OutputTuple, EpochWithdrawalLimitReachedEvent.OutputObject>;
    getEvent(key: 'PoolOperatorGranted'): TypedContractEvent<PoolOperatorGrantedEvent.InputTuple, PoolOperatorGrantedEvent.OutputTuple, PoolOperatorGrantedEvent.OutputObject>;
    getEvent(key: 'PoolOperatorRevoked'): TypedContractEvent<PoolOperatorRevokedEvent.InputTuple, PoolOperatorRevokedEvent.OutputTuple, PoolOperatorRevokedEvent.OutputObject>;
    getEvent(key: 'RoleAdminChanged'): TypedContractEvent<RoleAdminChangedEvent.InputTuple, RoleAdminChangedEvent.OutputTuple, RoleAdminChangedEvent.OutputObject>;
    getEvent(key: 'RoleGranted'): TypedContractEvent<RoleGrantedEvent.InputTuple, RoleGrantedEvent.OutputTuple, RoleGrantedEvent.OutputObject>;
    getEvent(key: 'RoleRevoked'): TypedContractEvent<RoleRevokedEvent.InputTuple, RoleRevokedEvent.OutputTuple, RoleRevokedEvent.OutputObject>;
    getEvent(key: 'TokensReceived'): TypedContractEvent<TokensReceivedEvent.InputTuple, TokensReceivedEvent.OutputTuple, TokensReceivedEvent.OutputObject>;
    getEvent(key: 'TokensSent'): TypedContractEvent<TokensSentEvent.InputTuple, TokensSentEvent.OutputTuple, TokensSentEvent.OutputObject>;
    getEvent(key: 'Withdraw'): TypedContractEvent<WithdrawEvent.InputTuple, WithdrawEvent.OutputTuple, WithdrawEvent.OutputObject>;
    filters: {
        'EmergencyPause(address)': TypedContractEvent<EmergencyPauseEvent.InputTuple, EmergencyPauseEvent.OutputTuple, EmergencyPauseEvent.OutputObject>;
        EmergencyPause: TypedContractEvent<EmergencyPauseEvent.InputTuple, EmergencyPauseEvent.OutputTuple, EmergencyPauseEvent.OutputObject>;
        'EmergencyUnpause(address)': TypedContractEvent<EmergencyUnpauseEvent.InputTuple, EmergencyUnpauseEvent.OutputTuple, EmergencyUnpauseEvent.OutputObject>;
        EmergencyUnpause: TypedContractEvent<EmergencyUnpauseEvent.InputTuple, EmergencyUnpauseEvent.OutputTuple, EmergencyUnpauseEvent.OutputObject>;
        'EpochStarted(uint256,uint256,uint256)': TypedContractEvent<EpochStartedEvent.InputTuple, EpochStartedEvent.OutputTuple, EpochStartedEvent.OutputObject>;
        EpochStarted: TypedContractEvent<EpochStartedEvent.InputTuple, EpochStartedEvent.OutputTuple, EpochStartedEvent.OutputObject>;
        'EpochWithdrawalLimitReached(uint256,uint256,uint256)': TypedContractEvent<EpochWithdrawalLimitReachedEvent.InputTuple, EpochWithdrawalLimitReachedEvent.OutputTuple, EpochWithdrawalLimitReachedEvent.OutputObject>;
        EpochWithdrawalLimitReached: TypedContractEvent<EpochWithdrawalLimitReachedEvent.InputTuple, EpochWithdrawalLimitReachedEvent.OutputTuple, EpochWithdrawalLimitReachedEvent.OutputObject>;
        'PoolOperatorGranted(address)': TypedContractEvent<PoolOperatorGrantedEvent.InputTuple, PoolOperatorGrantedEvent.OutputTuple, PoolOperatorGrantedEvent.OutputObject>;
        PoolOperatorGranted: TypedContractEvent<PoolOperatorGrantedEvent.InputTuple, PoolOperatorGrantedEvent.OutputTuple, PoolOperatorGrantedEvent.OutputObject>;
        'PoolOperatorRevoked(address)': TypedContractEvent<PoolOperatorRevokedEvent.InputTuple, PoolOperatorRevokedEvent.OutputTuple, PoolOperatorRevokedEvent.OutputObject>;
        PoolOperatorRevoked: TypedContractEvent<PoolOperatorRevokedEvent.InputTuple, PoolOperatorRevokedEvent.OutputTuple, PoolOperatorRevokedEvent.OutputObject>;
        'RoleAdminChanged(bytes32,bytes32,bytes32)': TypedContractEvent<RoleAdminChangedEvent.InputTuple, RoleAdminChangedEvent.OutputTuple, RoleAdminChangedEvent.OutputObject>;
        RoleAdminChanged: TypedContractEvent<RoleAdminChangedEvent.InputTuple, RoleAdminChangedEvent.OutputTuple, RoleAdminChangedEvent.OutputObject>;
        'RoleGranted(bytes32,address,address)': TypedContractEvent<RoleGrantedEvent.InputTuple, RoleGrantedEvent.OutputTuple, RoleGrantedEvent.OutputObject>;
        RoleGranted: TypedContractEvent<RoleGrantedEvent.InputTuple, RoleGrantedEvent.OutputTuple, RoleGrantedEvent.OutputObject>;
        'RoleRevoked(bytes32,address,address)': TypedContractEvent<RoleRevokedEvent.InputTuple, RoleRevokedEvent.OutputTuple, RoleRevokedEvent.OutputObject>;
        RoleRevoked: TypedContractEvent<RoleRevokedEvent.InputTuple, RoleRevokedEvent.OutputTuple, RoleRevokedEvent.OutputObject>;
        'TokensReceived(address,uint256,address)': TypedContractEvent<TokensReceivedEvent.InputTuple, TokensReceivedEvent.OutputTuple, TokensReceivedEvent.OutputObject>;
        TokensReceived: TypedContractEvent<TokensReceivedEvent.InputTuple, TokensReceivedEvent.OutputTuple, TokensReceivedEvent.OutputObject>;
        'TokensSent(address,uint256,address)': TypedContractEvent<TokensSentEvent.InputTuple, TokensSentEvent.OutputTuple, TokensSentEvent.OutputObject>;
        TokensSent: TypedContractEvent<TokensSentEvent.InputTuple, TokensSentEvent.OutputTuple, TokensSentEvent.OutputObject>;
        'Withdraw(address,uint256)': TypedContractEvent<WithdrawEvent.InputTuple, WithdrawEvent.OutputTuple, WithdrawEvent.OutputObject>;
        Withdraw: TypedContractEvent<WithdrawEvent.InputTuple, WithdrawEvent.OutputTuple, WithdrawEvent.OutputObject>;
    };
}
//# sourceMappingURL=RadbotPool.d.ts.map