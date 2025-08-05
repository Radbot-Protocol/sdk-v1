import { type ContractRunner } from "ethers";
import type { IRadbotPoolErrors, IRadbotPoolErrorsInterface } from "../../../pool/interfaces/IRadbotPoolErrors.js";
export declare class IRadbotPoolErrors__factory {
    static readonly abi: readonly [{
        readonly inputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "_amount";
            readonly type: "uint256";
        }];
        readonly name: "AmountMustBeGreaterThanZero";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "EpochNotStarted";
        readonly type: "error";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "_allowance";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "_amount";
            readonly type: "uint256";
        }];
        readonly name: "InsufficientAllowance";
        readonly type: "error";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "_balance";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "_amount";
            readonly type: "uint256";
        }];
        readonly name: "InsufficientBalance";
        readonly type: "error";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "_operator";
            readonly type: "address";
        }];
        readonly name: "OperatorMustBeContract";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "ThirtyPercentLimitReached";
        readonly type: "error";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "_requested";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "_allowed";
            readonly type: "uint256";
        }];
        readonly name: "WithdrawalLimitExceeded";
        readonly type: "error";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "_address";
            readonly type: "address";
        }];
        readonly name: "ZeroAddress";
        readonly type: "error";
    }];
    static createInterface(): IRadbotPoolErrorsInterface;
    static connect(address: string, runner?: ContractRunner | null): IRadbotPoolErrors;
}
//# sourceMappingURL=IRadbotPoolErrors__factory.d.ts.map