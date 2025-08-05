import { type ContractRunner } from "ethers";
import type { ITreasuryVault, ITreasuryVaultInterface } from "../../../../protocol/interfaces/treasury/ITreasuryVault.js";
export declare class ITreasuryVault__factory {
    static readonly abi: readonly [{
        readonly inputs: readonly [];
        readonly name: "getBalance";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "";
            readonly type: "uint256";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "from";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "amount";
            readonly type: "uint256";
        }];
        readonly name: "receiveFrom";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "to";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "amount";
            readonly type: "uint256";
        }];
        readonly name: "sendTo";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }];
    static createInterface(): ITreasuryVaultInterface;
    static connect(address: string, runner?: ContractRunner | null): ITreasuryVault;
}
//# sourceMappingURL=ITreasuryVault__factory.d.ts.map