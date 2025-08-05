import type { Addressable } from "ethers";
import { ContractFactory, ContractTransactionResponse } from "ethers";
import type { Signer, ContractDeployTransaction, ContractRunner } from "ethers";
import type { NonPayableOverrides } from "../../common.js";
import type { MockProtocolOperator, MockProtocolOperatorInterface } from "../../mocks/MockProtocolOperator.js";
type MockProtocolOperatorConstructorParams = [signer?: Signer] | ConstructorParameters<typeof ContractFactory>;
export declare class MockProtocolOperator__factory extends ContractFactory {
    constructor(...args: MockProtocolOperatorConstructorParams);
    getDeployTransaction(overrides?: NonPayableOverrides & {
        from?: string;
    }): Promise<ContractDeployTransaction>;
    deploy(overrides?: NonPayableOverrides & {
        from?: string;
    }): Promise<MockProtocolOperator & {
        deploymentTransaction(): ContractTransactionResponse;
    }>;
    connect(runner: ContractRunner | null): MockProtocolOperator__factory;
    static readonly bytecode = "0x6080604052348015600e575f5ffd5b50610d248061001c5f395ff3fe608060405234801561000f575f5ffd5b5060043610610086575f3560e01c8063b2efbfcc11610059578063b2efbfcc1461010f578063c9ee57d11461012b578063cba3318214610147578063dcb0533a1461017757610086565b80633e1d0a871461008a578063582834a4146100a657806361e47c08146100d7578063ae639329146100f3575b5f5ffd5b6100a4600480360381019061009f9190610604565b6101a7565b005b6100c060048036038101906100bb9190610604565b610214565b6040516100ce929190610663565b60405180910390f35b6100f160048036038101906100ec9190610740565b61029c565b005b61010d60048036038101906101089190610604565b61030f565b005b61012960048036038101906101249190610827565b61037c565b005b610145600480360381019061014091906108c4565b6103f5565b005b610161600480360381019061015c9190610604565b610462565b60405161016e9190610914565b60405180910390f35b610191600480360381019061018c919061092d565b6104e7565b60405161019e9190610914565b60405180910390f35b8273ffffffffffffffffffffffffffffffffffffffff166302842a2c83836040518363ffffffff1660e01b81526004016101e29291906109a0565b5f604051808303815f87803b1580156101f9575f5ffd5b505af115801561020b573d5f5f3e3d5ffd5b50505050505050565b5f5f8473ffffffffffffffffffffffffffffffffffffffff16637ac2a52085856040518363ffffffff1660e01b81526004016102519291906109a0565b60408051808303815f875af115801561026c573d5f5f3e3d5ffd5b505050506040513d601f19601f8201168201806040525081019061029091906109db565b91509150935093915050565b8473ffffffffffffffffffffffffffffffffffffffff1663d58f4cba858585856040518563ffffffff1660e01b81526004016102db9493929190610b4d565b5f604051808303815f87803b1580156102f2575f5ffd5b505af1158015610304573d5f5f3e3d5ffd5b505050505050505050565b8273ffffffffffffffffffffffffffffffffffffffff16639e1a00aa83836040518363ffffffff1660e01b815260040161034a9291906109a0565b5f604051808303815f87803b158015610361575f5ffd5b505af1158015610373573d5f5f3e3d5ffd5b50505050505050565b8673ffffffffffffffffffffffffffffffffffffffff166398df24ad8787878787876040518763ffffffff1660e01b81526004016103bf96959493929190610c08565b5f604051808303815f87803b1580156103d6575f5ffd5b505af11580156103e8573d5f5f3e3d5ffd5b5050505050505050505050565b8273ffffffffffffffffffffffffffffffffffffffff1663a396bb4283836040518363ffffffff1660e01b8152600401610430929190610c67565b5f604051808303815f87803b158015610447575f5ffd5b505af1158015610459573d5f5f3e3d5ffd5b50505050505050565b5f8373ffffffffffffffffffffffffffffffffffffffff1663e7b752a684846040518363ffffffff1660e01b815260040161049e9291906109a0565b6020604051808303815f875af11580156104ba573d5f5f3e3d5ffd5b505050506040513d601f19601f820116820180604052508101906104de9190610c8e565b90509392505050565b5f8473ffffffffffffffffffffffffffffffffffffffff166371dac3298585856040518463ffffffff1660e01b815260040161052593929190610cb9565b6020604051808303815f875af1158015610541573d5f5f3e3d5ffd5b505050506040513d601f19601f820116820180604052508101906105659190610c8e565b9050949350505050565b5f5ffd5b5f5ffd5b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f6105a082610577565b9050919050565b6105b081610596565b81146105ba575f5ffd5b50565b5f813590506105cb816105a7565b92915050565b5f819050919050565b6105e3816105d1565b81146105ed575f5ffd5b50565b5f813590506105fe816105da565b92915050565b5f5f5f6060848603121561061b5761061a61056f565b5b5f610628868287016105bd565b9350506020610639868287016105bd565b925050604061064a868287016105f0565b9150509250925092565b61065d816105d1565b82525050565b5f6040820190506106765f830185610654565b6106836020830184610654565b9392505050565b5f5ffd5b5f5ffd5b5f5ffd5b5f5f83601f8401126106ab576106aa61068a565b5b8235905067ffffffffffffffff8111156106c8576106c761068e565b5b6020830191508360208202830111156106e4576106e3610692565b5b9250929050565b5f5f83601f840112610700576106ff61068a565b5b8235905067ffffffffffffffff81111561071d5761071c61068e565b5b60208301915083602082028301111561073957610738610692565b5b9250929050565b5f5f5f5f5f606086880312156107595761075861056f565b5b5f610766888289016105bd565b955050602086013567ffffffffffffffff81111561078757610786610573565b5b61079388828901610696565b9450945050604086013567ffffffffffffffff8111156107b6576107b5610573565b5b6107c2888289016106eb565b92509250509295509295909350565b600681106107dd575f5ffd5b50565b5f813590506107ee816107d1565b92915050565b5f819050919050565b610806816107f4565b8114610810575f5ffd5b50565b5f81359050610821816107fd565b92915050565b5f5f5f5f5f5f5f60e0888a0312156108425761084161056f565b5b5f61084f8a828b016105bd565b97505060206108608a828b016105bd565b96505060406108718a828b016107e0565b95505060606108828a828b016105f0565b94505060806108938a828b016105f0565b93505060a06108a48a828b016105f0565b92505060c06108b58a828b01610813565b91505092959891949750929550565b5f5f5f606084860312156108db576108da61056f565b5b5f6108e8868287016105bd565b93505060206108f9868287016105bd565b925050604061090a868287016105bd565b9150509250925092565b5f6020820190506109275f830184610654565b92915050565b5f5f5f5f608085870312156109455761094461056f565b5b5f610952878288016105bd565b9450506020610963878288016105bd565b9350506040610974878288016105f0565b9250506060610985878288016105f0565b91505092959194509250565b61099a81610596565b82525050565b5f6040820190506109b35f830185610991565b6109c06020830184610654565b9392505050565b5f815190506109d5816105da565b92915050565b5f5f604083850312156109f1576109f061056f565b5b5f6109fe858286016109c7565b9250506020610a0f858286016109c7565b9150509250929050565b5f82825260208201905092915050565b5f819050919050565b610a3b81610596565b82525050565b5f610a4c8383610a32565b60208301905092915050565b5f610a6660208401846105bd565b905092915050565b5f602082019050919050565b5f610a858385610a19565b9350610a9082610a29565b805f5b85811015610ac857610aa58284610a58565b610aaf8882610a41565b9750610aba83610a6e565b925050600181019050610a93565b5085925050509392505050565b5f82825260208201905092915050565b5f5ffd5b82818337505050565b5f610afd8385610ad5565b93507f07ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff831115610b3057610b2f610ae5565b5b602083029250610b41838584610ae9565b82840190509392505050565b5f6040820190508181035f830152610b66818688610a7a565b90508181036020830152610b7b818486610af2565b905095945050505050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52602160045260245ffd5b60068110610bc457610bc3610b86565b5b50565b5f819050610bd482610bb3565b919050565b5f610be382610bc7565b9050919050565b610bf381610bd9565b82525050565b610c02816107f4565b82525050565b5f60c082019050610c1b5f830189610991565b610c286020830188610bea565b610c356040830187610654565b610c426060830186610654565b610c4f6080830185610654565b610c5c60a0830184610bf9565b979650505050505050565b5f604082019050610c7a5f830185610991565b610c876020830184610991565b9392505050565b5f60208284031215610ca357610ca261056f565b5b5f610cb0848285016109c7565b91505092915050565b5f606082019050610ccc5f830186610991565b610cd96020830185610654565b610ce66040830184610654565b94935050505056fea2646970667358221220ba4b2ec49a8a7ab0c911220b5b4030eecd35052da025ff089104796975cdb1f064736f6c634300081c0033";
    static readonly abi: readonly [{
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "referralManager";
            readonly type: "address";
        }, {
            readonly internalType: "address";
            readonly name: "user";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "amount";
            readonly type: "uint256";
        }];
        readonly name: "claimReferralRewards";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "";
            readonly type: "uint256";
        }];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "shareManager";
            readonly type: "address";
        }, {
            readonly internalType: "address";
            readonly name: "user";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "shareAmount";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "sharePrice";
            readonly type: "uint256";
        }];
        readonly name: "createShare";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "";
            readonly type: "uint256";
        }];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "referralManager";
            readonly type: "address";
        }, {
            readonly internalType: "address[]";
            readonly name: "users";
            readonly type: "address[]";
        }, {
            readonly internalType: "uint256[]";
            readonly name: "bonusAmounts";
            readonly type: "uint256[]";
        }];
        readonly name: "distributeReferralBonuses";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "referralManager";
            readonly type: "address";
        }, {
            readonly internalType: "address";
            readonly name: "user";
            readonly type: "address";
        }, {
            readonly internalType: "address";
            readonly name: "referrer";
            readonly type: "address";
        }];
        readonly name: "establishReferral";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "treasuryVault";
            readonly type: "address";
        }, {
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
            readonly name: "historyManager";
            readonly type: "address";
        }, {
            readonly internalType: "address";
            readonly name: "user";
            readonly type: "address";
        }, {
            readonly internalType: "enum IHistoryManager.TransactionType";
            readonly name: "transactionType";
            readonly type: "uint8";
        }, {
            readonly internalType: "uint256";
            readonly name: "usdcAmount";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "shareAmount";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "sharePrice";
            readonly type: "uint256";
        }, {
            readonly internalType: "bytes32";
            readonly name: "details";
            readonly type: "bytes32";
        }];
        readonly name: "recordTransaction";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "shareManager";
            readonly type: "address";
        }, {
            readonly internalType: "address";
            readonly name: "user";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "shareId";
            readonly type: "uint256";
        }];
        readonly name: "redeemShare";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "shareAmount";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "sharePrice";
            readonly type: "uint256";
        }];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "treasuryVault";
            readonly type: "address";
        }, {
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
    static createInterface(): MockProtocolOperatorInterface;
    attach(address: string | Addressable): MockProtocolOperator;
    static connect(address: string, runner?: ContractRunner | null): MockProtocolOperator;
}
export {};
//# sourceMappingURL=MockProtocolOperator__factory.d.ts.map