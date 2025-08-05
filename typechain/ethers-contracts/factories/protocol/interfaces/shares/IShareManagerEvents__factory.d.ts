import { type ContractRunner } from "ethers";
import type { IShareManagerEvents, IShareManagerEventsInterface } from "../../../../protocol/interfaces/shares/IShareManagerEvents.js";
export declare class IShareManagerEvents__factory {
    static readonly abi: readonly [{
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "user";
            readonly type: "address";
        }, {
            readonly indexed: true;
            readonly internalType: "uint256";
            readonly name: "shareId";
            readonly type: "uint256";
        }, {
            readonly indexed: false;
            readonly internalType: "uint256";
            readonly name: "shareAmount";
            readonly type: "uint256";
        }, {
            readonly indexed: false;
            readonly internalType: "uint256";
            readonly name: "sharePrice";
            readonly type: "uint256";
        }];
        readonly name: "ShareCreated";
        readonly type: "event";
    }, {
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "user";
            readonly type: "address";
        }, {
            readonly indexed: true;
            readonly internalType: "uint256";
            readonly name: "shareId";
            readonly type: "uint256";
        }, {
            readonly indexed: false;
            readonly internalType: "uint256";
            readonly name: "shareAmount";
            readonly type: "uint256";
        }, {
            readonly indexed: false;
            readonly internalType: "uint256";
            readonly name: "sharePrice";
            readonly type: "uint256";
        }];
        readonly name: "ShareRedeemed";
        readonly type: "event";
    }];
    static createInterface(): IShareManagerEventsInterface;
    static connect(address: string, runner?: ContractRunner | null): IShareManagerEvents;
}
//# sourceMappingURL=IShareManagerEvents__factory.d.ts.map