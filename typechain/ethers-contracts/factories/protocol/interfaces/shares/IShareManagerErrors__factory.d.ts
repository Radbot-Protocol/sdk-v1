import { type ContractRunner } from "ethers";
import type { IShareManagerErrors, IShareManagerErrorsInterface } from "../../../../protocol/interfaces/shares/IShareManagerErrors.js";
export declare class IShareManagerErrors__factory {
    static readonly abi: readonly [{
        readonly inputs: readonly [];
        readonly name: "InvalidAmount";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "InvalidLimit";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "InvalidOffset";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "InvalidPrice";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "InvalidShareId";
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
        readonly name: "ShareAlreadyRedeemed";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "ShareRedemptionDelayNotSet";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "ShareRedemptionTooEarly";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "ZeroAddress";
        readonly type: "error";
    }];
    static createInterface(): IShareManagerErrorsInterface;
    static connect(address: string, runner?: ContractRunner | null): IShareManagerErrors;
}
//# sourceMappingURL=IShareManagerErrors__factory.d.ts.map