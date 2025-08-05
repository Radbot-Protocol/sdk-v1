import { type ContractRunner } from "ethers";
import type { IRADTVaultErrors, IRADTVaultErrorsInterface } from "../../../vault/interfaces/IRADTVaultErrors.js";
export declare class IRADTVaultErrors__factory {
    static readonly abi: readonly [{
        readonly inputs: readonly [];
        readonly name: "DepositAlreadyMade";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "InvalidDepositAmount";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "InvalidTransferAmount";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "TransfersNotAllowed";
        readonly type: "error";
    }];
    static createInterface(): IRADTVaultErrorsInterface;
    static connect(address: string, runner?: ContractRunner | null): IRADTVaultErrors;
}
//# sourceMappingURL=IRADTVaultErrors__factory.d.ts.map