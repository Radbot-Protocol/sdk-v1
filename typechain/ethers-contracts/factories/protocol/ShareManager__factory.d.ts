import type { Addressable } from "ethers";
import { ContractFactory, ContractTransactionResponse } from "ethers";
import type { Signer, AddressLike, ContractDeployTransaction, ContractRunner } from "ethers";
import type { NonPayableOverrides } from "../../common.js";
import type { ShareManager, ShareManagerInterface } from "../../protocol/ShareManager.js";
type ShareManagerConstructorParams = [signer?: Signer] | ConstructorParameters<typeof ContractFactory>;
export declare class ShareManager__factory extends ContractFactory {
    constructor(...args: ShareManagerConstructorParams);
    getDeployTransaction(_owner: AddressLike, overrides?: NonPayableOverrides & {
        from?: string;
    }): Promise<ContractDeployTransaction>;
    deploy(_owner: AddressLike, overrides?: NonPayableOverrides & {
        from?: string;
    }): Promise<ShareManager & {
        deploymentTransaction(): ContractTransactionResponse;
    }>;
    connect(runner: ContractRunner | null): ShareManager__factory;
    static readonly bytecode = "0x608060405234801561000f575f5ffd5b50604051612d3c380380612d3c83398181016040528101906100319190610217565b6001808190555061004a5f5f1b8261005a60201b60201c565b5061025860028190555050610242565b5f61006b838361014f60201b60201c565b6101455760015f5f8581526020019081526020015f205f015f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f6101000a81548160ff0219169083151502179055506100e26101b260201b60201c565b73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16847f2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d60405160405180910390a460019050610149565b5f90505b92915050565b5f5f5f8481526020019081526020015f205f015f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f9054906101000a900460ff16905092915050565b5f33905090565b5f5ffd5b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f6101e6826101bd565b9050919050565b6101f6816101dc565b8114610200575f5ffd5b50565b5f81519050610211816101ed565b92915050565b5f6020828403121561022c5761022b6101b9565b5b5f61023984828501610203565b91505092915050565b612aed8061024f5f395ff3fe608060405234801561000f575f5ffd5b50600436106101a7575f3560e01c806360342564116100f757806391d1485411610095578063b51821f61161006f578063b51821f614610554578063c7c7b02f14610584578063d547741f146105a0578063e369a7bf146105bc576101a7565b806391d14854146104e85780639f495f0b14610518578063a217fddf14610536576101a7565b806371dac329116100d157806371dac3291461043b57806378c8bea41461046b5780637ac2a5201461049b5780638a9b128a146104cc576101a7565b806360342564146103bd5780636454f775146103ed57806366834d661461041d576101a7565b806323a2485811610164578063333af78a1161013e578063333af78a1461032257806336568abe1461035357806348c288891461036f5780635659b01a1461039f576101a7565b806323a24858146102a6578063248a9ca3146102d65780632f2ff15d14610306576101a7565b806301ffc9a7146101ab57806302032c62146101db57806302768de41461020b5780630a8cc0891461022957806317d2637b1461025a5780632376e89914610276575b5f5ffd5b6101c560048036038101906101c09190612432565b6105ec565b6040516101d29190612477565b60405180910390f35b6101f560048036038101906101f0919061251d565b610665565b60405161020291906125df565b60405180910390f35b610213610839565b6040516102209190612610565b60405180910390f35b610243600480360381019061023e9190612629565b61085d565b604051610251929190612796565b60405180910390f35b610274600480360381019061026f91906127c4565b610b1f565b005b610290600480360381019061028b91906127c4565b610b5a565b60405161029d91906127ef565b60405180910390f35b6102c060048036038101906102bb91906127c4565b610ba0565b6040516102cd9190612808565b60405180910390f35b6102f060048036038101906102eb9190612852565b610dc6565b6040516102fd9190612610565b60405180910390f35b610320600480360381019061031b919061287d565b610de2565b005b61033c60048036038101906103379190612629565b610e04565b60405161034a929190612796565b60405180910390f35b61036d6004803603810190610368919061287d565b6110dc565b005b610389600480360381019061038491906127c4565b611157565b60405161039691906127ef565b60405180910390f35b6103a7611202565b6040516103b491906127ef565b60405180910390f35b6103d760048036038101906103d291906127c4565b611208565b6040516103e491906127ef565b60405180910390f35b610407600480360381019061040291906127c4565b61121d565b60405161041491906127ef565b60405180910390f35b610425611232565b60405161043291906127ef565b60405180910390f35b61045560048036038101906104509190612629565b61123b565b60405161046291906127ef565b60405180910390f35b6104856004803603810190610480919061251d565b611697565b60405161049291906125df565b60405180910390f35b6104b560048036038101906104b0919061251d565b61181a565b6040516104c39291906128bb565b60405180910390f35b6104e660048036038101906104e191906128e2565b611b1c565b005b61050260048036038101906104fd919061287d565b611b43565b60405161050f9190612477565b60405180910390f35b610520611ba6565b60405161052d91906127ef565b60405180910390f35b61053e611baf565b60405161054b9190612610565b60405180910390f35b61056e6004803603810190610569919061251d565b611bb5565b60405161057b9190612477565b60405180910390f35b61059e600480360381019061059991906127c4565b611cc6565b005b6105ba60048036038101906105b5919061287d565b611dc1565b005b6105d660048036038101906105d191906127c4565b611de3565b6040516105e391906127ef565b60405180910390f35b5f7f7965db0b000000000000000000000000000000000000000000000000000000007bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916827bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916148061065e575061065d82611e29565b5b9050919050565b61066d6123ad565b5f73ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff16036106d2576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b60075f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20548210610748576040517ffc3375d700000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f60065f8573ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8481526020019081526020015f2054905060035f8573ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8281526020019081526020015f206040518060a00160405290815f8201548152602001600182015481526020016002820154815260200160038201548152602001600482015f9054906101000a900460ff16151515158152505091505092915050565b7fba279271fb7bbf76a6f3df3cc57bf80647fcafdea60ec3383d90f459de74e7c081565b60605f5f73ffffffffffffffffffffffffffffffffffffffff168573ffffffffffffffffffffffffffffffffffffffff16036108c5576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b6064831115610900576040517fe55fb50900000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b60055f8673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205490505f81148061094e5750808410155b156109ae575f67ffffffffffffffff81111561096d5761096c61290d565b5b6040519080825280602002602001820160405280156109a657816020015b6109936123ad565b81526020019060019003908161098b5790505b509150610b17565b5f83856109bb9190612967565b90505f8414806109ca57508181115b156109d3578190505b5f85826109e0919061299a565b90508067ffffffffffffffff8111156109fc576109fb61290d565b5b604051908082528060200260200182016040528015610a3557816020015b610a226123ad565b815260200190600190039081610a1a5790505b5093505f5f90505b81811015610b135760035f8973ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8289610a8f9190612967565b81526020019081526020015f206040518060a00160405290815f8201548152602001600182015481526020016002820154815260200160038201548152602001600482015f9054906101000a900460ff161515151581525050858281518110610afb57610afa6129cd565b5b60200260200101819052508080600101915050610a3d565b5050505b935093915050565b5f5f1b610b2b81611e92565b610b557fba279271fb7bbf76a6f3df3cc57bf80647fcafdea60ec3383d90f459de74e7c083611ea6565b505050565b5f60055f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20549050919050565b60605f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff1603610c07576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f60075f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205490508067ffffffffffffffff811115610c6257610c6161290d565b5b604051908082528060200260200182016040528015610c9b57816020015b610c886123ad565b815260200190600190039081610c805790505b5091505f5f90505b81811015610dbf575f60065f8673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8381526020019081526020015f2054905060035f8673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8281526020019081526020015f206040518060a00160405290815f8201548152602001600182015481526020016002820154815260200160038201548152602001600482015f9054906101000a900460ff161515151581525050848381518110610da657610da56129cd565b5b6020026020010181905250508080600101915050610ca3565b5050919050565b5f5f5f8381526020019081526020015f20600101549050919050565b610deb82610dc6565b610df481611e92565b610dfe8383611f8f565b50505050565b60605f5f73ffffffffffffffffffffffffffffffffffffffff168573ffffffffffffffffffffffffffffffffffffffff1603610e6c576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b60075f8673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205490505f811480610eba5750808410155b15610f1a575f67ffffffffffffffff811115610ed957610ed861290d565b5b604051908082528060200260200182016040528015610f1257816020015b610eff6123ad565b815260200190600190039081610ef75790505b5091506110d4565b5f8385610f279190612967565b90505f841480610f3657508181115b15610f3f578190505b5f8582610f4c919061299a565b90508067ffffffffffffffff811115610f6857610f6761290d565b5b604051908082528060200260200182016040528015610fa157816020015b610f8e6123ad565b815260200190600190039081610f865790505b5093505f5f90505b818110156110d0575f60065f8a73ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f838a610ffc9190612967565b81526020019081526020015f2054905060035f8a73ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8281526020019081526020015f206040518060a00160405290815f8201548152602001600182015481526020016002820154815260200160038201548152602001600482015f9054906101000a900460ff1615151515815250508683815181106110b7576110b66129cd565b5b6020026020010181905250508080600101915050610fa9565b5050505b935093915050565b6110e4612078565b73ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff1614611148576040517f6697b23200000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b6111528282611ea6565b505050565b5f5f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16036111bd576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b60075f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20549050919050565b60025481565b6004602052805f5260405f205f915090505481565b6005602052805f5260405f205f915090505481565b5f600254905090565b5f7fba279271fb7bbf76a6f3df3cc57bf80647fcafdea60ec3383d90f459de74e7c061126681611e92565b61126e61207f565b5f73ffffffffffffffffffffffffffffffffffffffff168573ffffffffffffffffffffffffffffffffffffffff16036112d3576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f840361130c576040517f2c5211c600000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f8303611344576040517ebfc92100000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b60055f8673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205491506040518060a001604052804281526020015f81526020018581526020018481526020015f151581525060035f8773ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8481526020019081526020015f205f820151815f01556020820151816001015560408201518160020155606082015181600301556080820151816004015f6101000a81548160ff0219169083151502179055509050508360045f8773ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f82825461148d9190612967565b925050819055508360095f8282546114a59190612967565b92505081905550600160055f8773ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8282546114f99190612967565b925050819055505f60075f8773ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205490508260065f8873ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8381526020019081526020015f20819055508060085f8873ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8581526020019081526020015f208190555060075f8773ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f815480929190611630906129fa565b9190505550828673ffffffffffffffffffffffffffffffffffffffff167f12dcafa9348509c97eff2b8dbe206a71d1f27bc60d81cf9fa9b3fff9c4a30d41878760405161167e9291906128bb565b60405180910390a35061168f6120c5565b509392505050565b61169f6123ad565b5f73ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff1603611704576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b60055f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f2054821061177a576040517ffc3375d700000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b60035f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8381526020019081526020015f206040518060a00160405290815f8201548152602001600182015481526020016002820154815260200160038201548152602001600482015f9054906101000a900460ff161515151581525050905092915050565b5f5f7fba279271fb7bbf76a6f3df3cc57bf80647fcafdea60ec3383d90f459de74e7c061184681611e92565b61184e61207f565b5f73ffffffffffffffffffffffffffffffffffffffff168573ffffffffffffffffffffffffffffffffffffffff16036118b3576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b60055f8673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20548410611929576040517ffc3375d700000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f60035f8773ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8681526020019081526020015f209050806004015f9054906101000a900460ff16156119c0576040517f2c45cb1c00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b600254815f01546119d19190612967565b421015611a0a576040517f237db72600000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b6001816004015f6101000a81548160ff021916908315150217905550428160010181905550806002015460045f8873ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f828254611a7f919061299a565b92505081905550806002015460095f828254611a9b919061299a565b92505081905550611aac86866120ce565b8060020154935080600301549250848673ffffffffffffffffffffffffffffffffffffffff167f794140bc457b57d5f1a42d9c28465ac44d512089d2e89fc8ea6e5a0aa8bb97b98686604051611b039291906128bb565b60405180910390a350611b146120c5565b509250929050565b5f5f1b611b2881611e92565b611b3061207f565b81600281905550611b3f6120c5565b5050565b5f5f5f8481526020019081526020015f205f015f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f9054906101000a900460ff16905092915050565b5f600954905090565b5f5f1b81565b5f5f73ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff161480611c2d575060055f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20548210155b15611c3a575f9050611cc0565b5f60035f8573ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8481526020019081526020015f209050806004015f9054906101000a900460ff1615611ca8575f915050611cc0565b600254815f0154611cb99190612967565b4210159150505b92915050565b5f5f1b611cd281611e92565b5f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff1603611d37576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f8273ffffffffffffffffffffffffffffffffffffffff163b03611d9257816040517fe08c825c000000000000000000000000000000000000000000000000000000008152600401611d899190612a50565b60405180910390fd5b611dbc7fba279271fb7bbf76a6f3df3cc57bf80647fcafdea60ec3383d90f459de74e7c083611f8f565b505050565b611dca82610dc6565b611dd381611e92565b611ddd8383611ea6565b50505050565b5f60045f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20549050919050565b5f7f01ffc9a7000000000000000000000000000000000000000000000000000000007bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916827bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916149050919050565b611ea381611e9e612078565b61235c565b50565b5f611eb18383611b43565b15611f85575f5f5f8581526020019081526020015f205f015f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f6101000a81548160ff021916908315150217905550611f22612078565b73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16847ff6391f5c32d9c69d2a47ea670b442974b53935d1edc7fd64eb21e047a839171b60405160405180910390a460019050611f89565b5f90505b92915050565b5f611f9a8383611b43565b61206e5760015f5f8581526020019081526020015f205f015f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f6101000a81548160ff02191690831515021790555061200b612078565b73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16847f2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d60405160405180910390a460019050612072565b5f90505b92915050565b5f33905090565b6002600154036120bb576040517f3ee5aeb500000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b6002600181905550565b60018081905550565b5f60085f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8381526020019081526020015f205490505f600160075f8673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f2054612169919061299a565b9050808214612266575f60065f8673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8381526020019081526020015f205490508060065f8773ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8581526020019081526020015f20819055508260085f8773ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8381526020019081526020015f2081905550505b60065f8573ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8281526020019081526020015f205f905560085f8573ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8481526020019081526020015f205f905560075f8573ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f81548092919061235190612a69565b919050555050505050565b6123668282611b43565b6123a95780826040517fe2517d3f0000000000000000000000000000000000000000000000000000000081526004016123a0929190612a90565b60405180910390fd5b5050565b6040518060a001604052805f81526020015f81526020015f81526020015f81526020015f151581525090565b5f5ffd5b5f7fffffffff0000000000000000000000000000000000000000000000000000000082169050919050565b612411816123dd565b811461241b575f5ffd5b50565b5f8135905061242c81612408565b92915050565b5f60208284031215612447576124466123d9565b5b5f6124548482850161241e565b91505092915050565b5f8115159050919050565b6124718161245d565b82525050565b5f60208201905061248a5f830184612468565b92915050565b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f6124b982612490565b9050919050565b6124c9816124af565b81146124d3575f5ffd5b50565b5f813590506124e4816124c0565b92915050565b5f819050919050565b6124fc816124ea565b8114612506575f5ffd5b50565b5f81359050612517816124f3565b92915050565b5f5f60408385031215612533576125326123d9565b5b5f612540858286016124d6565b925050602061255185828601612509565b9150509250929050565b612564816124ea565b82525050565b6125738161245d565b82525050565b60a082015f82015161258d5f85018261255b565b5060208201516125a0602085018261255b565b5060408201516125b3604085018261255b565b5060608201516125c6606085018261255b565b5060808201516125d9608085018261256a565b50505050565b5f60a0820190506125f25f830184612579565b92915050565b5f819050919050565b61260a816125f8565b82525050565b5f6020820190506126235f830184612601565b92915050565b5f5f5f606084860312156126405761263f6123d9565b5b5f61264d868287016124d6565b935050602061265e86828701612509565b925050604061266f86828701612509565b9150509250925092565b5f81519050919050565b5f82825260208201905092915050565b5f819050602082019050919050565b60a082015f8201516126b65f85018261255b565b5060208201516126c9602085018261255b565b5060408201516126dc604085018261255b565b5060608201516126ef606085018261255b565b506080820151612702608085018261256a565b50505050565b5f61271383836126a2565b60a08301905092915050565b5f602082019050919050565b5f61273582612679565b61273f8185612683565b935061274a83612693565b805f5b8381101561277a5781516127618882612708565b975061276c8361271f565b92505060018101905061274d565b5085935050505092915050565b612790816124ea565b82525050565b5f6040820190508181035f8301526127ae818561272b565b90506127bd6020830184612787565b9392505050565b5f602082840312156127d9576127d86123d9565b5b5f6127e6848285016124d6565b91505092915050565b5f6020820190506128025f830184612787565b92915050565b5f6020820190508181035f830152612820818461272b565b905092915050565b612831816125f8565b811461283b575f5ffd5b50565b5f8135905061284c81612828565b92915050565b5f60208284031215612867576128666123d9565b5b5f6128748482850161283e565b91505092915050565b5f5f60408385031215612893576128926123d9565b5b5f6128a08582860161283e565b92505060206128b1858286016124d6565b9150509250929050565b5f6040820190506128ce5f830185612787565b6128db6020830184612787565b9392505050565b5f602082840312156128f7576128f66123d9565b5b5f61290484828501612509565b91505092915050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52604160045260245ffd5b7f4e487b71000000000000000000000000000000000000000000000000000000005f52601160045260245ffd5b5f612971826124ea565b915061297c836124ea565b92508282019050808211156129945761299361293a565b5b92915050565b5f6129a4826124ea565b91506129af836124ea565b92508282039050818111156129c7576129c661293a565b5b92915050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52603260045260245ffd5b5f612a04826124ea565b91507fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff8203612a3657612a3561293a565b5b600182019050919050565b612a4a816124af565b82525050565b5f602082019050612a635f830184612a41565b92915050565b5f612a73826124ea565b91505f8203612a8557612a8461293a565b5b600182039050919050565b5f604082019050612aa35f830185612a41565b612ab06020830184612601565b939250505056fea264697066735822122047d62d920c4e70c784d4edf8d06d284005ec215b2ba0629974ffa2bebafa059064736f6c634300081c0033";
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
        readonly name: "InvalidAmount";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "InvalidLimit";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "InvalidOffset";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "InvalidPrice";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "InvalidShareId";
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
        readonly name: "ShareAlreadyRedeemed";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "ShareRedemptionDelayNotSet";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "ShareRedemptionTooEarly";
        readonly type: "error";
    }, {
        readonly inputs: readonly [];
        readonly name: "ZeroAddress";
        readonly type: "error";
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
            readonly name: "user";
            readonly type: "address";
        }, {
            readonly indexed: true;
            readonly internalType: "uint256";
            readonly name: "shareId";
            readonly type: "uint256";
        }, {
            readonly indexed: false;
            readonly internalType: "uint256";
            readonly name: "shareAmount";
            readonly type: "uint256";
        }, {
            readonly indexed: false;
            readonly internalType: "uint256";
            readonly name: "sharePrice";
            readonly type: "uint256";
        }];
        readonly name: "ShareCreated";
        readonly type: "event";
    }, {
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "user";
            readonly type: "address";
        }, {
            readonly indexed: true;
            readonly internalType: "uint256";
            readonly name: "shareId";
            readonly type: "uint256";
        }, {
            readonly indexed: false;
            readonly internalType: "uint256";
            readonly name: "shareAmount";
            readonly type: "uint256";
        }, {
            readonly indexed: false;
            readonly internalType: "uint256";
            readonly name: "sharePrice";
            readonly type: "uint256";
        }];
        readonly name: "ShareRedeemed";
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
            readonly name: "_shareId";
            readonly type: "uint256";
        }];
        readonly name: "canRedeemShare";
        readonly outputs: readonly [{
            readonly internalType: "bool";
            readonly name: "canRedeem";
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
            readonly internalType: "uint256";
            readonly name: "_shareAmount";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "_sharePrice";
            readonly type: "uint256";
        }];
        readonly name: "createShare";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "shareId";
            readonly type: "uint256";
        }];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "_user";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "_activeIndex";
            readonly type: "uint256";
        }];
        readonly name: "getActiveShareByIndex";
        readonly outputs: readonly [{
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "boughtAt";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "redeemedAt";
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
                readonly name: "redeemed";
                readonly type: "bool";
            }];
            readonly internalType: "struct IShare.Share";
            readonly name: "share";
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
        readonly name: "getAllUserActiveShares";
        readonly outputs: readonly [{
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "boughtAt";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "redeemedAt";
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
                readonly name: "redeemed";
                readonly type: "bool";
            }];
            readonly internalType: "struct IShare.Share[]";
            readonly name: "activeShares";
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
        readonly inputs: readonly [];
        readonly name: "getShareRedemptionDelay";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "delay";
            readonly type: "uint256";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [];
        readonly name: "getTotalActiveShares";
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
        readonly name: "getUserActiveShares";
        readonly outputs: readonly [{
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "boughtAt";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "redeemedAt";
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
                readonly name: "redeemed";
                readonly type: "bool";
            }];
            readonly internalType: "struct IShare.Share[]";
            readonly name: "activeShares";
            readonly type: "tuple[]";
        }, {
            readonly internalType: "uint256";
            readonly name: "totalActiveCount";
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
        readonly name: "getUserActiveSharesCount";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "activeCount";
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
            readonly name: "_shareId";
            readonly type: "uint256";
        }];
        readonly name: "getUserShare";
        readonly outputs: readonly [{
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "boughtAt";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "redeemedAt";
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
                readonly name: "redeemed";
                readonly type: "bool";
            }];
            readonly internalType: "struct IShare.Share";
            readonly name: "share";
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
        readonly name: "getUserShareCount";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "shareCount";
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
        readonly name: "getUserShares";
        readonly outputs: readonly [{
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "boughtAt";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "redeemedAt";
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
                readonly name: "redeemed";
                readonly type: "bool";
            }];
            readonly internalType: "struct IShare.Share[]";
            readonly name: "shares";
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
        readonly name: "getUserTotalActiveShares";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "activeShares";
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
            readonly internalType: "uint256";
            readonly name: "_shareId";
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
        readonly inputs: readonly [];
        readonly name: "shareRedemptionDelay";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "";
            readonly type: "uint256";
        }];
        readonly stateMutability: "view";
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
            readonly internalType: "uint256";
            readonly name: "_newDelay";
            readonly type: "uint256";
        }];
        readonly name: "updateShareRedemptionDelay";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "";
            readonly type: "address";
        }];
        readonly name: "userShareCount";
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
            readonly name: "";
            readonly type: "address";
        }];
        readonly name: "userTotalActiveShares";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "";
            readonly type: "uint256";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }];
    static createInterface(): ShareManagerInterface;
    attach(address: string | Addressable): ShareManager;
    static connect(address: string, runner?: ContractRunner | null): ShareManager;
}
export {};
//# sourceMappingURL=ShareManager__factory.d.ts.map