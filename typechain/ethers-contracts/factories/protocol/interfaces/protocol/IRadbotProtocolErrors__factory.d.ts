import { type ContractRunner } from "ethers";
import type { IRadbotProtocolErrors, IRadbotProtocolErrorsInterface } from "../../../../protocol/interfaces/protocol/IRadbotProtocolErrors.js";
export declare class IRadbotProtocolErrors__factory {
    static readonly abi: readonly [{
        readonly inputs: readonly [];
        readonly name: "AccountAlreadyExists";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "AccountDoesNotExist";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "ArrayLengthMismatch";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "InsufficientPayment";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "InsufficientShares";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "InsufficientYieldBuffer";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "InvalidAmount";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "InvalidReferrer";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "InvalidShareId";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "InvalidSlippage";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "InvalidUsername";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "InvalidYieldPercentage";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "NoActiveShares";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "NoYieldToClaim";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "NotAuthorized";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "OracleNotSet";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "SelfReferralNotAllowed";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "ShareAlreadyRedeemed";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "ShareCapExceeded";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "ShareRedemptionTooEarly";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "SlippageExceeded";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "UserNotRegistered";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "UsernameAlreadyTaken";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "YieldClaimTooEarly";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "ZeroAddress";
        readonly type: "error";
    }];
    static createInterface(): IRadbotProtocolErrorsInterface;
    static connect(address: string, runner?: ContractRunner | null): IRadbotProtocolErrors;
}
//# sourceMappingURL=IRadbotProtocolErrors__factory.d.ts.map