import type { BaseContract, BigNumberish, BytesLike, FunctionFragment, Result, Interface, EventFragment, AddressLike, ContractRunner, ContractMethod, Listener } from "ethers";
import type { TypedContractEvent, TypedDeferredTopicFilter, TypedEventLog, TypedLogDescription, TypedListener, TypedContractMethod } from "../common.js";
export interface TreasuryVaultInterface extends Interface {
    getFunction(nameOrSignature: "BASE_BALANCE_THRESHOLD" | "DEFAULT_ADMIN_ROLE" | "EPOCH_DURATION" | "PERCENTAGE_PRECISION" | "PROTOCOL_ROLE" | "WITHDRAWAL_LIMIT_PERCENTAGE" | "getBalance" | "getBalanceThreshold" | "getEpochInfo" | "getRoleAdmin" | "grantPoolOperatorRole" | "grantRole" | "hasRole" | "lastWithdrawalTime" | "maxWithdrawalAmount" | "owner" | "receiveFrom" | "recharge" | "renounceOwnership" | "renounceRole" | "revokePoolOperatorRole" | "revokeRole" | "sendTo" | "startNewEpoch" | "supportsInterface" | "token" | "transferOwnership" | "withdraw" | "withdrawalCooldownPeriod"): FunctionFragment;
    getEvent(nameOrSignatureOrTopic: "EmergencyPause" | "EmergencyUnpause" | "EpochStarted" | "EpochWithdrawalLimitReached" | "OwnershipTransferred" | "PoolOperatorGranted" | "PoolOperatorRevoked" | "ProtocolRoleGranted" | "ProtocolRoleRevoked" | "RoleAdminChanged" | "RoleGranted" | "RoleRevoked" | "TokensReceived" | "TokensSent" | "VaultRecharged" | "VaultWithdrawn" | "Withdraw"): EventFragment;
    encodeFunctionData(functionFragment: 'BASE_BALANCE_THRESHOLD', values?: undefined): string;
    encodeFunctionData(functionFragment: 'DEFAULT_ADMIN_ROLE', values?: undefined): string;
    encodeFunctionData(functionFragment: 'EPOCH_DURATION', values?: undefined): string;
    encodeFunctionData(functionFragment: 'PERCENTAGE_PRECISION', values?: undefined): string;
    encodeFunctionData(functionFragment: 'PROTOCOL_ROLE', values?: undefined): string;
    encodeFunctionData(functionFragment: 'WITHDRAWAL_LIMIT_PERCENTAGE', values?: undefined): string;
    encodeFunctionData(functionFragment: 'getBalance', values?: undefined): string;
    encodeFunctionData(functionFragment: 'getBalanceThreshold', values?: undefined): string;
    encodeFunctionData(functionFragment: 'getEpochInfo', values?: undefined): string;
    encodeFunctionData(functionFragment: 'getRoleAdmin', values: [BytesLike]): string;
    encodeFunctionData(functionFragment: 'grantPoolOperatorRole', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'grantRole', values: [BytesLike, AddressLike]): string;
    encodeFunctionData(functionFragment: 'hasRole', values: [BytesLike, AddressLike]): string;
    encodeFunctionData(functionFragment: 'lastWithdrawalTime', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'maxWithdrawalAmount', values?: undefined): string;
    encodeFunctionData(functionFragment: 'owner', values?: undefined): string;
    encodeFunctionData(functionFragment: 'receiveFrom', values: [AddressLike, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'recharge', values: [BigNumberish]): string;
    encodeFunctionData(functionFragment: 'renounceOwnership', values?: undefined): string;
    encodeFunctionData(functionFragment: 'renounceRole', values: [BytesLike, AddressLike]): string;
    encodeFunctionData(functionFragment: 'revokePoolOperatorRole', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'revokeRole', values: [BytesLike, AddressLike]): string;
    encodeFunctionData(functionFragment: 'sendTo', values: [AddressLike, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'startNewEpoch', values?: undefined): string;
    encodeFunctionData(functionFragment: 'supportsInterface', values: [BytesLike]): string;
    encodeFunctionData(functionFragment: 'token', values?: undefined): string;
    encodeFunctionData(functionFragment: 'transferOwnership', values: [AddressLike]): string;
    encodeFunctionData(functionFragment: 'withdraw', values: [AddressLike, BigNumberish]): string;
    encodeFunctionData(functionFragment: 'withdrawalCooldownPeriod', values?: undefined): string;
    decodeFunctionResult(functionFragment: 'BASE_BALANCE_THRESHOLD', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'DEFAULT_ADMIN_ROLE', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'EPOCH_DURATION', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'PERCENTAGE_PRECISION', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'PROTOCOL_ROLE', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'WITHDRAWAL_LIMIT_PERCENTAGE', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getBalance', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getBalanceThreshold', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getEpochInfo', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'getRoleAdmin', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'grantPoolOperatorRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'grantRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'hasRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'lastWithdrawalTime', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'maxWithdrawalAmount', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'owner', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'receiveFrom', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'recharge', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'renounceOwnership', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'renounceRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'revokePoolOperatorRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'revokeRole', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'sendTo', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'startNewEpoch', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'supportsInterface', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'token', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'transferOwnership', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'withdraw', data: BytesLike): Result;
    decodeFunctionResult(functionFragment: 'withdrawalCooldownPeriod', data: BytesLike): Result;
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
export declare namespace OwnershipTransferredEvent {
    type InputTuple = [previousOwner: AddressLike, newOwner: AddressLike];
    type OutputTuple = [previousOwner: string, newOwner: string];
    interface OutputObject {
        previousOwner: string;
        newOwner: string;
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
export declare namespace ProtocolRoleGrantedEvent {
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
export declare namespace ProtocolRoleRevokedEvent {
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
export declare namespace VaultRechargedEvent {
    type InputTuple = [from: AddressLike, amount: BigNumberish];
    type OutputTuple = [from: string, amount: bigint];
    interface OutputObject {
        from: string;
        amount: bigint;
    }
    type Event = TypedContractEvent<InputTuple, OutputTuple, OutputObject>;
    type Filter = TypedDeferredTopicFilter<Event>;
    type Log = TypedEventLog<Event>;
    type LogDescription = TypedLogDescription<Event>;
}
export declare namespace VaultWithdrawnEvent {
    type InputTuple = [from: AddressLike, to: AddressLike, amount: BigNumberish];
    type OutputTuple = [from: string, to: string, amount: bigint];
    interface OutputObject {
        from: string;
        to: string;
        amount: bigint;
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
export interface TreasuryVault extends BaseContract {
    connect(runner?: ContractRunner | null): TreasuryVault;
    waitForDeployment(): Promise<this>;
    interface: TreasuryVaultInterface;
    queryFilter<TCEvent extends TypedContractEvent>(event: TCEvent, fromBlockOrBlockhash?: string | number | undefined, toBlock?: string | number | undefined): Promise<Array<TypedEventLog<TCEvent>>>;
    queryFilter<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, fromBlockOrBlockhash?: string | number | undefined, toBlock?: string | number | undefined): Promise<Array<TypedEventLog<TCEvent>>>;
    on<TCEvent extends TypedContractEvent>(event: TCEvent, listener: TypedListener<TCEvent>): Promise<this>;
    on<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, listener: TypedListener<TCEvent>): Promise<this>;
    once<TCEvent extends TypedContractEvent>(event: TCEvent, listener: TypedListener<TCEvent>): Promise<this>;
    once<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, listener: TypedListener<TCEvent>): Promise<this>;
    listeners<TCEvent extends TypedContractEvent>(event: TCEvent): Promise<Array<TypedListener<TCEvent>>>;
    listeners(eventName?: string): Promise<Array<Listener>>;
    removeAllListeners<TCEvent extends TypedContractEvent>(event?: TCEvent): Promise<this>;
    BASE_BALANCE_THRESHOLD: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    DEFAULT_ADMIN_ROLE: TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    EPOCH_DURATION: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    PERCENTAGE_PRECISION: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    PROTOCOL_ROLE: TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    WITHDRAWAL_LIMIT_PERCENTAGE: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getBalance: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getBalanceThreshold: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getEpochInfo: TypedContractMethod<[
    ], [
        [bigint, bigint, bigint, bigint, bigint, bigint, boolean, bigint, bigint, bigint] & {
            epoch: bigint;
            startTime: bigint;
            timeRemaining: bigint;
            balanceSnapshot: bigint;
            withdrawnAmount: bigint;
            withdrawalLimit: bigint;
            thirtyPercentLimitReached: boolean;
            currentBalance: bigint;
            balanceThreshold: bigint;
            tokenDecimals: bigint;
        }
    ], 'view'>;
    getRoleAdmin: TypedContractMethod<[
        role: BytesLike
    ], [
        string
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
    lastWithdrawalTime: TypedContractMethod<[
        arg0: AddressLike
    ], [
        bigint
    ], 'view'>;
    maxWithdrawalAmount: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    owner: TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    receiveFrom: TypedContractMethod<[
        _from: AddressLike,
        _amount: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    recharge: TypedContractMethod<[
        _amount: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    renounceOwnership: TypedContractMethod<[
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
    token: TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    transferOwnership: TypedContractMethod<[
        newOwner: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    withdraw: TypedContractMethod<[
        _to: AddressLike,
        _amount: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    withdrawalCooldownPeriod: TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction<T extends ContractMethod = ContractMethod>(key: string | FunctionFragment): T;
    getFunction(nameOrSignature: 'BASE_BALANCE_THRESHOLD'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'DEFAULT_ADMIN_ROLE'): TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    getFunction(nameOrSignature: 'EPOCH_DURATION'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'PERCENTAGE_PRECISION'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'PROTOCOL_ROLE'): TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    getFunction(nameOrSignature: 'WITHDRAWAL_LIMIT_PERCENTAGE'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'getBalance'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'getBalanceThreshold'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'getEpochInfo'): TypedContractMethod<[
    ], [
        [bigint, bigint, bigint, bigint, bigint, bigint, boolean, bigint, bigint, bigint] & {
            epoch: bigint;
            startTime: bigint;
            timeRemaining: bigint;
            balanceSnapshot: bigint;
            withdrawnAmount: bigint;
            withdrawalLimit: bigint;
            thirtyPercentLimitReached: boolean;
            currentBalance: bigint;
            balanceThreshold: bigint;
            tokenDecimals: bigint;
        }
    ], 'view'>;
    getFunction(nameOrSignature: 'getRoleAdmin'): TypedContractMethod<[
        role: BytesLike
    ], [
        string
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
    getFunction(nameOrSignature: 'lastWithdrawalTime'): TypedContractMethod<[
        arg0: AddressLike
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'maxWithdrawalAmount'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getFunction(nameOrSignature: 'owner'): TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    getFunction(nameOrSignature: 'receiveFrom'): TypedContractMethod<[
        _from: AddressLike,
        _amount: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'recharge'): TypedContractMethod<[
        _amount: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'renounceOwnership'): TypedContractMethod<[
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
    getFunction(nameOrSignature: 'token'): TypedContractMethod<[
    ], [
        string
    ], 'view'>;
    getFunction(nameOrSignature: 'transferOwnership'): TypedContractMethod<[
        newOwner: AddressLike
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'withdraw'): TypedContractMethod<[
        _to: AddressLike,
        _amount: BigNumberish
    ], [
        void
    ], 'nonpayable'>;
    getFunction(nameOrSignature: 'withdrawalCooldownPeriod'): TypedContractMethod<[
    ], [
        bigint
    ], 'view'>;
    getEvent(key: 'EmergencyPause'): TypedContractEvent<EmergencyPauseEvent.InputTuple, EmergencyPauseEvent.OutputTuple, EmergencyPauseEvent.OutputObject>;
    getEvent(key: 'EmergencyUnpause'): TypedContractEvent<EmergencyUnpauseEvent.InputTuple, EmergencyUnpauseEvent.OutputTuple, EmergencyUnpauseEvent.OutputObject>;
    getEvent(key: 'EpochStarted'): TypedContractEvent<EpochStartedEvent.InputTuple, EpochStartedEvent.OutputTuple, EpochStartedEvent.OutputObject>;
    getEvent(key: 'EpochWithdrawalLimitReached'): TypedContractEvent<EpochWithdrawalLimitReachedEvent.InputTuple, EpochWithdrawalLimitReachedEvent.OutputTuple, EpochWithdrawalLimitReachedEvent.OutputObject>;
    getEvent(key: 'OwnershipTransferred'): TypedContractEvent<OwnershipTransferredEvent.InputTuple, OwnershipTransferredEvent.OutputTuple, OwnershipTransferredEvent.OutputObject>;
    getEvent(key: 'PoolOperatorGranted'): TypedContractEvent<PoolOperatorGrantedEvent.InputTuple, PoolOperatorGrantedEvent.OutputTuple, PoolOperatorGrantedEvent.OutputObject>;
    getEvent(key: 'PoolOperatorRevoked'): TypedContractEvent<PoolOperatorRevokedEvent.InputTuple, PoolOperatorRevokedEvent.OutputTuple, PoolOperatorRevokedEvent.OutputObject>;
    getEvent(key: 'ProtocolRoleGranted'): TypedContractEvent<ProtocolRoleGrantedEvent.InputTuple, ProtocolRoleGrantedEvent.OutputTuple, ProtocolRoleGrantedEvent.OutputObject>;
    getEvent(key: 'ProtocolRoleRevoked'): TypedContractEvent<ProtocolRoleRevokedEvent.InputTuple, ProtocolRoleRevokedEvent.OutputTuple, ProtocolRoleRevokedEvent.OutputObject>;
    getEvent(key: 'RoleAdminChanged'): TypedContractEvent<RoleAdminChangedEvent.InputTuple, RoleAdminChangedEvent.OutputTuple, RoleAdminChangedEvent.OutputObject>;
    getEvent(key: 'RoleGranted'): TypedContractEvent<RoleGrantedEvent.InputTuple, RoleGrantedEvent.OutputTuple, RoleGrantedEvent.OutputObject>;
    getEvent(key: 'RoleRevoked'): TypedContractEvent<RoleRevokedEvent.InputTuple, RoleRevokedEvent.OutputTuple, RoleRevokedEvent.OutputObject>;
    getEvent(key: 'TokensReceived'): TypedContractEvent<TokensReceivedEvent.InputTuple, TokensReceivedEvent.OutputTuple, TokensReceivedEvent.OutputObject>;
    getEvent(key: 'TokensSent'): TypedContractEvent<TokensSentEvent.InputTuple, TokensSentEvent.OutputTuple, TokensSentEvent.OutputObject>;
    getEvent(key: 'VaultRecharged'): TypedContractEvent<VaultRechargedEvent.InputTuple, VaultRechargedEvent.OutputTuple, VaultRechargedEvent.OutputObject>;
    getEvent(key: 'VaultWithdrawn'): TypedContractEvent<VaultWithdrawnEvent.InputTuple, VaultWithdrawnEvent.OutputTuple, VaultWithdrawnEvent.OutputObject>;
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
        'OwnershipTransferred(address,address)': TypedContractEvent<OwnershipTransferredEvent.InputTuple, OwnershipTransferredEvent.OutputTuple, OwnershipTransferredEvent.OutputObject>;
        OwnershipTransferred: TypedContractEvent<OwnershipTransferredEvent.InputTuple, OwnershipTransferredEvent.OutputTuple, OwnershipTransferredEvent.OutputObject>;
        'PoolOperatorGranted(address)': TypedContractEvent<PoolOperatorGrantedEvent.InputTuple, PoolOperatorGrantedEvent.OutputTuple, PoolOperatorGrantedEvent.OutputObject>;
        PoolOperatorGranted: TypedContractEvent<PoolOperatorGrantedEvent.InputTuple, PoolOperatorGrantedEvent.OutputTuple, PoolOperatorGrantedEvent.OutputObject>;
        'PoolOperatorRevoked(address)': TypedContractEvent<PoolOperatorRevokedEvent.InputTuple, PoolOperatorRevokedEvent.OutputTuple, PoolOperatorRevokedEvent.OutputObject>;
        PoolOperatorRevoked: TypedContractEvent<PoolOperatorRevokedEvent.InputTuple, PoolOperatorRevokedEvent.OutputTuple, PoolOperatorRevokedEvent.OutputObject>;
        'ProtocolRoleGranted(address)': TypedContractEvent<ProtocolRoleGrantedEvent.InputTuple, ProtocolRoleGrantedEvent.OutputTuple, ProtocolRoleGrantedEvent.OutputObject>;
        ProtocolRoleGranted: TypedContractEvent<ProtocolRoleGrantedEvent.InputTuple, ProtocolRoleGrantedEvent.OutputTuple, ProtocolRoleGrantedEvent.OutputObject>;
        'ProtocolRoleRevoked(address)': TypedContractEvent<ProtocolRoleRevokedEvent.InputTuple, ProtocolRoleRevokedEvent.OutputTuple, ProtocolRoleRevokedEvent.OutputObject>;
        ProtocolRoleRevoked: TypedContractEvent<ProtocolRoleRevokedEvent.InputTuple, ProtocolRoleRevokedEvent.OutputTuple, ProtocolRoleRevokedEvent.OutputObject>;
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
        'VaultRecharged(address,uint256)': TypedContractEvent<VaultRechargedEvent.InputTuple, VaultRechargedEvent.OutputTuple, VaultRechargedEvent.OutputObject>;
        VaultRecharged: TypedContractEvent<VaultRechargedEvent.InputTuple, VaultRechargedEvent.OutputTuple, VaultRechargedEvent.OutputObject>;
        'VaultWithdrawn(address,address,uint256)': TypedContractEvent<VaultWithdrawnEvent.InputTuple, VaultWithdrawnEvent.OutputTuple, VaultWithdrawnEvent.OutputObject>;
        VaultWithdrawn: TypedContractEvent<VaultWithdrawnEvent.InputTuple, VaultWithdrawnEvent.OutputTuple, VaultWithdrawnEvent.OutputObject>;
        'Withdraw(address,uint256)': TypedContractEvent<WithdrawEvent.InputTuple, WithdrawEvent.OutputTuple, WithdrawEvent.OutputObject>;
        Withdraw: TypedContractEvent<WithdrawEvent.InputTuple, WithdrawEvent.OutputTuple, WithdrawEvent.OutputObject>;
    };
}
//# sourceMappingURL=TreasuryVault.d.ts.map