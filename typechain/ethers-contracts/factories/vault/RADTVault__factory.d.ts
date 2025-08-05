import type { Addressable } from "ethers";
import { ContractFactory, ContractTransactionResponse } from "ethers";
import type { Signer, AddressLike, ContractDeployTransaction, ContractRunner } from "ethers";
import type { NonPayableOverrides } from "../../common.js";
import type { RADTVault, RADTVaultInterface } from "../../vault/RADTVault.js";
type RADTVaultConstructorParams = [signer?: Signer] | ConstructorParameters<typeof ContractFactory>;
export declare class RADTVault__factory extends ContractFactory {
    constructor(...args: RADTVaultConstructorParams);
    getDeployTransaction(_token: AddressLike, overrides?: NonPayableOverrides & {
        from?: string;
    }): Promise<ContractDeployTransaction>;
    deploy(_token: AddressLike, overrides?: NonPayableOverrides & {
        from?: string;
    }): Promise<RADTVault & {
        deploymentTransaction(): ContractTransactionResponse;
    }>;
    connect(runner: ContractRunner | null): RADTVault__factory;
    static readonly bytecode = "0x60a060405234801561000f575f5ffd5b50604051610ab2380380610ab283398181016040528101906100319190610137565b5f73ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff160361009f576040517f08c379a0000000000000000000000000000000000000000000000000000000008152600401610096906101bc565b60405180910390fd5b8073ffffffffffffffffffffffffffffffffffffffff1660808173ffffffffffffffffffffffffffffffffffffffff1681525050506101da565b5f5ffd5b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f610106826100dd565b9050919050565b610116816100fc565b8114610120575f5ffd5b50565b5f815190506101318161010d565b92915050565b5f6020828403121561014c5761014b6100d9565b5b5f61015984828501610123565b91505092915050565b5f82825260208201905092915050565b7f496e76616c696420746f6b656e206164647265737300000000000000000000005f82015250565b5f6101a6601583610162565b91506101b182610172565b602082019050919050565b5f6020820190508181035f8301526101d38161019a565b9050919050565b6080516108a461020e5f395f81816101ac015281816102db01528181610385015281816103cd015261051101526108a45ff3fe608060405260043610610058575f3560e01c806312065fe0146100c1578063181597dc146100eb57806335d866011461011557806376d8b2461461013f578063d0e30db014610169578063fc0c546a1461017f5761008f565b3661008f576040517fab064ad300000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b6040517fab064ad300000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b3480156100cc575f5ffd5b506100d56101a9565b6040516100e29190610668565b60405180910390f35b3480156100f6575f5ffd5b506100ff610247565b60405161010c9190610668565b60405180910390f35b348015610120575f5ffd5b50610129610258565b604051610136919061069b565b60405180910390f35b34801561014a575f5ffd5b5061015361026c565b6040516101609190610668565b60405180910390f35b348015610174575f5ffd5b5061017d61027a565b005b34801561018a575f5ffd5b5061019361050f565b6040516101a0919061072e565b60405180910390f35b5f7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166370a08231306040518263ffffffff1660e01b81526004016102039190610767565b602060405180830381865afa15801561021e573d5f5f3e3d5ffd5b505050506040513d601f19601f8201168201806040525081019061024291906107ae565b905090565b5f6901e7e4171bf4d3a00000905090565b5f5f5f9054906101000a900460ff16905090565b6901e7e4171bf4d3a0000081565b5f5f9054906101000a900460ff16156102bf576040517f1802c1c800000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b60015f5f6101000a81548160ff0219169083151502179055505f7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166370a08231306040518263ffffffff1660e01b81526004016103329190610767565b602060405180830381865afa15801561034d573d5f5f3e3d5ffd5b505050506040513d601f19601f8201168201806040525081019061037191906107ae565b90506103ca33306901e7e4171bf4d3a000007f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff16610533909392919063ffffffff16565b5f7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166370a08231306040518263ffffffff1660e01b81526004016104249190610767565b602060405180830381865afa15801561043f573d5f5f3e3d5ffd5b505050506040513d601f19601f8201168201806040525081019061046391906107ae565b90506901e7e4171bf4d3a00000828261047c9190610806565b146104b3576040517f3c5a808400000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b3373ffffffffffffffffffffffffffffffffffffffff167f2da466a7b24304f47e87fa2e1e5a81b9831ce54fec19055ce277ca2f39ba42c46901e7e4171bf4d3a000006040516105039190610668565b60405180910390a25050565b7f000000000000000000000000000000000000000000000000000000000000000081565b6105af848573ffffffffffffffffffffffffffffffffffffffff166323b872dd86868660405160240161056893929190610839565b604051602081830303815290604052915060e01b6020820180517bffffffffffffffffffffffffffffffffffffffffffffffffffffffff83818316178352505050506105b5565b50505050565b5f5f60205f8451602086015f885af1806105d4576040513d5f823e3d81fd5b3d92505f519150505f82146105ed576001811415610608565b5f8473ffffffffffffffffffffffffffffffffffffffff163b145b1561064a57836040517f5274afe70000000000000000000000000000000000000000000000000000000081526004016106419190610767565b60405180910390fd5b50505050565b5f819050919050565b61066281610650565b82525050565b5f60208201905061067b5f830184610659565b92915050565b5f8115159050919050565b61069581610681565b82525050565b5f6020820190506106ae5f83018461068c565b92915050565b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f819050919050565b5f6106f66106f16106ec846106b4565b6106d3565b6106b4565b9050919050565b5f610707826106dc565b9050919050565b5f610718826106fd565b9050919050565b6107288161070e565b82525050565b5f6020820190506107415f83018461071f565b92915050565b5f610751826106b4565b9050919050565b61076181610747565b82525050565b5f60208201905061077a5f830184610758565b92915050565b5f5ffd5b61078d81610650565b8114610797575f5ffd5b50565b5f815190506107a881610784565b92915050565b5f602082840312156107c3576107c2610780565b5b5f6107d08482850161079a565b91505092915050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52601160045260245ffd5b5f61081082610650565b915061081b83610650565b9250828203905081811115610833576108326107d9565b5b92915050565b5f60608201905061084c5f830186610758565b6108596020830185610758565b6108666040830184610659565b94935050505056fea2646970667358221220a729179e88ac6c3e41cd439d2cb4682c8364677e15d9b91016586bf40d3c5e7064736f6c634300081c0033";
    static readonly abi: readonly [{
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "_token";
            readonly type: "address";
        }];
        readonly stateMutability: "nonpayable";
        readonly type: "constructor";
    }, {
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
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "token";
            readonly type: "address";
        }];
        readonly name: "SafeERC20FailedOperation";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "TransfersNotAllowed";
        readonly type: "error";
    }, {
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
    }, {
        readonly stateMutability: "payable";
        readonly type: "fallback";
    }, {
        readonly inputs: readonly [];
        readonly name: "VAULT_CAP";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "";
            readonly type: "uint256";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [];
        readonly name: "deposit";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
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
        readonly inputs: readonly [];
        readonly name: "getVaultCapacity";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "";
            readonly type: "uint256";
        }];
        readonly stateMutability: "pure";
        readonly type: "function";
    }, {
        readonly inputs: readonly [];
        readonly name: "hasDeposited";
        readonly outputs: readonly [{
            readonly internalType: "bool";
            readonly name: "";
            readonly type: "bool";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [];
        readonly name: "token";
        readonly outputs: readonly [{
            readonly internalType: "contract IERC20";
            readonly name: "";
            readonly type: "address";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly stateMutability: "payable";
        readonly type: "receive";
    }];
    static createInterface(): RADTVaultInterface;
    attach(address: string | Addressable): RADTVault;
    static connect(address: string, runner?: ContractRunner | null): RADTVault;
}
export {};
//# sourceMappingURL=RADTVault__factory.d.ts.map