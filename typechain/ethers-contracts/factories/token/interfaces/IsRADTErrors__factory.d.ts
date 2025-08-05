import { type ContractRunner } from "ethers";
import type { IsRADTErrors, IsRADTErrorsInterface } from "../../../token/interfaces/IsRADTErrors.js";
export declare class IsRADTErrors__factory {
    static readonly abi: readonly [{
        readonly inputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "_amount";
            readonly type: "uint256";
        }];
        readonly name: "MaxSupplyExceeded";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "TokenIsSoulBound";
        readonly type: "error";
    }];
    static createInterface(): IsRADTErrorsInterface;
    static connect(address: string, runner?: ContractRunner | null): IsRADTErrors;
}
//# sourceMappingURL=IsRADTErrors__factory.d.ts.map