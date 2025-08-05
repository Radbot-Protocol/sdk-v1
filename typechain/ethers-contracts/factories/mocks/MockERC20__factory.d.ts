import type { Addressable } from "ethers";
import { ContractFactory, ContractTransactionResponse } from "ethers";
import type { Signer, BigNumberish, ContractDeployTransaction, ContractRunner } from "ethers";
import type { NonPayableOverrides } from "../../common.js";
import type { MockERC20, MockERC20Interface } from "../../mocks/MockERC20.js";
type MockERC20ConstructorParams = [signer?: Signer] | ConstructorParameters<typeof ContractFactory>;
export declare class MockERC20__factory extends ContractFactory {
    constructor(...args: MockERC20ConstructorParams);
    getDeployTransaction(name: string, symbol: string, decimals_: BigNumberish, overrides?: NonPayableOverrides & {
        from?: string;
    }): Promise<ContractDeployTransaction>;
    deploy(name: string, symbol: string, decimals_: BigNumberish, overrides?: NonPayableOverrides & {
        from?: string;
    }): Promise<MockERC20 & {
        deploymentTransaction(): ContractTransactionResponse;
    }>;
    connect(runner: ContractRunner | null): MockERC20__factory;
    static readonly bytecode = "0x608060405234801561000f575f5ffd5b506040516119713803806119718339818101604052810190610031919061033f565b338383816003908161004391906105d7565b50806004908161005391906105d7565b5050505f73ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff16036100c6575f6040517f1e4fbdf70000000000000000000000000000000000000000000000000000000081526004016100bd91906106e5565b60405180910390fd5b6100d5816100f960201b60201c565b5080600560146101000a81548160ff021916908360ff1602179055505050506106fe565b5f60055f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1690508160055f6101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff1602179055508173ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff167f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e060405160405180910390a35050565b5f604051905090565b5f5ffd5b5f5ffd5b5f5ffd5b5f5ffd5b5f601f19601f8301169050919050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52604160045260245ffd5b61021b826101d5565b810181811067ffffffffffffffff8211171561023a576102396101e5565b5b80604052505050565b5f61024c6101bc565b90506102588282610212565b919050565b5f67ffffffffffffffff821115610277576102766101e5565b5b610280826101d5565b9050602081019050919050565b8281835e5f83830152505050565b5f6102ad6102a88461025d565b610243565b9050828152602081018484840111156102c9576102c86101d1565b5b6102d484828561028d565b509392505050565b5f82601f8301126102f0576102ef6101cd565b5b815161030084826020860161029b565b91505092915050565b5f60ff82169050919050565b61031e81610309565b8114610328575f5ffd5b50565b5f8151905061033981610315565b92915050565b5f5f5f60608486031215610356576103556101c5565b5b5f84015167ffffffffffffffff811115610373576103726101c9565b5b61037f868287016102dc565b935050602084015167ffffffffffffffff8111156103a05761039f6101c9565b5b6103ac868287016102dc565b92505060406103bd8682870161032b565b9150509250925092565b5f81519050919050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52602260045260245ffd5b5f600282049050600182168061041557607f821691505b602082108103610428576104276103d1565b5b50919050565b5f819050815f5260205f209050919050565b5f6020601f8301049050919050565b5f82821b905092915050565b5f6008830261048a7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff8261044f565b610494868361044f565b95508019841693508086168417925050509392505050565b5f819050919050565b5f819050919050565b5f6104d86104d36104ce846104ac565b6104b5565b6104ac565b9050919050565b5f819050919050565b6104f1836104be565b6105056104fd826104df565b84845461045b565b825550505050565b5f5f905090565b61051c61050d565b6105278184846104e8565b505050565b5b8181101561054a5761053f5f82610514565b60018101905061052d565b5050565b601f82111561058f576105608161042e565b61056984610440565b81016020851015610578578190505b61058c61058485610440565b83018261052c565b50505b505050565b5f82821c905092915050565b5f6105af5f1984600802610594565b1980831691505092915050565b5f6105c783836105a0565b9150826002028217905092915050565b6105e0826103c7565b67ffffffffffffffff8111156105f9576105f86101e5565b5b61060382546103fe565b61060e82828561054e565b5f60209050601f83116001811461063f575f841561062d578287015190505b61063785826105bc565b86555061069e565b601f19841661064d8661042e565b5f5b828110156106745784890151825560018201915060208501945060208101905061064f565b86831015610691578489015161068d601f8916826105a0565b8355505b6001600288020188555050505b505050505050565b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f6106cf826106a6565b9050919050565b6106df816106c5565b82525050565b5f6020820190506106f85f8301846106d6565b92915050565b6112668061070b5f395ff3fe608060405234801561000f575f5ffd5b50600436106100f3575f3560e01c806370a082311161009557806395d89b411161006457806395d89b411461025d578063a9059cbb1461027b578063dd62ed3e146102ab578063f2fde38b146102db576100f3565b806370a08231146101e9578063715018a61461021957806379cc6790146102235780638da5cb5b1461023f576100f3565b806323b872dd116100d157806323b872dd14610163578063313ce5671461019357806340c10f19146101b157806342966c68146101cd576100f3565b806306fdde03146100f7578063095ea7b31461011557806318160ddd14610145575b5f5ffd5b6100ff6102f7565b60405161010c9190610eb4565b60405180910390f35b61012f600480360381019061012a9190610f65565b610387565b60405161013c9190610fbd565b60405180910390f35b61014d6103a9565b60405161015a9190610fe5565b60405180910390f35b61017d60048036038101906101789190610ffe565b6103b2565b60405161018a9190610fbd565b60405180910390f35b61019b6103e0565b6040516101a89190611069565b60405180910390f35b6101cb60048036038101906101c69190610f65565b6103f6565b005b6101e760048036038101906101e29190611082565b61040c565b005b61020360048036038101906101fe91906110ad565b610420565b6040516102109190610fe5565b60405180910390f35b610221610465565b005b61023d60048036038101906102389190610f65565b610478565b005b610247610498565b60405161025491906110e7565b60405180910390f35b6102656104c0565b6040516102729190610eb4565b60405180910390f35b61029560048036038101906102909190610f65565b610550565b6040516102a29190610fbd565b60405180910390f35b6102c560048036038101906102c09190611100565b610572565b6040516102d29190610fe5565b60405180910390f35b6102f560048036038101906102f091906110ad565b6105f4565b005b6060600380546103069061116b565b80601f01602080910402602001604051908101604052809291908181526020018280546103329061116b565b801561037d5780601f106103545761010080835404028352916020019161037d565b820191905f5260205f20905b81548152906001019060200180831161036057829003601f168201915b5050505050905090565b5f5f610391610678565b905061039e81858561067f565b600191505092915050565b5f600254905090565b5f5f6103bc610678565b90506103c9858285610691565b6103d4858585610724565b60019150509392505050565b5f600560149054906101000a900460ff16905090565b6103fe610814565b610408828261089b565b5050565b61041d610417610678565b8261091a565b50565b5f5f5f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20549050919050565b61046d610814565b6104765f610999565b565b61048a82610484610678565b83610691565b610494828261091a565b5050565b5f60055f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff16905090565b6060600480546104cf9061116b565b80601f01602080910402602001604051908101604052809291908181526020018280546104fb9061116b565b80156105465780601f1061051d57610100808354040283529160200191610546565b820191905f5260205f20905b81548152906001019060200180831161052957829003601f168201915b5050505050905090565b5f5f61055a610678565b9050610567818585610724565b600191505092915050565b5f60015f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f2054905092915050565b6105fc610814565b5f73ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff160361066c575f6040517f1e4fbdf700000000000000000000000000000000000000000000000000000000815260040161066391906110e7565b60405180910390fd5b61067581610999565b50565b5f33905090565b61068c8383836001610a5c565b505050565b5f61069c8484610572565b90507fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff81101561071e578181101561070f578281836040517ffb8f41b20000000000000000000000000000000000000000000000000000000081526004016107069392919061119b565b60405180910390fd5b61071d84848484035f610a5c565b5b50505050565b5f73ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff1603610794575f6040517f96c6fd1e00000000000000000000000000000000000000000000000000000000815260040161078b91906110e7565b60405180910390fd5b5f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff1603610804575f6040517fec442f050000000000000000000000000000000000000000000000000000000081526004016107fb91906110e7565b60405180910390fd5b61080f838383610c2b565b505050565b61081c610678565b73ffffffffffffffffffffffffffffffffffffffff1661083a610498565b73ffffffffffffffffffffffffffffffffffffffff16146108995761085d610678565b6040517f118cdaa700000000000000000000000000000000000000000000000000000000815260040161089091906110e7565b60405180910390fd5b565b5f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff160361090b575f6040517fec442f0500000000000000000000000000000000000000000000000000000000815260040161090291906110e7565b60405180910390fd5b6109165f8383610c2b565b5050565b5f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff160361098a575f6040517f96c6fd1e00000000000000000000000000000000000000000000000000000000815260040161098191906110e7565b60405180910390fd5b610995825f83610c2b565b5050565b5f60055f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1690508160055f6101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff1602179055508173ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff167f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e060405160405180910390a35050565b5f73ffffffffffffffffffffffffffffffffffffffff168473ffffffffffffffffffffffffffffffffffffffff1603610acc575f6040517fe602df05000000000000000000000000000000000000000000000000000000008152600401610ac391906110e7565b60405180910390fd5b5f73ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff1603610b3c575f6040517f94280d62000000000000000000000000000000000000000000000000000000008152600401610b3391906110e7565b60405180910390fd5b8160015f8673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8573ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20819055508015610c25578273ffffffffffffffffffffffffffffffffffffffff168473ffffffffffffffffffffffffffffffffffffffff167f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b92584604051610c1c9190610fe5565b60405180910390a35b50505050565b5f73ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff1603610c7b578060025f828254610c6f91906111fd565b92505081905550610d49565b5f5f5f8573ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f2054905081811015610d04578381836040517fe450d38c000000000000000000000000000000000000000000000000000000008152600401610cfb9392919061119b565b60405180910390fd5b8181035f5f8673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f2081905550505b5f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff1603610d90578060025f8282540392505081905550610dda565b805f5f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f82825401925050819055505b8173ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff167fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef83604051610e379190610fe5565b60405180910390a3505050565b5f81519050919050565b5f82825260208201905092915050565b8281835e5f83830152505050565b5f601f19601f8301169050919050565b5f610e8682610e44565b610e908185610e4e565b9350610ea0818560208601610e5e565b610ea981610e6c565b840191505092915050565b5f6020820190508181035f830152610ecc8184610e7c565b905092915050565b5f5ffd5b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f610f0182610ed8565b9050919050565b610f1181610ef7565b8114610f1b575f5ffd5b50565b5f81359050610f2c81610f08565b92915050565b5f819050919050565b610f4481610f32565b8114610f4e575f5ffd5b50565b5f81359050610f5f81610f3b565b92915050565b5f5f60408385031215610f7b57610f7a610ed4565b5b5f610f8885828601610f1e565b9250506020610f9985828601610f51565b9150509250929050565b5f8115159050919050565b610fb781610fa3565b82525050565b5f602082019050610fd05f830184610fae565b92915050565b610fdf81610f32565b82525050565b5f602082019050610ff85f830184610fd6565b92915050565b5f5f5f6060848603121561101557611014610ed4565b5b5f61102286828701610f1e565b935050602061103386828701610f1e565b925050604061104486828701610f51565b9150509250925092565b5f60ff82169050919050565b6110638161104e565b82525050565b5f60208201905061107c5f83018461105a565b92915050565b5f6020828403121561109757611096610ed4565b5b5f6110a484828501610f51565b91505092915050565b5f602082840312156110c2576110c1610ed4565b5b5f6110cf84828501610f1e565b91505092915050565b6110e181610ef7565b82525050565b5f6020820190506110fa5f8301846110d8565b92915050565b5f5f6040838503121561111657611115610ed4565b5b5f61112385828601610f1e565b925050602061113485828601610f1e565b9150509250929050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52602260045260245ffd5b5f600282049050600182168061118257607f821691505b6020821081036111955761119461113e565b5b50919050565b5f6060820190506111ae5f8301866110d8565b6111bb6020830185610fd6565b6111c86040830184610fd6565b949350505050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52601160045260245ffd5b5f61120782610f32565b915061121283610f32565b925082820190508082111561122a576112296111d0565b5b9291505056fea2646970667358221220a16fad28f0729321e41e1f9c280b89f4b0f3565a6497bdbfb7016dabc4ca5b2c64736f6c634300081c0033";
    static readonly abi: readonly [{
        readonly inputs: readonly [{
            readonly internalType: "string";
            readonly name: "name";
            readonly type: "string";
        }, {
            readonly internalType: "string";
            readonly name: "symbol";
            readonly type: "string";
        }, {
            readonly internalType: "uint8";
            readonly name: "decimals_";
            readonly type: "uint8";
        }];
        readonly stateMutability: "nonpayable";
        readonly type: "constructor";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "spender";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "allowance";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "needed";
            readonly type: "uint256";
        }];
        readonly name: "ERC20InsufficientAllowance";
        readonly type: "error";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "sender";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "balance";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "needed";
            readonly type: "uint256";
        }];
        readonly name: "ERC20InsufficientBalance";
        readonly type: "error";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "approver";
            readonly type: "address";
        }];
        readonly name: "ERC20InvalidApprover";
        readonly type: "error";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "receiver";
            readonly type: "address";
        }];
        readonly name: "ERC20InvalidReceiver";
        readonly type: "error";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "sender";
            readonly type: "address";
        }];
        readonly name: "ERC20InvalidSender";
        readonly type: "error";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "spender";
            readonly type: "address";
        }];
        readonly name: "ERC20InvalidSpender";
        readonly type: "error";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "owner";
            readonly type: "address";
        }];
        readonly name: "OwnableInvalidOwner";
        readonly type: "error";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "account";
            readonly type: "address";
        }];
        readonly name: "OwnableUnauthorizedAccount";
        readonly type: "error";
    }, {
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "owner";
            readonly type: "address";
        }, {
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "spender";
            readonly type: "address";
        }, {
            readonly indexed: false;
            readonly internalType: "uint256";
            readonly name: "value";
            readonly type: "uint256";
        }];
        readonly name: "Approval";
        readonly type: "event";
    }, {
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "previousOwner";
            readonly type: "address";
        }, {
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "newOwner";
            readonly type: "address";
        }];
        readonly name: "OwnershipTransferred";
        readonly type: "event";
    }, {
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "from";
            readonly type: "address";
        }, {
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "to";
            readonly type: "address";
        }, {
            readonly indexed: false;
            readonly internalType: "uint256";
            readonly name: "value";
            readonly type: "uint256";
        }];
        readonly name: "Transfer";
        readonly type: "event";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "owner";
            readonly type: "address";
        }, {
            readonly internalType: "address";
            readonly name: "spender";
            readonly type: "address";
        }];
        readonly name: "allowance";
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
            readonly name: "spender";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "value";
            readonly type: "uint256";
        }];
        readonly name: "approve";
        readonly outputs: readonly [{
            readonly internalType: "bool";
            readonly name: "";
            readonly type: "bool";
        }];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "account";
            readonly type: "address";
        }];
        readonly name: "balanceOf";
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
        readonly name: "burn";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "account";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "amount";
            readonly type: "uint256";
        }];
        readonly name: "burnFrom";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [];
        readonly name: "decimals";
        readonly outputs: readonly [{
            readonly internalType: "uint8";
            readonly name: "";
            readonly type: "uint8";
        }];
        readonly stateMutability: "view";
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
        readonly name: "mint";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [];
        readonly name: "name";
        readonly outputs: readonly [{
            readonly internalType: "string";
            readonly name: "";
            readonly type: "string";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [];
        readonly name: "owner";
        readonly outputs: readonly [{
            readonly internalType: "address";
            readonly name: "";
            readonly type: "address";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [];
        readonly name: "renounceOwnership";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [];
        readonly name: "symbol";
        readonly outputs: readonly [{
            readonly internalType: "string";
            readonly name: "";
            readonly type: "string";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [];
        readonly name: "totalSupply";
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
            readonly name: "to";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "value";
            readonly type: "uint256";
        }];
        readonly name: "transfer";
        readonly outputs: readonly [{
            readonly internalType: "bool";
            readonly name: "";
            readonly type: "bool";
        }];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "from";
            readonly type: "address";
        }, {
            readonly internalType: "address";
            readonly name: "to";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "value";
            readonly type: "uint256";
        }];
        readonly name: "transferFrom";
        readonly outputs: readonly [{
            readonly internalType: "bool";
            readonly name: "";
            readonly type: "bool";
        }];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "newOwner";
            readonly type: "address";
        }];
        readonly name: "transferOwnership";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }];
    static createInterface(): MockERC20Interface;
    attach(address: string | Addressable): MockERC20;
    static connect(address: string, runner?: ContractRunner | null): MockERC20;
}
export {};
//# sourceMappingURL=MockERC20__factory.d.ts.map