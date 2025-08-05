import { type ContractRunner } from "ethers";
import type { IUniswapOracleConsumer, IUniswapOracleConsumerInterface } from "../../../../protocol/interfaces/protocol/IUniswapOracleConsumer.js";
export declare class IUniswapOracleConsumer__factory {
    static readonly abi: readonly [{
        readonly inputs: readonly [];
        readonly name: "getPrice";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "";
            readonly type: "uint256";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "amount";
            readonly type: "uint256";
        }];
        readonly name: "getRADT_USDC_Quote";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "";
            readonly type: "uint256";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "amount";
            readonly type: "uint256";
        }];
        readonly name: "getUSDC_RADT_Quote";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "";
            readonly type: "uint256";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }];
    static createInterface(): IUniswapOracleConsumerInterface;
    static connect(address: string, runner?: ContractRunner | null): IUniswapOracleConsumer;
}
//# sourceMappingURL=IUniswapOracleConsumer__factory.d.ts.map