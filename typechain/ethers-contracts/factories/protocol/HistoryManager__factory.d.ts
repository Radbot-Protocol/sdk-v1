import type { Addressable } from "ethers";
import { ContractFactory, ContractTransactionResponse } from "ethers";
import type { Signer, AddressLike, ContractDeployTransaction, ContractRunner } from "ethers";
import type { NonPayableOverrides } from "../../common.js";
import type { HistoryManager, HistoryManagerInterface } from "../../protocol/HistoryManager.js";
type HistoryManagerConstructorParams = [signer?: Signer] | ConstructorParameters<typeof ContractFactory>;
export declare class HistoryManager__factory extends ContractFactory {
    constructor(...args: HistoryManagerConstructorParams);
    getDeployTransaction(_owner: AddressLike, overrides?: NonPayableOverrides & {
        from?: string;
    }): Promise<ContractDeployTransaction>;
    deploy(_owner: AddressLike, overrides?: NonPayableOverrides & {
        from?: string;
    }): Promise<HistoryManager & {
        deploymentTransaction(): ContractTransactionResponse;
    }>;
    connect(runner: ContractRunner | null): HistoryManager__factory;
    static readonly bytecode = "0x608060405234801561000f575f5ffd5b50604051612c19380380612c1983398181016040528101906100319190610273565b600180819055505f73ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff160361009d576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b6100af5f5f1b826100b660201b60201c565b505061029e565b5f6100c783836101ab60201b60201c565b6101a15760015f5f8581526020019081526020015f205f015f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f6101000a81548160ff02191690831515021790555061013e61020e60201b60201c565b73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16847f2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d60405160405180910390a4600190506101a5565b5f90505b92915050565b5f5f5f8481526020019081526020015f205f015f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f9054906101000a900460ff16905092915050565b5f33905090565b5f5ffd5b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f61024282610219565b9050919050565b61025281610238565b811461025c575f5ffd5b50565b5f8151905061026d81610249565b92915050565b5f6020828403121561028857610287610215565b5b5f6102958482850161025f565b91505092915050565b61296e806102ab5f395ff3fe608060405234801561000f575f5ffd5b5060043610610114575f3560e01c80636aa0cc78116100a0578063a217fddf1161006f578063a217fddf1461032b578063a21f718814610349578063a43293b414610379578063c7c7b02f146103a9578063d547741f146103c557610114565b80636aa0cc781461027c5780637683e4e0146102ad57806391d14854146102df57806398df24ad1461030f57610114565b8063248a9ca3116100e7578063248a9ca3146101b25780632e4eca2b146101e25780632f2ff15d1461021257806336568abe1461022e57806347d2f74d1461024a57610114565b806301ffc9a71461011857806302768de41461014857806317d2637b1461016657806323ca0cd214610182575b5f5ffd5b610132600480360381019061012d9190611efa565b6103e1565b60405161013f9190611f3f565b60405180910390f35b61015061045a565b60405161015d9190611f70565b60405180910390f35b610180600480360381019061017b9190611fe3565b61047e565b005b61019c60048036038101906101979190611fe3565b6104b9565b6040516101a99190612026565b60405180910390f35b6101cc60048036038101906101c79190612069565b610564565b6040516101d99190611f70565b60405180910390f35b6101fc60048036038101906101f791906120be565b610580565b60405161020991906122d0565b60405180910390f35b61022c600480360381019061022791906122f0565b610868565b005b610248600480360381019061024391906122f0565b61088a565b005b610264600480360381019061025f91906120be565b610905565b60405161027393929190612346565b60405180910390f35b6102966004803603810190610291919061237b565b610b77565b6040516102a49291906123cb565b60405180910390f35b6102c760048036038101906102c29190611fe3565b610e74565b6040516102d6939291906123f9565b60405180910390f35b6102f960048036038101906102f491906122f0565b610f9a565b6040516103069190611f3f565b60405180910390f35b61032960048036038101906103249190612451565b610ffd565b005b6103336113f3565b6040516103409190611f70565b60405180910390f35b610363600480360381019061035e9190611fe3565b6113f9565b6040516103709190612589565b60405180910390f35b610393600480360381019061038e91906120be565b611505565b6040516103a0919061262f565b60405180910390f35b6103c360048036038101906103be9190611fe3565b6116cc565b005b6103df60048036038101906103da91906122f0565b6117c7565b005b5f7f7965db0b000000000000000000000000000000000000000000000000000000007bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916827bffffffffffffffffffffffffffffffffffffffffffffffffffffffff191614806104535750610452826117e9565b5b9050919050565b7fba279271fb7bbf76a6f3df3cc57bf80647fcafdea60ec3383d90f459de74e7c081565b5f5f1b61048a81611852565b6104b47fba279271fb7bbf76a6f3df3cc57bf80647fcafdea60ec3383d90f459de74e7c083611866565b505050565b5f5f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff160361051f576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b60035f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20549050919050565b5f5f5f8381526020019081526020015f20600101549050919050565b60605f73ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff16036105e7576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b6103e8821115610623576040517f2c5211c600000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f60035f8573ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205490505f81036106c7575f67ffffffffffffffff81111561068557610684612648565b5b6040519080825280602002602001820160405280156106be57816020015b6106ab611e1a565b8152602001906001900390816106a35790505b50915050610862565b5f8184116106d557836106d7565b815b90505f81836106e691906126a2565b90508167ffffffffffffffff81111561070257610701612648565b5b60405190808252806020026020018201604052801561073b57816020015b610728611e1a565b8152602001906001900390816107205790505b5093505f5f90505b8281101561085d5760025f8873ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f828461079591906126d5565b81526020019081526020015f206040518060e00160405290815f8201548152602001600182015f9054906101000a900460ff1660058111156107da576107d9612134565b5b60058111156107ec576107eb612134565b5b8152602001600282015481526020016003820154815260200160048201548152602001600582015f9054906101000a900460ff1615151515815260200160068201548152505085828151811061084557610844612708565b5b60200260200101819052508080600101915050610743565b505050505b92915050565b61087182610564565b61087a81611852565b610884838361194f565b50505050565b610892611a38565b73ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff16146108f6576040517f6697b23200000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b6109008282611866565b505050565b5f5f5f5f73ffffffffffffffffffffffffffffffffffffffff168573ffffffffffffffffffffffffffffffffffffffff160361096d576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f60045f8773ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20604051806101000160405290815f820154815260200160018201548152602001600282015481526020016003820154815260200160048201548152602001600582015481526020016006820154815260200160078201548152505090508060200151815f0151610a1b9190612735565b93505f81606001518260400151610a3291906126a2565b90505f81118015610a4257505f86115b15610b6057857fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff610a7391906127a2565b811115610aac576040517f2c5211c600000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b81608001517fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff610adc91906127a2565b811115610b15576040517f2c5211c600000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f670de0b6b3a764000082610b2a91906127a2565b90505f8782610b3991906127d2565b90505f846080015183610b4c91906127d2565b90508082610b5a9190612735565b96505050505b8385610b6c9190612813565b925050509250925092565b60605f5f73ffffffffffffffffffffffffffffffffffffffff168573ffffffffffffffffffffffffffffffffffffffff1603610bdf576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b6103e8831115610c1b576040517f2c5211c600000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b60035f8673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205490505f811480610c695750808410155b15610cc9575f67ffffffffffffffff811115610c8857610c87612648565b5b604051908082528060200260200182016040528015610cc157816020015b610cae611e1a565b815260200190600190039081610ca65790505b509150610e6c565b5f8385610cd691906126d5565b905081811115610ce4578190505b5f8582610cf191906126a2565b90508067ffffffffffffffff811115610d0d57610d0c612648565b5b604051908082528060200260200182016040528015610d4657816020015b610d33611e1a565b815260200190600190039081610d2b5790505b5093505f5f90505b81811015610e685760025f8973ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8289610da091906126d5565b81526020019081526020015f206040518060e00160405290815f8201548152602001600182015f9054906101000a900460ff166005811115610de557610de4612134565b5b6005811115610df757610df6612134565b5b8152602001600282015481526020016003820154815260200160048201548152602001600582015f9054906101000a900460ff16151515158152602001600682015481525050858281518110610e5057610e4f612708565b5b60200260200101819052508080600101915050610d4e565b5050505b935093915050565b5f5f5f5f73ffffffffffffffffffffffffffffffffffffffff168473ffffffffffffffffffffffffffffffffffffffff1603610edc576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f60045f8673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20604051806101000160405290815f82015481526020016001820154815260200160028201548152602001600382015481526020016004820154815260200160058201548152602001600682015481526020016007820154815250509050805f01519350806020015192508284610f909190612735565b9150509193909250565b5f5f5f8481526020019081526020015f205f015f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f9054906101000a900460ff16905092915050565b7fba279271fb7bbf76a6f3df3cc57bf80647fcafdea60ec3383d90f459de74e7c061102781611852565b61102f611a3f565b5f73ffffffffffffffffffffffffffffffffffffffff168773ffffffffffffffffffffffffffffffffffffffff1603611094576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f85036110cd576040517f2c5211c600000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f841180156110db57505f83145b15611111576040517ebfc92100000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f5f600581111561112557611124612134565b5b87600581111561113857611137612134565b5b148061116857506001600581111561115357611152612134565b5b87600581111561116657611165612134565b5b145b80611196575060058081111561118157611180612134565b5b87600581111561119457611193612134565b5b145b806111c55750600460058111156111b0576111af612134565b5b8760058111156111c3576111c2612134565b5b145b90505f6040518060e001604052804281526020018960058111156111ec576111eb612134565b5b815260200188815260200187815260200186815260200183151581526020018581525090505f60035f8b73ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205490508160025f8c73ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8381526020019081526020015f205f820151815f01556020820151816001015f6101000a81548160ff021916908360058111156112d1576112d0612134565b5b021790555060408201518160020155606082015181600301556080820151816004015560a0820151816005015f6101000a81548160ff02191690831515021790555060c0820151816006015590505060035f8b73ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f81548092919061136d90612854565b919050555061137c8a83611a85565b88600581111561138f5761138e612134565b5b8a73ffffffffffffffffffffffffffffffffffffffff167fa541eed0b4952224f69965a42c84c3ac0140f0a3ac2d93629a84ef3317bff4018a866040516113d792919061289b565b60405180910390a35050506113ea611dc0565b50505050505050565b5f5f1b81565b611401611e64565b5f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff1603611466576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b60045f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20604051806101000160405290815f82015481526020016001820154815260200160028201548152602001600382015481526020016004820154815260200160058201548152602001600682015481526020016007820154815250509050919050565b61150d611e1a565b5f73ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff1603611572576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b60035f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205482106115e8576040517f2c5211c600000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b60025f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8381526020019081526020015f206040518060e00160405290815f8201548152602001600182015f9054906101000a900460ff16600581111561166c5761166b612134565b5b600581111561167e5761167d612134565b5b8152602001600282015481526020016003820154815260200160048201548152602001600582015f9054906101000a900460ff16151515158152602001600682015481525050905092915050565b5f5f1b6116d881611852565b5f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff160361173d576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f8273ffffffffffffffffffffffffffffffffffffffff163b0361179857816040517fe08c825c00000000000000000000000000000000000000000000000000000000815260040161178f91906128d1565b60405180910390fd5b6117c27fba279271fb7bbf76a6f3df3cc57bf80647fcafdea60ec3383d90f459de74e7c08361194f565b505050565b6117d082610564565b6117d981611852565b6117e38383611866565b50505050565b5f7f01ffc9a7000000000000000000000000000000000000000000000000000000007bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916827bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916149050919050565b6118638161185e611a38565b611dc9565b50565b5f6118718383610f9a565b15611945575f5f5f8581526020019081526020015f205f015f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f6101000a81548160ff0219169083151502179055506118e2611a38565b73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16847ff6391f5c32d9c69d2a47ea670b442974b53935d1edc7fd64eb21e047a839171b60405160405180910390a460019050611949565b5f90505b92915050565b5f61195a8383610f9a565b611a2e5760015f5f8581526020019081526020015f205f015f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f6101000a81548160ff0219169083151502179055506119cb611a38565b73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16847f2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d60405160405180910390a460019050611a32565b5f90505b92915050565b5f33905090565b600260015403611a7b576040517f3ee5aeb500000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b6002600181905550565b5f60045f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f2090508160a0015115611af1578160400151815f015f828254611ae591906126d5565b92505081905550611b10565b8160400151816001015f828254611b0891906126d5565b925050819055505b60026005811115611b2457611b23612134565b5b82602001516005811115611b3b57611b3a612134565b5b03611c2b575f826060015103611b7d576040517f2c5211c600000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f82608001518360600151611b9291906127d2565b82600401548360020154611ba691906127d2565b611bb091906126d5565b90508260600151826002015f828254611bc991906126d5565b925050819055505f826002015403611c0d576040517f23d359a300000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b816002015481611c1d91906127a2565b826004018190555050611d43565b60046005811115611c3f57611c3e612134565b5b82602001516005811115611c5657611c55612134565b5b03611d42575f826060015103611c98576040517f2c5211c600000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f82608001518360600151611cad91906127d2565b82600501548360030154611cc191906127d2565b611ccb91906126d5565b90508260600151826003015f828254611ce491906126d5565b925050819055505f826003015403611d28576040517f23d359a300000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b816003015481611d3891906127a2565b8260050181905550505b5b8060010154815f0154611d569190612735565b81600601819055504281600701819055508273ffffffffffffffffffffffffffffffffffffffff167f2c61e3231e6f42317b95ceb652581116d60872ed0768e803e5b5b8d4cbc07e1e826006015442604051611db39291906128ea565b60405180910390a2505050565b60018081905550565b611dd38282610f9a565b611e165780826040517fe2517d3f000000000000000000000000000000000000000000000000000000008152600401611e0d929190612911565b60405180910390fd5b5050565b6040518060e001604052805f81526020015f6005811115611e3e57611e3d612134565b5b81526020015f81526020015f81526020015f81526020015f151581526020015f81525090565b6040518061010001604052805f81526020015f81526020015f81526020015f81526020015f81526020015f81526020015f81526020015f81525090565b5f5ffd5b5f7fffffffff0000000000000000000000000000000000000000000000000000000082169050919050565b611ed981611ea5565b8114611ee3575f5ffd5b50565b5f81359050611ef481611ed0565b92915050565b5f60208284031215611f0f57611f0e611ea1565b5b5f611f1c84828501611ee6565b91505092915050565b5f8115159050919050565b611f3981611f25565b82525050565b5f602082019050611f525f830184611f30565b92915050565b5f819050919050565b611f6a81611f58565b82525050565b5f602082019050611f835f830184611f61565b92915050565b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f611fb282611f89565b9050919050565b611fc281611fa8565b8114611fcc575f5ffd5b50565b5f81359050611fdd81611fb9565b92915050565b5f60208284031215611ff857611ff7611ea1565b5b5f61200584828501611fcf565b91505092915050565b5f819050919050565b6120208161200e565b82525050565b5f6020820190506120395f830184612017565b92915050565b61204881611f58565b8114612052575f5ffd5b50565b5f813590506120638161203f565b92915050565b5f6020828403121561207e5761207d611ea1565b5b5f61208b84828501612055565b91505092915050565b61209d8161200e565b81146120a7575f5ffd5b50565b5f813590506120b881612094565b92915050565b5f5f604083850312156120d4576120d3611ea1565b5b5f6120e185828601611fcf565b92505060206120f2858286016120aa565b9150509250929050565b5f81519050919050565b5f82825260208201905092915050565b5f819050602082019050919050565b61212e8161200e565b82525050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52602160045260245ffd5b6006811061217257612171612134565b5b50565b5f81905061218282612161565b919050565b5f61219182612175565b9050919050565b6121a181612187565b82525050565b6121b081611f25565b82525050565b6121bf81611f58565b82525050565b60e082015f8201516121d95f850182612125565b5060208201516121ec6020850182612198565b5060408201516121ff6040850182612125565b5060608201516122126060850182612125565b5060808201516122256080850182612125565b5060a082015161223860a08501826121a7565b5060c082015161224b60c08501826121b6565b50505050565b5f61225c83836121c5565b60e08301905092915050565b5f602082019050919050565b5f61227e826120fc565b6122888185612106565b935061229383612116565b805f5b838110156122c35781516122aa8882612251565b97506122b583612268565b925050600181019050612296565b5085935050505092915050565b5f6020820190508181035f8301526122e88184612274565b905092915050565b5f5f6040838503121561230657612305611ea1565b5b5f61231385828601612055565b925050602061232485828601611fcf565b9150509250929050565b5f819050919050565b6123408161232e565b82525050565b5f6060820190506123595f830186612337565b6123666020830185612337565b6123736040830184612337565b949350505050565b5f5f5f6060848603121561239257612391611ea1565b5b5f61239f86828701611fcf565b93505060206123b0868287016120aa565b92505060406123c1868287016120aa565b9150509250925092565b5f6040820190508181035f8301526123e38185612274565b90506123f26020830184612017565b9392505050565b5f60608201905061240c5f830186612017565b6124196020830185612017565b6124266040830184612337565b949350505050565b6006811061243a575f5ffd5b50565b5f8135905061244b8161242e565b92915050565b5f5f5f5f5f5f60c0878903121561246b5761246a611ea1565b5b5f61247889828a01611fcf565b965050602061248989828a0161243d565b955050604061249a89828a016120aa565b94505060606124ab89828a016120aa565b93505060806124bc89828a016120aa565b92505060a06124cd89828a01612055565b9150509295509295509295565b6124e38161232e565b82525050565b61010082015f8201516124fe5f850182612125565b5060208201516125116020850182612125565b5060408201516125246040850182612125565b5060608201516125376060850182612125565b50608082015161254a6080850182612125565b5060a082015161255d60a0850182612125565b5060c082015161257060c08501826124da565b5060e082015161258360e0850182612125565b50505050565b5f6101008201905061259d5f8301846124e9565b92915050565b60e082015f8201516125b75f850182612125565b5060208201516125ca6020850182612198565b5060408201516125dd6040850182612125565b5060608201516125f06060850182612125565b5060808201516126036080850182612125565b5060a082015161261660a08501826121a7565b5060c082015161262960c08501826121b6565b50505050565b5f60e0820190506126425f8301846125a3565b92915050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52604160045260245ffd5b7f4e487b71000000000000000000000000000000000000000000000000000000005f52601160045260245ffd5b5f6126ac8261200e565b91506126b78361200e565b92508282039050818111156126cf576126ce612675565b5b92915050565b5f6126df8261200e565b91506126ea8361200e565b925082820190508082111561270257612701612675565b5b92915050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52603260045260245ffd5b5f61273f8261232e565b915061274a8361232e565b925082820390508181125f8412168282135f85121516171561276f5761276e612675565b5b92915050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52601260045260245ffd5b5f6127ac8261200e565b91506127b78361200e565b9250826127c7576127c6612775565b5b828204905092915050565b5f6127dc8261200e565b91506127e78361200e565b92508282026127f58161200e565b9150828204841483151761280c5761280b612675565b5b5092915050565b5f61281d8261232e565b91506128288361232e565b92508282019050828112155f8312168382125f84121516171561284e5761284d612675565b5b92915050565b5f61285e8261200e565b91507fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff82036128905761288f612675565b5b600182019050919050565b5f6040820190506128ae5f830185612017565b6128bb6020830184611f30565b9392505050565b6128cb81611fa8565b82525050565b5f6020820190506128e45f8301846128c2565b92915050565b5f6040820190506128fd5f830185612337565b61290a6020830184612017565b9392505050565b5f6040820190506129245f8301856128c2565b6129316020830184611f61565b939250505056fea26469706673582212206684938fa5cb09e31901fbb23612df1ec72108ff9eaf2265f9b2903413893f9d64736f6c634300081c0033";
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
        readonly name: "DivisionByZero";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "InvalidAmount";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "InvalidPrice";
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
        readonly name: "ZeroAddress";
        readonly type: "error";
    }, {
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "user";
            readonly type: "address";
        }, {
            readonly indexed: true;
            readonly internalType: "enum IHistoryManager.TransactionType";
            readonly name: "transactionType";
            readonly type: "uint8";
        }, {
            readonly indexed: false;
            readonly internalType: "uint256";
            readonly name: "usdcAmount";
            readonly type: "uint256";
        }, {
            readonly indexed: false;
            readonly internalType: "bool";
            readonly name: "isEarning";
            readonly type: "bool";
        }];
        readonly name: "FinancialEntryAdded";
        readonly type: "event";
    }, {
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "user";
            readonly type: "address";
        }, {
            readonly indexed: false;
            readonly internalType: "int256";
            readonly name: "netProfit";
            readonly type: "int256";
        }, {
            readonly indexed: false;
            readonly internalType: "uint256";
            readonly name: "timestamp";
            readonly type: "uint256";
        }];
        readonly name: "ProfitCalculated";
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
            readonly name: "_currentSharePrice";
            readonly type: "uint256";
        }];
        readonly name: "calculateUserProfit";
        readonly outputs: readonly [{
            readonly internalType: "int256";
            readonly name: "realizedProfit";
            readonly type: "int256";
        }, {
            readonly internalType: "int256";
            readonly name: "unrealizedProfit";
            readonly type: "int256";
        }, {
            readonly internalType: "int256";
            readonly name: "totalProfit";
            readonly type: "int256";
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
            readonly name: "_count";
            readonly type: "uint256";
        }];
        readonly name: "getRecentTransactions";
        readonly outputs: readonly [{
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "timestamp";
                readonly type: "uint256";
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
                readonly internalType: "bool";
                readonly name: "isEarning";
                readonly type: "bool";
            }, {
                readonly internalType: "bytes32";
                readonly name: "details";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct IHistoryManager.FinancialEntry[]";
            readonly name: "history";
            readonly type: "tuple[]";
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
        }, {
            readonly internalType: "uint256";
            readonly name: "_transactionIndex";
            readonly type: "uint256";
        }];
        readonly name: "getTransaction";
        readonly outputs: readonly [{
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "timestamp";
                readonly type: "uint256";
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
                readonly internalType: "bool";
                readonly name: "isEarning";
                readonly type: "bool";
            }, {
                readonly internalType: "bytes32";
                readonly name: "details";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct IHistoryManager.FinancialEntry";
            readonly name: "entry";
            readonly type: "tuple";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "_user";
            readonly type: "address";
        }];
        readonly name: "getTransactionCount";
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
        readonly name: "getUserCashFlow";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "totalEarnings";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "totalSpending";
            readonly type: "uint256";
        }, {
            readonly internalType: "int256";
            readonly name: "netCashFlow";
            readonly type: "int256";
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
        readonly name: "getUserFinancialHistory";
        readonly outputs: readonly [{
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "timestamp";
                readonly type: "uint256";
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
                readonly internalType: "bool";
                readonly name: "isEarning";
                readonly type: "bool";
            }, {
                readonly internalType: "bytes32";
                readonly name: "details";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct IHistoryManager.FinancialEntry[]";
            readonly name: "history";
            readonly type: "tuple[]";
        }, {
            readonly internalType: "uint256";
            readonly name: "totalCount";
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
        readonly name: "getUserFinancialSummary";
        readonly outputs: readonly [{
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "totalEarnings";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "totalSpending";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "totalSharesBought";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "totalSharesRedeemed";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "avgBuyPrice";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "avgSellPrice";
                readonly type: "uint256";
            }, {
                readonly internalType: "int256";
                readonly name: "netProfit";
                readonly type: "int256";
            }, {
                readonly internalType: "uint256";
                readonly name: "lastUpdateTime";
                readonly type: "uint256";
            }];
            readonly internalType: "struct IUserFinancialSummary.UserFinancialSummary";
            readonly name: "summary";
            readonly type: "tuple";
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
            readonly name: "_user";
            readonly type: "address";
        }, {
            readonly internalType: "enum IHistoryManager.TransactionType";
            readonly name: "_transactionType";
            readonly type: "uint8";
        }, {
            readonly internalType: "uint256";
            readonly name: "_usdcAmount";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "_shareAmount";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "_sharePrice";
            readonly type: "uint256";
        }, {
            readonly internalType: "bytes32";
            readonly name: "_details";
            readonly type: "bytes32";
        }];
        readonly name: "recordTransaction";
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
    static createInterface(): HistoryManagerInterface;
    attach(address: string | Addressable): HistoryManager;
    static connect(address: string, runner?: ContractRunner | null): HistoryManager;
}
export {};
//# sourceMappingURL=HistoryManager__factory.d.ts.map