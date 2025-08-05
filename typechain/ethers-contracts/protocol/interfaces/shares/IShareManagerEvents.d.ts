import type { BaseContract, BigNumberish, FunctionFragment, Interface, EventFragment, AddressLike, ContractRunner, ContractMethod, Listener } from "ethers";
import type { TypedContractEvent, TypedDeferredTopicFilter, TypedEventLog, TypedLogDescription, TypedListener } from "../../../common.js";
export interface IShareManagerEventsInterface extends Interface {
    getEvent(nameOrSignatureOrTopic: "ShareCreated" | "ShareRedeemed"): EventFragment;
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
export interface IShareManagerEvents extends BaseContract {
    connect(runner?: ContractRunner | null): IShareManagerEvents;
    waitForDeployment(): Promise<this>;
    interface: IShareManagerEventsInterface;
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
    getEvent(key: 'ShareCreated'): TypedContractEvent<ShareCreatedEvent.InputTuple, ShareCreatedEvent.OutputTuple, ShareCreatedEvent.OutputObject>;
    getEvent(key: 'ShareRedeemed'): TypedContractEvent<ShareRedeemedEvent.InputTuple, ShareRedeemedEvent.OutputTuple, ShareRedeemedEvent.OutputObject>;
    filters: {
        'ShareCreated(address,uint256,uint256,uint256)': TypedContractEvent<ShareCreatedEvent.InputTuple, ShareCreatedEvent.OutputTuple, ShareCreatedEvent.OutputObject>;
        ShareCreated: TypedContractEvent<ShareCreatedEvent.InputTuple, ShareCreatedEvent.OutputTuple, ShareCreatedEvent.OutputObject>;
        'ShareRedeemed(address,uint256,uint256,uint256)': TypedContractEvent<ShareRedeemedEvent.InputTuple, ShareRedeemedEvent.OutputTuple, ShareRedeemedEvent.OutputObject>;
        ShareRedeemed: TypedContractEvent<ShareRedeemedEvent.InputTuple, ShareRedeemedEvent.OutputTuple, ShareRedeemedEvent.OutputObject>;
    };
}
//# sourceMappingURL=IShareManagerEvents.d.ts.map