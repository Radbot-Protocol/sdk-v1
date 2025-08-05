import type { Addressable } from "ethers";
import { ContractFactory, ContractTransactionResponse } from "ethers";
import type { Signer, AddressLike, ContractDeployTransaction, ContractRunner } from "ethers";
import type { NonPayableOverrides } from "../../common.js";
import type { RadbotPool, RadbotPoolInterface } from "../../pool/RadbotPool.js";
type RadbotPoolConstructorParams = [signer?: Signer] | ConstructorParameters<typeof ContractFactory>;
export declare class RadbotPool__factory extends ContractFactory {
    constructor(...args: RadbotPoolConstructorParams);
    getDeployTransaction(_token: AddressLike, overrides?: NonPayableOverrides & {
        from?: string;
    }): Promise<ContractDeployTransaction>;
    deploy(_token: AddressLike, overrides?: NonPayableOverrides & {
        from?: string;
    }): Promise<RadbotPool & {
        deploymentTransaction(): ContractTransactionResponse;
    }>;
    connect(runner: ContractRunner | null): RadbotPool__factory;
    static readonly bytecode = "0x60a060405234801561000f575f5ffd5b50604051612464380380612464833981810160405281019061003191906102c8565b600180819055505f73ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff16036100a857806040517fc80b883400000000000000000000000000000000000000000000000000000000815260040161009f9190610302565b60405180910390fd5b8073ffffffffffffffffffffffffffffffffffffffff1660808173ffffffffffffffffffffffffffffffffffffffff16815250506001600281905550426003819055505f6004819055506101045f5f1b3361010b60201b60201c565b505061031b565b5f61011c838361020060201b60201c565b6101f65760015f5f8581526020019081526020015f205f015f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f6101000a81548160ff02191690831515021790555061019361026360201b60201c565b73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16847f2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d60405160405180910390a4600190506101fa565b5f90505b92915050565b5f5f5f8481526020019081526020015f205f015f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f9054906101000a900460ff16905092915050565b5f33905090565b5f5ffd5b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f6102978261026e565b9050919050565b6102a78161028d565b81146102b1575f5ffd5b50565b5f815190506102c28161029e565b92915050565b5f602082840312156102dd576102dc61026a565b5b5f6102ea848285016102b4565b91505092915050565b6102fc8161028d565b82525050565b5f6020820190506103155f8301846102f3565b92915050565b6080516120dd6103875f395f8181610524015281816105c4015281816106a20152818161075c01528181610c4b01528181610d3101528181610e4201528181610eed01528181610f93015281816110420152818161115101528181611240015261168901526120dd5ff3fe608060405234801561000f575f5ffd5b506004361061012a575f3560e01c8063891bdd7a116100ab578063a9fd1a8f1161006f578063a9fd1a8f14610306578063b73dfadd1461032a578063cbdf382c14610348578063d547741f14610366578063f3fef3a3146103825761012a565b8063891bdd7a1461026057806391d148541461027e5780639e1a00aa146102ae578063a217fddf146102ca578063a70b9f0c146102e85761012a565b8063248a9ca3116100f2578063248a9ca3146101d25780632f2ff15d1461020257806336568abe1461021e5780633aab0a621461023a5780634959a185146102445761012a565b806301ffc9a71461012e57806302768de41461015e57806302842a2c1461017c57806312065fe0146101985780631e98dd64146101b6575b5f5ffd5b610148600480360381019061014391906118ea565b61039e565b604051610155919061192f565b60405180910390f35b610166610417565b6040516101739190611960565b60405180910390f35b61019660048036038101906101919190611a06565b61043b565b005b6101a0610759565b6040516101ad9190611a53565b60405180910390f35b6101d060048036038101906101cb9190611a6c565b6107f7565b005b6101ec60048036038101906101e79190611ac1565b610940565b6040516101f99190611960565b60405180910390f35b61021c60048036038101906102179190611aec565b61095c565b005b61023860048036038101906102339190611aec565b61097e565b005b6102426109f9565b005b61025e60048036038101906102599190611a6c565b610a7b565b005b610268610af9565b6040516102759190611a53565b60405180910390f35b61029860048036038101906102939190611aec565b610aff565b6040516102a5919061192f565b60405180910390f35b6102c860048036038101906102c39190611a06565b610b62565b005b6102d2610de8565b6040516102df9190611960565b60405180910390f35b6102f0610dee565b6040516102fd9190611a53565b60405180910390f35b61030e610df5565b6040516103219796959493929190611b45565b60405180910390f35b610332610f8f565b60405161033f9190611a53565b60405180910390f35b610350611040565b60405161035d9190611c0d565b60405180910390f35b610380600480360381019061037b9190611aec565b611064565b005b61039c60048036038101906103979190611a06565b611086565b005b5f7f7965db0b000000000000000000000000000000000000000000000000000000007bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916827bffffffffffffffffffffffffffffffffffffffffffffffffffffffff19161480610410575061040f826112e0565b5b9050919050565b7fba279271fb7bbf76a6f3df3cc57bf80647fcafdea60ec3383d90f459de74e7c081565b610443611349565b7fba279271fb7bbf76a6f3df3cc57bf80647fcafdea60ec3383d90f459de74e7c061046d8161138f565b5f73ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff16036104dd57826040517fc80b88340000000000000000000000000000000000000000000000000000000081526004016104d49190611c35565b60405180910390fd5b5f820361052157816040517f2281b0da0000000000000000000000000000000000000000000000000000000081526004016105189190611a53565b60405180910390fd5b817f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff1663dd62ed3e85306040518363ffffffff1660e01b815260040161057d929190611c4e565b602060405180830381865afa158015610598573d5f5f3e3d5ffd5b505050506040513d601f19601f820116820180604052508101906105bc9190611c89565b101561069a577f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff1663dd62ed3e84306040518363ffffffff1660e01b815260040161061d929190611c4e565b602060405180830381865afa158015610638573d5f5f3e3d5ffd5b505050506040513d601f19601f8201168201806040525081019061065c9190611c89565b826040517f2a1b2dd8000000000000000000000000000000000000000000000000000000008152600401610691929190611cb4565b60405180910390fd5b6106e78330847f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166113a3909392919063ffffffff16565b3373ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff167fbb0d4825eab33d0c35a773ca528155086ec67cbd01419492cf12ae0eba7190cd846040516107449190611a53565b60405180910390a350610755611425565b5050565b5f7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166370a08231306040518263ffffffff1660e01b81526004016107b39190611c35565b602060405180830381865afa1580156107ce573d5f5f3e3d5ffd5b505050506040513d601f19601f820116820180604052508101906107f29190611c89565b905090565b5f5f1b6108038161138f565b5f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff160361087357816040517fc80b883400000000000000000000000000000000000000000000000000000000815260040161086a9190611c35565b60405180910390fd5b5f8273ffffffffffffffffffffffffffffffffffffffff163b036108ce57816040517fe08c825c0000000000000000000000000000000000000000000000000000000081526004016108c59190611c35565b60405180910390fd5b6108f87fba279271fb7bbf76a6f3df3cc57bf80647fcafdea60ec3383d90f459de74e7c08361142e565b508173ffffffffffffffffffffffffffffffffffffffff167fe332490f85a9e85c64b568f73da6799dc7362cf83fcbb9c07962d548260f070b60405160405180910390a25050565b5f5f5f8381526020019081526020015f20600101549050919050565b61096582610940565b61096e8161138f565b610978838361142e565b50505050565b610986611517565b73ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff16146109ea576040517f6697b23200000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b6109f4828261151e565b505050565b5f60035442610a089190611d08565b9050620151808110610a785760025f815480929190610a2690611d3b565b9190505550426003819055505f6004819055506002547f29db3deb62ef2036e5eb93aad68d2362aec0711af592cb365566603bd88651d45f600354604051610a6f929190611dbb565b60405180910390a25b50565b5f5f1b610a878161138f565b610ab17fba279271fb7bbf76a6f3df3cc57bf80647fcafdea60ec3383d90f459de74e7c08361151e565b508173ffffffffffffffffffffffffffffffffffffffff167f65f35eb681c1ea7bb0872adc326d612cca8834a75a7b8deac62fb89b9cbc8b3860405160405180910390a25050565b61138881565b5f5f5f8481526020019081526020015f205f015f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f9054906101000a900460ff16905092915050565b610b6a611349565b7fba279271fb7bbf76a6f3df3cc57bf80647fcafdea60ec3383d90f459de74e7c0610b948161138f565b5f73ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff1603610c0457826040517fc80b8834000000000000000000000000000000000000000000000000000000008152600401610bfb9190611c35565b60405180910390fd5b5f8203610c4857816040517f2281b0da000000000000000000000000000000000000000000000000000000008152600401610c3f9190611a53565b60405180910390fd5b5f7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166370a08231306040518263ffffffff1660e01b8152600401610ca29190611c35565b602060405180830381865afa158015610cbd573d5f5f3e3d5ffd5b505050506040513d601f19601f82011682018060405250810190610ce19190611c89565b905082811015610d2a5780836040517fcf479181000000000000000000000000000000000000000000000000000000008152600401610d21929190611cb4565b60405180910390fd5b610d7584847f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166116079092919063ffffffff16565b3373ffffffffffffffffffffffffffffffffffffffff168473ffffffffffffffffffffffffffffffffffffffff167f05606c12007550c431de9a0c61a59c03d2c97b56168e5b5357112cac37de057785604051610dd29190611a53565b60405180910390a35050610de4611425565b5050565b5f5f1b81565b6201518081565b5f5f5f5f5f5f5f600254965060035495505f60035442610e159190611d08565b9050620151808110610e29575f9550610e3b565b8062015180610e389190611d08565b95505b60045494507f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff1663313ce5676040518163ffffffff1660e01b8152600401602060405180830381865afa158015610ea9573d5f5f3e3d5ffd5b505050506040513d601f19601f82011682018060405250810190610ecd9190611e0c565b915081600a610edc9190611f66565b611388610ee99190611fb0565b93507f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166370a08231306040518263ffffffff1660e01b8152600401610f449190611c35565b602060405180830381865afa158015610f5f573d5f5f3e3d5ffd5b505050506040513d601f19601f82011682018060405250810190610f839190611c89565b92505090919293949596565b5f5f7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff1663313ce5676040518163ffffffff1660e01b8152600401602060405180830381865afa158015610ffa573d5f5f3e3d5ffd5b505050506040513d601f19601f8201168201806040525081019061101e9190611e0c565b905080600a61102d9190611f66565b61138861103a9190611fb0565b91505090565b7f000000000000000000000000000000000000000000000000000000000000000081565b61106d82610940565b6110768161138f565b611080838361151e565b50505050565b5f5f1b6110928161138f565b61109a611349565b5f73ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff160361110a57826040517fc80b88340000000000000000000000000000000000000000000000000000000081526004016111019190611c35565b60405180910390fd5b5f820361114e57816040517f2281b0da0000000000000000000000000000000000000000000000000000000081526004016111459190611a53565b60405180910390fd5b5f7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166370a08231306040518263ffffffff1660e01b81526004016111a89190611c35565b602060405180830381865afa1580156111c3573d5f5f3e3d5ffd5b505050506040513d601f19601f820116820180604052508101906111e79190611c89565b9050828110156112305780836040517fcf479181000000000000000000000000000000000000000000000000000000008152600401611227929190611cb4565b60405180910390fd5b61123983611686565b61128484847f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166116079092919063ffffffff16565b8373ffffffffffffffffffffffffffffffffffffffff167f884edad9ce6fa2440d8a54cc123490eb96d2768479d49ff9c7366125a9424364846040516112ca9190611a53565b60405180910390a2506112db611425565b505050565b5f7f01ffc9a7000000000000000000000000000000000000000000000000000000007bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916827bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916149050919050565b600260015403611385576040517f3ee5aeb500000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b6002600181905550565b6113a08161139b611517565b6117a5565b50565b61141f848573ffffffffffffffffffffffffffffffffffffffff166323b872dd8686866040516024016113d893929190611ff1565b604051602081830303815290604052915060e01b6020820180517bffffffffffffffffffffffffffffffffffffffffffffffffffffffff83818316178352505050506117f6565b50505050565b60018081905550565b5f6114398383610aff565b61150d5760015f5f8581526020019081526020015f205f015f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f6101000a81548160ff0219169083151502179055506114aa611517565b73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16847f2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d60405160405180910390a460019050611511565b5f90505b92915050565b5f33905090565b5f6115298383610aff565b156115fd575f5f5f8581526020019081526020015f205f015f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f6101000a81548160ff02191690831515021790555061159a611517565b73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16847ff6391f5c32d9c69d2a47ea670b442974b53935d1edc7fd64eb21e047a839171b60405160405180910390a460019050611601565b5f90505b92915050565b611681838473ffffffffffffffffffffffffffffffffffffffff1663a9059cbb858560405160240161163a929190612026565b604051602081830303815290604052915060e01b6020820180517bffffffffffffffffffffffffffffffffffffffffffffffffffffffff83818316178352505050506117f6565b505050565b5f7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff1663313ce5676040518163ffffffff1660e01b8152600401602060405180830381865afa1580156116f0573d5f5f3e3d5ffd5b505050506040513d601f19601f820116820180604052508101906117149190611e0c565b90505f81600a6117249190611f66565b6113886117319190611fb0565b90505f83600454611742919061204d565b90508181111561179857836004548361175b9190611d08565b6040517fb945e2d800000000000000000000000000000000000000000000000000000000815260040161178f929190611cb4565b60405180910390fd5b8060048190555050505050565b6117af8282610aff565b6117f25780826040517fe2517d3f0000000000000000000000000000000000000000000000000000000081526004016117e9929190612080565b60405180910390fd5b5050565b5f5f60205f8451602086015f885af180611815576040513d5f823e3d81fd5b3d92505f519150505f821461182e576001811415611849565b5f8473ffffffffffffffffffffffffffffffffffffffff163b145b1561188b57836040517f5274afe70000000000000000000000000000000000000000000000000000000081526004016118829190611c35565b60405180910390fd5b50505050565b5f5ffd5b5f7fffffffff0000000000000000000000000000000000000000000000000000000082169050919050565b6118c981611895565b81146118d3575f5ffd5b50565b5f813590506118e4816118c0565b92915050565b5f602082840312156118ff576118fe611891565b5b5f61190c848285016118d6565b91505092915050565b5f8115159050919050565b61192981611915565b82525050565b5f6020820190506119425f830184611920565b92915050565b5f819050919050565b61195a81611948565b82525050565b5f6020820190506119735f830184611951565b92915050565b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f6119a282611979565b9050919050565b6119b281611998565b81146119bc575f5ffd5b50565b5f813590506119cd816119a9565b92915050565b5f819050919050565b6119e5816119d3565b81146119ef575f5ffd5b50565b5f81359050611a00816119dc565b92915050565b5f5f60408385031215611a1c57611a1b611891565b5b5f611a29858286016119bf565b9250506020611a3a858286016119f2565b9150509250929050565b611a4d816119d3565b82525050565b5f602082019050611a665f830184611a44565b92915050565b5f60208284031215611a8157611a80611891565b5b5f611a8e848285016119bf565b91505092915050565b611aa081611948565b8114611aaa575f5ffd5b50565b5f81359050611abb81611a97565b92915050565b5f60208284031215611ad657611ad5611891565b5b5f611ae384828501611aad565b91505092915050565b5f5f60408385031215611b0257611b01611891565b5b5f611b0f85828601611aad565b9250506020611b20858286016119bf565b9150509250929050565b5f60ff82169050919050565b611b3f81611b2a565b82525050565b5f60e082019050611b585f83018a611a44565b611b656020830189611a44565b611b726040830188611a44565b611b7f6060830187611a44565b611b8c6080830186611a44565b611b9960a0830185611a44565b611ba660c0830184611b36565b98975050505050505050565b5f819050919050565b5f611bd5611bd0611bcb84611979565b611bb2565b611979565b9050919050565b5f611be682611bbb565b9050919050565b5f611bf782611bdc565b9050919050565b611c0781611bed565b82525050565b5f602082019050611c205f830184611bfe565b92915050565b611c2f81611998565b82525050565b5f602082019050611c485f830184611c26565b92915050565b5f604082019050611c615f830185611c26565b611c6e6020830184611c26565b9392505050565b5f81519050611c83816119dc565b92915050565b5f60208284031215611c9e57611c9d611891565b5b5f611cab84828501611c75565b91505092915050565b5f604082019050611cc75f830185611a44565b611cd46020830184611a44565b9392505050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52601160045260245ffd5b5f611d12826119d3565b9150611d1d836119d3565b9250828203905081811115611d3557611d34611cdb565b5b92915050565b5f611d45826119d3565b91507fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff8203611d7757611d76611cdb565b5b600182019050919050565b5f819050919050565b5f611da5611da0611d9b84611d82565b611bb2565b6119d3565b9050919050565b611db581611d8b565b82525050565b5f604082019050611dce5f830185611dac565b611ddb6020830184611a44565b9392505050565b611deb81611b2a565b8114611df5575f5ffd5b50565b5f81519050611e0681611de2565b92915050565b5f60208284031215611e2157611e20611891565b5b5f611e2e84828501611df8565b91505092915050565b5f8160011c9050919050565b5f5f8291508390505b6001851115611e8c57808604811115611e6857611e67611cdb565b5b6001851615611e775780820291505b8081029050611e8585611e37565b9450611e4c565b94509492505050565b5f82611ea45760019050611f5f565b81611eb1575f9050611f5f565b8160018114611ec75760028114611ed157611f00565b6001915050611f5f565b60ff841115611ee357611ee2611cdb565b5b8360020a915084821115611efa57611ef9611cdb565b5b50611f5f565b5060208310610133831016604e8410600b8410161715611f355782820a905083811115611f3057611f2f611cdb565b5b611f5f565b611f428484846001611e43565b92509050818404811115611f5957611f58611cdb565b5b81810290505b9392505050565b5f611f70826119d3565b9150611f7b83611b2a565b9250611fa87fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff8484611e95565b905092915050565b5f611fba826119d3565b9150611fc5836119d3565b9250828202611fd3816119d3565b91508282048414831517611fea57611fe9611cdb565b5b5092915050565b5f6060820190506120045f830186611c26565b6120116020830185611c26565b61201e6040830184611a44565b949350505050565b5f6040820190506120395f830185611c26565b6120466020830184611a44565b9392505050565b5f612057826119d3565b9150612062836119d3565b925082820190508082111561207a57612079611cdb565b5b92915050565b5f6040820190506120935f830185611c26565b6120a06020830184611951565b939250505056fea264697066735822122076e90afdf4b050edeafca4381477d329778ecd983c5b46db8c7a15da5caebb2164736f6c634300081c0033";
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
        readonly inputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "_amount";
            readonly type: "uint256";
        }];
        readonly name: "AmountMustBeGreaterThanZero";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "EpochNotStarted";
        readonly type: "error";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "_allowance";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "_amount";
            readonly type: "uint256";
        }];
        readonly name: "InsufficientAllowance";
        readonly type: "error";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "_balance";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "_amount";
            readonly type: "uint256";
        }];
        readonly name: "InsufficientBalance";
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
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "token";
            readonly type: "address";
        }];
        readonly name: "SafeERC20FailedOperation";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "ThirtyPercentLimitReached";
        readonly type: "error";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "_requested";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "_allowed";
            readonly type: "uint256";
        }];
        readonly name: "WithdrawalLimitExceeded";
        readonly type: "error";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "_address";
            readonly type: "address";
        }];
        readonly name: "ZeroAddress";
        readonly type: "error";
    }, {
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "pauser";
            readonly type: "address";
        }];
        readonly name: "EmergencyPause";
        readonly type: "event";
    }, {
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "unpauser";
            readonly type: "address";
        }];
        readonly name: "EmergencyUnpause";
        readonly type: "event";
    }, {
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: true;
            readonly internalType: "uint256";
            readonly name: "epoch";
            readonly type: "uint256";
        }, {
            readonly indexed: false;
            readonly internalType: "uint256";
            readonly name: "balanceSnapshot";
            readonly type: "uint256";
        }, {
            readonly indexed: false;
            readonly internalType: "uint256";
            readonly name: "startTime";
            readonly type: "uint256";
        }];
        readonly name: "EpochStarted";
        readonly type: "event";
    }, {
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: true;
            readonly internalType: "uint256";
            readonly name: "epoch";
            readonly type: "uint256";
        }, {
            readonly indexed: false;
            readonly internalType: "uint256";
            readonly name: "withdrawnAmount";
            readonly type: "uint256";
        }, {
            readonly indexed: false;
            readonly internalType: "uint256";
            readonly name: "limit";
            readonly type: "uint256";
        }];
        readonly name: "EpochWithdrawalLimitReached";
        readonly type: "event";
    }, {
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "operator";
            readonly type: "address";
        }];
        readonly name: "PoolOperatorGranted";
        readonly type: "event";
    }, {
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "operator";
            readonly type: "address";
        }];
        readonly name: "PoolOperatorRevoked";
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
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "from";
            readonly type: "address";
        }, {
            readonly indexed: false;
            readonly internalType: "uint256";
            readonly name: "amount";
            readonly type: "uint256";
        }, {
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "operator";
            readonly type: "address";
        }];
        readonly name: "TokensReceived";
        readonly type: "event";
    }, {
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "to";
            readonly type: "address";
        }, {
            readonly indexed: false;
            readonly internalType: "uint256";
            readonly name: "amount";
            readonly type: "uint256";
        }, {
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "operator";
            readonly type: "address";
        }];
        readonly name: "TokensSent";
        readonly type: "event";
    }, {
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "to";
            readonly type: "address";
        }, {
            readonly indexed: false;
            readonly internalType: "uint256";
            readonly name: "amount";
            readonly type: "uint256";
        }];
        readonly name: "Withdraw";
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
        readonly name: "EPOCH_DURATION";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "";
            readonly type: "uint256";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [];
        readonly name: "MAX_WITHDRAWAL_PER_PERIOD";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "";
            readonly type: "uint256";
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
        readonly name: "getEpochInfo";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "epoch";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "startTime";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "timeRemaining";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "withdrawnAmount";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "withdrawalLimit";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "currentBalance";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint8";
            readonly name: "tokenDecimals";
            readonly type: "uint8";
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
        readonly inputs: readonly [];
        readonly name: "getWithdrawalLimit";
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
            readonly name: "_operator";
            readonly type: "address";
        }];
        readonly name: "grantPoolOperatorRole";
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
        readonly inputs: readonly [];
        readonly name: "poolToken";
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
            readonly name: "_from";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "_amount";
            readonly type: "uint256";
        }];
        readonly name: "receiveFrom";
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
            readonly name: "_operator";
            readonly type: "address";
        }];
        readonly name: "revokePoolOperatorRole";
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
            readonly internalType: "address";
            readonly name: "_to";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "_amount";
            readonly type: "uint256";
        }];
        readonly name: "sendTo";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [];
        readonly name: "startNewEpoch";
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
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "_to";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "_amount";
            readonly type: "uint256";
        }];
        readonly name: "withdraw";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }];
    static createInterface(): RadbotPoolInterface;
    attach(address: string | Addressable): RadbotPool;
    static connect(address: string, runner?: ContractRunner | null): RadbotPool;
}
export {};
//# sourceMappingURL=RadbotPool__factory.d.ts.map