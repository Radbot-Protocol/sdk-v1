import type { BaseContract, BigNumberish, FunctionFragment, Interface, EventFragment, AddressLike, ContractRunner, ContractMethod, Listener } from "ethers";
import type { TypedContractEvent, TypedDeferredTopicFilter, TypedEventLog, TypedLogDescription, TypedListener } from "../../../common.js";
export interface ITreasuryVaultEventsInterface extends Interface {
    getEvent(nameOrSignatureOrTopic: "EmergencyPause" | "EmergencyUnpause" | "EpochStarted" | "EpochWithdrawalLimitReached" | "PoolOperatorGranted" | "PoolOperatorRevoked" | "ProtocolRoleGranted" | "ProtocolRoleRevoked" | "TokensReceived" | "TokensSent" | "VaultRecharged" | "VaultWithdrawn" | "Withdraw"): EventFragment;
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
export interface ITreasuryVaultEvents extends BaseContract {
    connect(runner?: ContractRunner | null): ITreasuryVaultEvents;
    waitForDeployment(): Promise<this>;
    interface: ITreasuryVaultEventsInterface;
    queryFilter<TCEvent extends TypedContractEvent>(event: TCEvent, fromBlockOrBlockhash?: string | number | undefined, toBlock?: string | number | undefined): Promise<Array<TypedEventLog<TCEvent>>>;
    queryFilter<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, fromBlockOrBlockhash?: string | number | undefined, toBlock?: string | number | undefined): Promise<Array<TypedEventLog<TCEvent>>>;
    on<TCEvent extends TypedContractEvent>(event: TCEvent, listener: TypedListener<TCEvent>): Promise<this>;
    on<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, listener: TypedListener<TCEvent>): Promise<this>;
    once<TCEvent extends TypedContractEvent>(event: TCEvent, listener: TypedListener<TCEvent>): Promise<this>;
    once<TCEvent extends TypedContractEvent>(filter: TypedDeferredTopicFilter<TCEvent>, listener: TypedListener<TCEvent>): Promise<this>;
    listeners<TCEvent extends TypedContractEvent>(event: TCEvent): Promise<Array<TypedListener<TCEvent>>>;
    listeners(eventName?: string): Promise<Array<Listener>>;
    removeAllListeners<TCEvent extends TypedContractEvent>(event?: TCEvent): Promise<this>;
    getFunction<T extends ContractMethod = ContractMethod>(key: string | FunctionFragment): T;
    getEvent(key: 'EmergencyPause'): TypedContractEvent<EmergencyPauseEvent.InputTuple, EmergencyPauseEvent.OutputTuple, EmergencyPauseEvent.OutputObject>;
    getEvent(key: 'EmergencyUnpause'): TypedContractEvent<EmergencyUnpauseEvent.InputTuple, EmergencyUnpauseEvent.OutputTuple, EmergencyUnpauseEvent.OutputObject>;
    getEvent(key: 'EpochStarted'): TypedContractEvent<EpochStartedEvent.InputTuple, EpochStartedEvent.OutputTuple, EpochStartedEvent.OutputObject>;
    getEvent(key: 'EpochWithdrawalLimitReached'): TypedContractEvent<EpochWithdrawalLimitReachedEvent.InputTuple, EpochWithdrawalLimitReachedEvent.OutputTuple, EpochWithdrawalLimitReachedEvent.OutputObject>;
    getEvent(key: 'PoolOperatorGranted'): TypedContractEvent<PoolOperatorGrantedEvent.InputTuple, PoolOperatorGrantedEvent.OutputTuple, PoolOperatorGrantedEvent.OutputObject>;
    getEvent(key: 'PoolOperatorRevoked'): TypedContractEvent<PoolOperatorRevokedEvent.InputTuple, PoolOperatorRevokedEvent.OutputTuple, PoolOperatorRevokedEvent.OutputObject>;
    getEvent(key: 'ProtocolRoleGranted'): TypedContractEvent<ProtocolRoleGrantedEvent.InputTuple, ProtocolRoleGrantedEvent.OutputTuple, ProtocolRoleGrantedEvent.OutputObject>;
    getEvent(key: 'ProtocolRoleRevoked'): TypedContractEvent<ProtocolRoleRevokedEvent.InputTuple, ProtocolRoleRevokedEvent.OutputTuple, ProtocolRoleRevokedEvent.OutputObject>;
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
        'PoolOperatorGranted(address)': TypedContractEvent<PoolOperatorGrantedEvent.InputTuple, PoolOperatorGrantedEvent.OutputTuple, PoolOperatorGrantedEvent.OutputObject>;
        PoolOperatorGranted: TypedContractEvent<PoolOperatorGrantedEvent.InputTuple, PoolOperatorGrantedEvent.OutputTuple, PoolOperatorGrantedEvent.OutputObject>;
        'PoolOperatorRevoked(address)': TypedContractEvent<PoolOperatorRevokedEvent.InputTuple, PoolOperatorRevokedEvent.OutputTuple, PoolOperatorRevokedEvent.OutputObject>;
        PoolOperatorRevoked: TypedContractEvent<PoolOperatorRevokedEvent.InputTuple, PoolOperatorRevokedEvent.OutputTuple, PoolOperatorRevokedEvent.OutputObject>;
        'ProtocolRoleGranted(address)': TypedContractEvent<ProtocolRoleGrantedEvent.InputTuple, ProtocolRoleGrantedEvent.OutputTuple, ProtocolRoleGrantedEvent.OutputObject>;
        ProtocolRoleGranted: TypedContractEvent<ProtocolRoleGrantedEvent.InputTuple, ProtocolRoleGrantedEvent.OutputTuple, ProtocolRoleGrantedEvent.OutputObject>;
        'ProtocolRoleRevoked(address)': TypedContractEvent<ProtocolRoleRevokedEvent.InputTuple, ProtocolRoleRevokedEvent.OutputTuple, ProtocolRoleRevokedEvent.OutputObject>;
        ProtocolRoleRevoked: TypedContractEvent<ProtocolRoleRevokedEvent.InputTuple, ProtocolRoleRevokedEvent.OutputTuple, ProtocolRoleRevokedEvent.OutputObject>;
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
//# sourceMappingURL=ITreasuryVaultEvents.d.ts.map