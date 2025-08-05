import type { Addressable } from "ethers";
import { ContractFactory, ContractTransactionResponse } from "ethers";
import type { Signer, AddressLike, ContractDeployTransaction, ContractRunner } from "ethers";
import type { NonPayableOverrides } from "../../common.js";
import type { MockRadbotPool, MockRadbotPoolInterface } from "../../mocks/MockRadbotPool.js";
type MockRadbotPoolConstructorParams = [signer?: Signer] | ConstructorParameters<typeof ContractFactory>;
export declare class MockRadbotPool__factory extends ContractFactory {
    constructor(...args: MockRadbotPoolConstructorParams);
    getDeployTransaction(_token: AddressLike, overrides?: NonPayableOverrides & {
        from?: string;
    }): Promise<ContractDeployTransaction>;
    deploy(_token: AddressLike, overrides?: NonPayableOverrides & {
        from?: string;
    }): Promise<MockRadbotPool & {
        deploymentTransaction(): ContractTransactionResponse;
    }>;
    connect(runner: ContractRunner | null): MockRadbotPool__factory;
    static readonly bytecode = "0x60a060405234801561000f575f5ffd5b5060405161079d38038061079d833981810160405281019061003191906100c9565b8073ffffffffffffffffffffffffffffffffffffffff1660808173ffffffffffffffffffffffffffffffffffffffff1681525050506100f4565b5f5ffd5b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f6100988261006f565b9050919050565b6100a88161008e565b81146100b2575f5ffd5b50565b5f815190506100c38161009f565b92915050565b5f602082840312156100de576100dd61006b565b5b5f6100eb848285016100b5565b91505092915050565b60805161067d6101205f395f818160f401528181610197015281816101e60152610230015261067d5ff3fe608060405260043610610042575f3560e01c806312065fe01461004d578063b6b55f2514610077578063f3fef3a31461009f578063fc0c546a146100c757610049565b3661004957005b5f5ffd5b348015610058575f5ffd5b506100616100f1565b60405161006e9190610406565b60405180910390f35b348015610082575f5ffd5b5061009d6004803603810190610098919061044d565b61018f565b005b3480156100aa575f5ffd5b506100c560048036038101906100c091906104d2565b6101df565b005b3480156100d2575f5ffd5b506100db61022e565b6040516100e8919061056b565b60405180910390f35b5f7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166370a08231306040518263ffffffff1660e01b815260040161014b9190610593565b602060405180830381865afa158015610166573d5f5f3e3d5ffd5b505050506040513d601f19601f8201168201806040525081019061018a91906105c0565b905090565b6101dc3330837f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff16610252909392919063ffffffff16565b50565b61022a82827f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166102d49092919063ffffffff16565b5050565b7f000000000000000000000000000000000000000000000000000000000000000081565b6102ce848573ffffffffffffffffffffffffffffffffffffffff166323b872dd868686604051602401610287939291906105eb565b604051602081830303815290604052915060e01b6020820180517bffffffffffffffffffffffffffffffffffffffffffffffffffffffff8381831617835250505050610353565b50505050565b61034e838473ffffffffffffffffffffffffffffffffffffffff1663a9059cbb8585604051602401610307929190610620565b604051602081830303815290604052915060e01b6020820180517bffffffffffffffffffffffffffffffffffffffffffffffffffffffff8381831617835250505050610353565b505050565b5f5f60205f8451602086015f885af180610372576040513d5f823e3d81fd5b3d92505f519150505f821461038b5760018114156103a6565b5f8473ffffffffffffffffffffffffffffffffffffffff163b145b156103e857836040517f5274afe70000000000000000000000000000000000000000000000000000000081526004016103df9190610593565b60405180910390fd5b50505050565b5f819050919050565b610400816103ee565b82525050565b5f6020820190506104195f8301846103f7565b92915050565b5f5ffd5b61042c816103ee565b8114610436575f5ffd5b50565b5f8135905061044781610423565b92915050565b5f602082840312156104625761046161041f565b5b5f61046f84828501610439565b91505092915050565b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f6104a182610478565b9050919050565b6104b181610497565b81146104bb575f5ffd5b50565b5f813590506104cc816104a8565b92915050565b5f5f604083850312156104e8576104e761041f565b5b5f6104f5858286016104be565b925050602061050685828601610439565b9150509250929050565b5f819050919050565b5f61053361052e61052984610478565b610510565b610478565b9050919050565b5f61054482610519565b9050919050565b5f6105558261053a565b9050919050565b6105658161054b565b82525050565b5f60208201905061057e5f83018461055c565b92915050565b61058d81610497565b82525050565b5f6020820190506105a65f830184610584565b92915050565b5f815190506105ba81610423565b92915050565b5f602082840312156105d5576105d461041f565b5b5f6105e2848285016105ac565b91505092915050565b5f6060820190506105fe5f830186610584565b61060b6020830185610584565b61061860408301846103f7565b949350505050565b5f6040820190506106335f830185610584565b61064060208301846103f7565b939250505056fea264697066735822122055bfca12a2a0a8383b7d88fe190b41122e37351dddf40e01e6d00ca8dd438c0f64736f6c634300081c0033";
    static readonly abi: readonly [{
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "_token";
            readonly type: "address";
        }];
        readonly stateMutability: "nonpayable";
        readonly type: "constructor";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "token";
            readonly type: "address";
        }];
        readonly name: "SafeERC20FailedOperation";
        readonly type: "error";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "amount";
            readonly type: "uint256";
        }];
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
        readonly name: "token";
        readonly outputs: readonly [{
            readonly internalType: "contract IERC20";
            readonly name: "";
            readonly type: "address";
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
        readonly name: "withdraw";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly stateMutability: "payable";
        readonly type: "receive";
    }];
    static createInterface(): MockRadbotPoolInterface;
    attach(address: string | Addressable): MockRadbotPool;
    static connect(address: string, runner?: ContractRunner | null): MockRadbotPool;
}
export {};
//# sourceMappingURL=MockRadbotPool__factory.d.ts.map