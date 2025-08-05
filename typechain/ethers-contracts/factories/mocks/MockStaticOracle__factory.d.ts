import type { Addressable } from "ethers";
import { ContractFactory, ContractTransactionResponse } from "ethers";
import type { Signer, ContractDeployTransaction, ContractRunner } from "ethers";
import type { NonPayableOverrides } from "../../common.js";
import type { MockStaticOracle, MockStaticOracleInterface } from "../../mocks/MockStaticOracle.js";
type MockStaticOracleConstructorParams = [signer?: Signer] | ConstructorParameters<typeof ContractFactory>;
export declare class MockStaticOracle__factory extends ContractFactory {
    constructor(...args: MockStaticOracleConstructorParams);
    getDeployTransaction(overrides?: NonPayableOverrides & {
        from?: string;
    }): Promise<ContractDeployTransaction>;
    deploy(overrides?: NonPayableOverrides & {
        from?: string;
    }): Promise<MockStaticOracle & {
        deploymentTransaction(): ContractTransactionResponse;
    }>;
    connect(runner: ContractRunner | null): MockStaticOracle__factory;
    static readonly bytecode = "0x6080604052348015600e575f5ffd5b50620f42405f819055506105a1806100255f395ff3fe608060405234801561000f575f5ffd5b506004361061003f575f3560e01c80630757bc811461004357806391b7f5ed1461007457806398d5fdca14610090575b5f5ffd5b61005d60048036038101906100589190610277565b6100ae565b60405161006b9291906103aa565b60405180910390f35b61008e60048036038101906100899190610402565b61018a565b005b610098610193565b6040516100a5919061042d565b60405180910390f35b5f6060670de0b6b3a76400005f54876fffffffffffffffffffffffffffffffff166100d99190610473565b6100e391906104e1565b9150600167ffffffffffffffff811115610100576100ff610511565b5b60405190808252806020026020018201604052801561012e5781602001602082028036833780820191505090505b509050610123815f815181106101475761014661053e565b5b602002602001019073ffffffffffffffffffffffffffffffffffffffff16908173ffffffffffffffffffffffffffffffffffffffff168152505094509492505050565b805f8190555050565b5f5f54905090565b5f5ffd5b5f6fffffffffffffffffffffffffffffffff82169050919050565b6101c38161019f565b81146101cd575f5ffd5b50565b5f813590506101de816101ba565b92915050565b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f61020d826101e4565b9050919050565b61021d81610203565b8114610227575f5ffd5b50565b5f8135905061023881610214565b92915050565b5f63ffffffff82169050919050565b6102568161023e565b8114610260575f5ffd5b50565b5f813590506102718161024d565b92915050565b5f5f5f5f6080858703121561028f5761028e61019b565b5b5f61029c878288016101d0565b94505060206102ad8782880161022a565b93505060406102be8782880161022a565b92505060606102cf87828801610263565b91505092959194509250565b5f819050919050565b6102ed816102db565b82525050565b5f81519050919050565b5f82825260208201905092915050565b5f819050602082019050919050565b61032581610203565b82525050565b5f610336838361031c565b60208301905092915050565b5f602082019050919050565b5f610358826102f3565b61036281856102fd565b935061036d8361030d565b805f5b8381101561039d578151610384888261032b565b975061038f83610342565b925050600181019050610370565b5085935050505092915050565b5f6040820190506103bd5f8301856102e4565b81810360208301526103cf818461034e565b90509392505050565b6103e1816102db565b81146103eb575f5ffd5b50565b5f813590506103fc816103d8565b92915050565b5f602082840312156104175761041661019b565b5b5f610424848285016103ee565b91505092915050565b5f6020820190506104405f8301846102e4565b92915050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52601160045260245ffd5b5f61047d826102db565b9150610488836102db565b9250828202610496816102db565b915082820484148315176104ad576104ac610446565b5b5092915050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52601260045260245ffd5b5f6104eb826102db565b91506104f6836102db565b925082610506576105056104b4565b5b828204905092915050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52604160045260245ffd5b7f4e487b71000000000000000000000000000000000000000000000000000000005f52603260045260245ffdfea2646970667358221220781fbd84950790c70691030f611c7f9c688e03f4f372cfc2cf44cbe5388a5f1264736f6c634300081c0033";
    static readonly abi: readonly [{
        readonly inputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "constructor";
    }, {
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
            readonly internalType: "uint128";
            readonly name: "baseAmount";
            readonly type: "uint128";
        }, {
            readonly internalType: "address";
            readonly name: "baseToken";
            readonly type: "address";
        }, {
            readonly internalType: "address";
            readonly name: "quoteToken";
            readonly type: "address";
        }, {
            readonly internalType: "uint32";
            readonly name: "period";
            readonly type: "uint32";
        }];
        readonly name: "quoteAllAvailablePoolsWithTimePeriod";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "quoteAmount";
            readonly type: "uint256";
        }, {
            readonly internalType: "address[]";
            readonly name: "queriedPools";
            readonly type: "address[]";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "price";
            readonly type: "uint256";
        }];
        readonly name: "setPrice";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }];
    static createInterface(): MockStaticOracleInterface;
    attach(address: string | Addressable): MockStaticOracle;
    static connect(address: string, runner?: ContractRunner | null): MockStaticOracle;
}
export {};
//# sourceMappingURL=MockStaticOracle__factory.d.ts.map