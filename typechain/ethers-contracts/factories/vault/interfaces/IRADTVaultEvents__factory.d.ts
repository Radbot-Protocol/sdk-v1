import { type ContractRunner } from "ethers";
import type { IRADTVaultEvents, IRADTVaultEventsInterface } from "../../../vault/interfaces/IRADTVaultEvents.js";
export declare class IRADTVaultEvents__factory {
    static readonly abi: readonly [{
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "depositor";
            readonly type: "address";
        }, {
            readonly indexed: false;
            readonly internalType: "uint256";
            readonly name: "amount";
            readonly type: "uint256";
        }];
        readonly name: "Deposited";
        readonly type: "event";
    }];
    static createInterface(): IRADTVaultEventsInterface;
    static connect(address: string, runner?: ContractRunner | null): IRADTVaultEvents;
}
//# sourceMappingURL=IRADTVaultEvents__factory.d.ts.map