import type { Addressable } from "ethers";
import { ContractFactory, ContractTransactionResponse } from "ethers";
import type { Signer, AddressLike, ContractDeployTransaction, ContractRunner } from "ethers";
import type { NonPayableOverrides } from "../../common.js";
import type { ReferralManager, ReferralManagerInterface } from "../../protocol/ReferralManager.js";
type ReferralManagerConstructorParams = [signer?: Signer] | ConstructorParameters<typeof ContractFactory>;
export declare class ReferralManager__factory extends ContractFactory {
    constructor(...args: ReferralManagerConstructorParams);
    getDeployTransaction(_owner: AddressLike, overrides?: NonPayableOverrides & {
        from?: string;
    }): Promise<ContractDeployTransaction>;
    deploy(_owner: AddressLike, overrides?: NonPayableOverrides & {
        from?: string;
    }): Promise<ReferralManager & {
        deploymentTransaction(): ContractTransactionResponse;
    }>;
    connect(runner: ContractRunner | null): ReferralManager__factory;
    static readonly bytecode = "0x608060405234801561000f575f5ffd5b5060405161275b38038061275b83398181016040528101906100319190610273565b600180819055505f73ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff160361009d576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b6100af5f5f1b826100b660201b60201c565b505061029e565b5f6100c783836101ab60201b60201c565b6101a15760015f5f8581526020019081526020015f205f015f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f6101000a81548160ff02191690831515021790555061013e61020e60201b60201c565b73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16847f2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d60405160405180910390a4600190506101a5565b5f90505b92915050565b5f5f5f8481526020019081526020015f205f015f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f9054906101000a900460ff16905092915050565b5f33905090565b5f5ffd5b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f61024282610219565b9050919050565b61025281610238565b811461025c575f5ffd5b50565b5f8151905061026d81610249565b92915050565b5f6020828403121561028857610287610215565b5b5f6102958482850161025f565b91505092915050565b6124b0806102ab5f395ff3fe608060405234801561000f575f5ffd5b5060043610610135575f3560e01c806369a69e29116100b6578063c88a2e4d1161007a578063c88a2e4d14610383578063c9c6b556146103b4578063d547741f146103e5578063d58f4cba14610401578063e7b752a61461041d578063ff27f7621461044d57610135565b806369a69e29146102cd57806391d14854146102fd578063a217fddf1461032d578063a396bb421461034b578063c7c7b02f1461036757610135565b8063248a9ca3116100fd578063248a9ca31461020557806324acbd69146102355780632f2ff15d1461026557806336568abe146102815780633663aea51461029d57610135565b806301ffc9a71461013957806302768de41461016957806317d2637b1461018757806318452cd8146101a357806321874ae2146101d3575b5f5ffd5b610153600480360381019061014e9190611d8d565b61047d565b6040516101609190611dd2565b60405180910390f35b6101716104f6565b60405161017e9190611e03565b60405180910390f35b6101a1600480360381019061019c9190611e76565b61051a565b005b6101bd60048036038101906101b89190611e76565b610555565b6040516101ca9190611dd2565b60405180910390f35b6101ed60048036038101906101e89190611e76565b610650565b6040516101fc93929190611ec8565b60405180910390f35b61021f600480360381019061021a9190611f27565b61076c565b60405161022c9190611e03565b60405180910390f35b61024f600480360381019061024a9190611e76565b610788565b60405161025c9190611f52565b60405180910390f35b61027f600480360381019061027a9190611f6b565b610833565b005b61029b60048036038101906102969190611f6b565b610855565b005b6102b760048036038101906102b29190611fd3565b6108d0565b6040516102c49190612011565b60405180910390f35b6102e760048036038101906102e29190611e76565b610a20565b6040516102f49190611f52565b60405180910390f35b61031760048036038101906103129190611f6b565b610ace565b6040516103249190611dd2565b60405180910390f35b610335610b31565b6040516103429190611e03565b60405180910390f35b6103656004803603810190610360919061202a565b610b37565b005b610381600480360381019061037c9190611e76565b610fed565b005b61039d60048036038101906103989190612068565b6110e8565b6040516103ab92919061216f565b60405180910390f35b6103ce60048036038101906103c99190611e76565b611352565b6040516103dc92919061219d565b60405180910390f35b6103ff60048036038101906103fa9190611f6b565b611391565b005b61041b6004803603810190610416919061227a565b6113b3565b005b61043760048036038101906104329190611fd3565b6116fd565b6040516104449190611f52565b60405180910390f35b6104676004803603810190610462919061202a565b611910565b6040516104749190611dd2565b60405180910390f35b5f7f7965db0b000000000000000000000000000000000000000000000000000000007bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916827bffffffffffffffffffffffffffffffffffffffffffffffffffffffff191614806104ef57506104ee82611a3a565b5b9050919050565b7fba279271fb7bbf76a6f3df3cc57bf80647fcafdea60ec3383d90f459de74e7c081565b5f5f1b61052681611aa3565b6105507fba279271fb7bbf76a6f3df3cc57bf80647fcafdea60ec3383d90f459de74e7c083611ab7565b505050565b5f5f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16036105bb576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f73ffffffffffffffffffffffffffffffffffffffff1660025f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1614159050919050565b5f5f5f5f73ffffffffffffffffffffffffffffffffffffffff168473ffffffffffffffffffffffffffffffffffffffff16036106b8576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f60025f8673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f209050805f015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1660045f8773ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20548260010154935093509350509193909250565b5f5f5f8381526020019081526020015f20600101549050919050565b5f5f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16036107ee576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b60045f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20549050919050565b61083c8261076c565b61084581611aa3565b61084f8383611ba0565b50505050565b61085d611c89565b73ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff16146108c1576040517f6697b23200000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b6108cb8282611ab7565b505050565b5f5f73ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff1603610936576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b60045f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205482106109ac576040517fa24a13a600000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b60035f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8381526020019081526020015f205f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff16905092915050565b5f5f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff1603610a86576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b60025f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20600101549050919050565b5f5f5f8481526020019081526020015f205f015f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f9054906101000a900460ff16905092915050565b5f5f1b81565b7fba279271fb7bbf76a6f3df3cc57bf80647fcafdea60ec3383d90f459de74e7c0610b6181611aa3565b610b69611c90565b5f73ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff1603610bce576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff1603610c33576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b8273ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff1603610c98576040517f83463f4a00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f73ffffffffffffffffffffffffffffffffffffffff1660025f8573ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1614610d5b576040517f47a1f06900000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b8160025f8573ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f015f6101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff1602179055505f60045f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205490508360035f8573ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8381526020019081526020015f205f6101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff16021790555060045f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f815480929190610ef090612325565b9190505550600160055f8573ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f6101000a81548160ff0219169083151502179055508273ffffffffffffffffffffffffffffffffffffffff168473ffffffffffffffffffffffffffffffffffffffff167f16de049980e6bd61010264693c7fecdd79f07b0b529887cb2eaa3e064d7875b760405160405180910390a350610fe8611cd6565b505050565b5f5f1b610ff981611aa3565b5f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff160361105e576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f8273ffffffffffffffffffffffffffffffffffffffff163b036110b957816040517fe08c825c0000000000000000000000000000000000000000000000000000000081526004016110b09190612011565b60405180910390fd5b6110e37fba279271fb7bbf76a6f3df3cc57bf80647fcafdea60ec3383d90f459de74e7c083611ba0565b505050565b60605f5f73ffffffffffffffffffffffffffffffffffffffff168573ffffffffffffffffffffffffffffffffffffffff1603611150576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b60045f8673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205490505f81148061119e5750808410155b156111f3575f67ffffffffffffffff8111156111bd576111bc61236c565b5b6040519080825280602002602001820160405280156111eb5781602001602082028036833780820191505090505b50915061134a565b5f83856112009190612399565b90508181111561120e578190505b5f858261121b91906123cc565b90508067ffffffffffffffff8111156112375761123661236c565b5b6040519080825280602002602001820160405280156112655781602001602082028036833780820191505090505b5093505f5f90505b818110156113465760035f8973ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f82896112bf9190612399565b81526020019081526020015f205f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff168582815181106112ff576112fe6123ff565b5b602002602001019073ffffffffffffffffffffffffffffffffffffffff16908173ffffffffffffffffffffffffffffffffffffffff1681525050808060010191505061126d565b5050505b935093915050565b6002602052805f5260405f205f91509050805f015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff16908060010154905082565b61139a8261076c565b6113a381611aa3565b6113ad8383611ab7565b50505050565b7fba279271fb7bbf76a6f3df3cc57bf80647fcafdea60ec3383d90f459de74e7c06113dd81611aa3565b6113e5611c90565b5f8585905003611421576040517f521299a900000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b828290508585905014611460576040517fa24a13a600000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b606485859050111561149e576040517f376ab11100000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f5f90505f5f90505b868690508110156116b0575f8787838181106114c6576114c56123ff565b5b90506020020160208101906114db9190611e76565b90505f73ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff160361151657506116a3565b5f60025f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1690505f87878581811061158c5761158b6123ff565b5b9050602002013590505f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16141580156115d057505f81115b1561169f578060025f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f206001015f8282546116249190612399565b9250508190555080856116379190612399565b94508273ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff167f607446b2f4dd559fcbf9fc00efbc899e307f31bb830bbaf830f19cec911a192f836040516116969190611f52565b60405180910390a35b5050505b80806001019150506114a7565b507f67eb7a0c6462c89a739c533687df56df0c880a810c86597f6258a005582343fe86869050826040516116e592919061242c565b60405180910390a1506116f6611cd6565b5050505050565b5f7fba279271fb7bbf76a6f3df3cc57bf80647fcafdea60ec3383d90f459de74e7c061172881611aa3565b611730611c90565b5f73ffffffffffffffffffffffffffffffffffffffff168473ffffffffffffffffffffffffffffffffffffffff1603611795576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f83036117ce576040517f1f2a200500000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f60025f8673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f206001015490505f810361184b576040517f35501c2200000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b808411611858578361185a565b805b92508260025f8773ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f206001015f8282546118ab91906123cc565b925050819055508473ffffffffffffffffffffffffffffffffffffffff167f98741ecf35c5d20a8ed68dbd8540500684864a6c98c2a41a5844d0b3a2357d43846040516118f89190611f52565b60405180910390a250611909611cd6565b5092915050565b5f5f73ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff16148061197657505f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16145b156119ad576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b60055f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f9054906101000a900460ff16905092915050565b5f7f01ffc9a7000000000000000000000000000000000000000000000000000000007bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916827bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916149050919050565b611ab481611aaf611c89565b611cdf565b50565b5f611ac28383610ace565b15611b96575f5f5f8581526020019081526020015f205f015f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f6101000a81548160ff021916908315150217905550611b33611c89565b73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16847ff6391f5c32d9c69d2a47ea670b442974b53935d1edc7fd64eb21e047a839171b60405160405180910390a460019050611b9a565b5f90505b92915050565b5f611bab8383610ace565b611c7f5760015f5f8581526020019081526020015f205f015f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f6101000a81548160ff021916908315150217905550611c1c611c89565b73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16847f2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d60405160405180910390a460019050611c83565b5f90505b92915050565b5f33905090565b600260015403611ccc576040517f3ee5aeb500000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b6002600181905550565b60018081905550565b611ce98282610ace565b611d2c5780826040517fe2517d3f000000000000000000000000000000000000000000000000000000008152600401611d23929190612453565b60405180910390fd5b5050565b5f5ffd5b5f5ffd5b5f7fffffffff0000000000000000000000000000000000000000000000000000000082169050919050565b611d6c81611d38565b8114611d76575f5ffd5b50565b5f81359050611d8781611d63565b92915050565b5f60208284031215611da257611da1611d30565b5b5f611daf84828501611d79565b91505092915050565b5f8115159050919050565b611dcc81611db8565b82525050565b5f602082019050611de55f830184611dc3565b92915050565b5f819050919050565b611dfd81611deb565b82525050565b5f602082019050611e165f830184611df4565b92915050565b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f611e4582611e1c565b9050919050565b611e5581611e3b565b8114611e5f575f5ffd5b50565b5f81359050611e7081611e4c565b92915050565b5f60208284031215611e8b57611e8a611d30565b5b5f611e9884828501611e62565b91505092915050565b611eaa81611e3b565b82525050565b5f819050919050565b611ec281611eb0565b82525050565b5f606082019050611edb5f830186611ea1565b611ee86020830185611eb9565b611ef56040830184611eb9565b949350505050565b611f0681611deb565b8114611f10575f5ffd5b50565b5f81359050611f2181611efd565b92915050565b5f60208284031215611f3c57611f3b611d30565b5b5f611f4984828501611f13565b91505092915050565b5f602082019050611f655f830184611eb9565b92915050565b5f5f60408385031215611f8157611f80611d30565b5b5f611f8e85828601611f13565b9250506020611f9f85828601611e62565b9150509250929050565b611fb281611eb0565b8114611fbc575f5ffd5b50565b5f81359050611fcd81611fa9565b92915050565b5f5f60408385031215611fe957611fe8611d30565b5b5f611ff685828601611e62565b925050602061200785828601611fbf565b9150509250929050565b5f6020820190506120245f830184611ea1565b92915050565b5f5f604083850312156120405761203f611d30565b5b5f61204d85828601611e62565b925050602061205e85828601611e62565b9150509250929050565b5f5f5f6060848603121561207f5761207e611d30565b5b5f61208c86828701611e62565b935050602061209d86828701611fbf565b92505060406120ae86828701611fbf565b9150509250925092565b5f81519050919050565b5f82825260208201905092915050565b5f819050602082019050919050565b6120ea81611e3b565b82525050565b5f6120fb83836120e1565b60208301905092915050565b5f602082019050919050565b5f61211d826120b8565b61212781856120c2565b9350612132836120d2565b805f5b8381101561216257815161214988826120f0565b975061215483612107565b925050600181019050612135565b5085935050505092915050565b5f6040820190508181035f8301526121878185612113565b90506121966020830184611eb9565b9392505050565b5f6040820190506121b05f830185611ea1565b6121bd6020830184611eb9565b9392505050565b5f5ffd5b5f5ffd5b5f5ffd5b5f5f83601f8401126121e5576121e46121c4565b5b8235905067ffffffffffffffff811115612202576122016121c8565b5b60208301915083602082028301111561221e5761221d6121cc565b5b9250929050565b5f5f83601f84011261223a576122396121c4565b5b8235905067ffffffffffffffff811115612257576122566121c8565b5b602083019150836020820283011115612273576122726121cc565b5b9250929050565b5f5f5f5f6040858703121561229257612291611d30565b5b5f85013567ffffffffffffffff8111156122af576122ae611d34565b5b6122bb878288016121d0565b9450945050602085013567ffffffffffffffff8111156122de576122dd611d34565b5b6122ea87828801612225565b925092505092959194509250565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52601160045260245ffd5b5f61232f82611eb0565b91507fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff8203612361576123606122f8565b5b600182019050919050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52604160045260245ffd5b5f6123a382611eb0565b91506123ae83611eb0565b92508282019050808211156123c6576123c56122f8565b5b92915050565b5f6123d682611eb0565b91506123e183611eb0565b92508282039050818111156123f9576123f86122f8565b5b92915050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52603260045260245ffd5b5f60408201905061243f5f830185611eb9565b61244c6020830184611eb9565b9392505050565b5f6040820190506124665f830185611ea1565b6124736020830184611df4565b939250505056fea264697066735822122029210a75424875092c2b601a5c50781f863959ad14de1e4a2cc63d7735345aaf64736f6c634300081c0033";
    static readonly abi: readonly [{
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "_owner";
            readonly type: "address";
        }];
        readonly stateMutability: "nonpayable";
        readonly type: "constructor";
    }, {
        readonly inputs: readonly [];
        readonly name: "AccessControlBadConfirmation";
        readonly type: "error";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "account";
            readonly type: "address";
        }, {
            readonly internalType: "bytes32";
            readonly name: "neededRole";
            readonly type: "bytes32";
        }];
        readonly name: "AccessControlUnauthorizedAccount";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "ArrayLengthMismatch";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "ArrayTooLarge";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "EmptyArray";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "InsufficientUnclaimedRewards";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "InvalidReferrer";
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
        readonly name: "ReentrancyGuardReentrantCall";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "ReferralAlreadySet";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "SelfReferralNotAllowed";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "ZeroAddress";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "ZeroAmount";
        readonly type: "error";
    }, {
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: false;
            readonly internalType: "uint256";
            readonly name: "totalReferrers";
            readonly type: "uint256";
        }, {
            readonly indexed: false;
            readonly internalType: "uint256";
            readonly name: "totalBonusAmount";
            readonly type: "uint256";
        }];
        readonly name: "ReferralBonusDistributed";
        readonly type: "event";
    }, {
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "referee";
            readonly type: "address";
        }, {
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "referrer";
            readonly type: "address";
        }];
        readonly name: "ReferralRelationshipEstablished";
        readonly type: "event";
    }, {
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "referrer";
            readonly type: "address";
        }, {
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "referee";
            readonly type: "address";
        }, {
            readonly indexed: false;
            readonly internalType: "uint256";
            readonly name: "amount";
            readonly type: "uint256";
        }];
        readonly name: "ReferralRewardAdded";
        readonly type: "event";
    }, {
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "referrer";
            readonly type: "address";
        }, {
            readonly indexed: false;
            readonly internalType: "uint256";
            readonly name: "amount";
            readonly type: "uint256";
        }];
        readonly name: "ReferralRewardsClaimed";
        readonly type: "event";
    }, {
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: true;
            readonly internalType: "bytes32";
            readonly name: "role";
            readonly type: "bytes32";
        }, {
            readonly indexed: true;
            readonly internalType: "bytes32";
            readonly name: "previousAdminRole";
            readonly type: "bytes32";
        }, {
            readonly indexed: true;
            readonly internalType: "bytes32";
            readonly name: "newAdminRole";
            readonly type: "bytes32";
        }];
        readonly name: "RoleAdminChanged";
        readonly type: "event";
    }, {
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: true;
            readonly internalType: "bytes32";
            readonly name: "role";
            readonly type: "bytes32";
        }, {
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "account";
            readonly type: "address";
        }, {
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "sender";
            readonly type: "address";
        }];
        readonly name: "RoleGranted";
        readonly type: "event";
    }, {
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: true;
            readonly internalType: "bytes32";
            readonly name: "role";
            readonly type: "bytes32";
        }, {
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "account";
            readonly type: "address";
        }, {
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "sender";
            readonly type: "address";
        }];
        readonly name: "RoleRevoked";
        readonly type: "event";
    }, {
        readonly inputs: readonly [];
        readonly name: "DEFAULT_ADMIN_ROLE";
        readonly outputs: readonly [{
            readonly internalType: "bytes32";
            readonly name: "";
            readonly type: "bytes32";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [];
        readonly name: "PROTOCOL_ROLE";
        readonly outputs: readonly [{
            readonly internalType: "bytes32";
            readonly name: "";
            readonly type: "bytes32";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "_user";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "_amount";
            readonly type: "uint256";
        }];
        readonly name: "claimReferralRewards";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "actualAmount";
            readonly type: "uint256";
        }];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address[]";
            readonly name: "_users";
            readonly type: "address[]";
        }, {
            readonly internalType: "uint256[]";
            readonly name: "_bonusAmounts";
            readonly type: "uint256[]";
        }];
        readonly name: "distributeReferralBonuses";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "_referee";
            readonly type: "address";
        }, {
            readonly internalType: "address";
            readonly name: "_referrer";
            readonly type: "address";
        }];
        readonly name: "establishReferral";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "_user";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "_index";
            readonly type: "uint256";
        }];
        readonly name: "getReferralByIndex";
        readonly outputs: readonly [{
            readonly internalType: "address";
            readonly name: "referral";
            readonly type: "address";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "_user";
            readonly type: "address";
        }];
        readonly name: "getReferralCount";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "count";
            readonly type: "uint256";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "_user";
            readonly type: "address";
        }];
        readonly name: "getReferralInfo";
        readonly outputs: readonly [{
            readonly internalType: "address";
            readonly name: "referredBy";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "referralCount";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "unclaimedRewards";
            readonly type: "uint256";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "_user";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "_offset";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "_limit";
            readonly type: "uint256";
        }];
        readonly name: "getReferrals";
        readonly outputs: readonly [{
            readonly internalType: "address[]";
            readonly name: "referrals";
            readonly type: "address[]";
        }, {
            readonly internalType: "uint256";
            readonly name: "totalCount";
            readonly type: "uint256";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "bytes32";
            readonly name: "role";
            readonly type: "bytes32";
        }];
        readonly name: "getRoleAdmin";
        readonly outputs: readonly [{
            readonly internalType: "bytes32";
            readonly name: "";
            readonly type: "bytes32";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "_user";
            readonly type: "address";
        }];
        readonly name: "getUnclaimedRewards";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "unclaimedRewards";
            readonly type: "uint256";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "_protocol";
            readonly type: "address";
        }];
        readonly name: "grantProtocolRole";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "bytes32";
            readonly name: "role";
            readonly type: "bytes32";
        }, {
            readonly internalType: "address";
            readonly name: "account";
            readonly type: "address";
        }];
        readonly name: "grantRole";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "_user";
            readonly type: "address";
        }];
        readonly name: "hasReferrer";
        readonly outputs: readonly [{
            readonly internalType: "bool";
            readonly name: "_hasReferrer";
            readonly type: "bool";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "bytes32";
            readonly name: "role";
            readonly type: "bytes32";
        }, {
            readonly internalType: "address";
            readonly name: "account";
            readonly type: "address";
        }];
        readonly name: "hasRole";
        readonly outputs: readonly [{
            readonly internalType: "bool";
            readonly name: "";
            readonly type: "bool";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "_referrer";
            readonly type: "address";
        }, {
            readonly internalType: "address";
            readonly name: "_referee";
            readonly type: "address";
        }];
        readonly name: "isReferredBy";
        readonly outputs: readonly [{
            readonly internalType: "bool";
            readonly name: "isReferred";
            readonly type: "bool";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "";
            readonly type: "address";
        }];
        readonly name: "referralData";
        readonly outputs: readonly [{
            readonly internalType: "address";
            readonly name: "referredBy";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "unclaimedReferralRewards";
            readonly type: "uint256";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "bytes32";
            readonly name: "role";
            readonly type: "bytes32";
        }, {
            readonly internalType: "address";
            readonly name: "callerConfirmation";
            readonly type: "address";
        }];
        readonly name: "renounceRole";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "_protocol";
            readonly type: "address";
        }];
        readonly name: "revokeProtocolRole";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "bytes32";
            readonly name: "role";
            readonly type: "bytes32";
        }, {
            readonly internalType: "address";
            readonly name: "account";
            readonly type: "address";
        }];
        readonly name: "revokeRole";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "bytes4";
            readonly name: "interfaceId";
            readonly type: "bytes4";
        }];
        readonly name: "supportsInterface";
        readonly outputs: readonly [{
            readonly internalType: "bool";
            readonly name: "";
            readonly type: "bool";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }];
    static createInterface(): ReferralManagerInterface;
    attach(address: string | Addressable): ReferralManager;
    static connect(address: string, runner?: ContractRunner | null): ReferralManager;
}
export {};
//# sourceMappingURL=ReferralManager__factory.d.ts.map