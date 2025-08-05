import { type ContractRunner } from "ethers";
import type { IRadbotProtocol, IRadbotProtocolInterface } from "../../../../protocol/interfaces/protocol/IRadbotProtocol.js";
export declare class IRadbotProtocol__factory {
    static readonly abi: readonly [{
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "_priceOracle";
            readonly type: "address";
        }];
        readonly name: "setPriceOracle";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }];
    static createInterface(): IRadbotProtocolInterface;
    static connect(address: string, runner?: ContractRunner | null): IRadbotProtocol;
}
//# sourceMappingURL=IRadbotProtocol__factory.d.ts.map