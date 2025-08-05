import type { Addressable } from "ethers";
import { ContractFactory, ContractTransactionResponse } from "ethers";
import type { Signer, AddressLike, ContractDeployTransaction, ContractRunner } from "ethers";
import type { NonPayableOverrides } from "../../common.js";
import type { TreasuryVault, TreasuryVaultInterface } from "../../protocol/TreasuryVault.js";
type TreasuryVaultConstructorParams = [signer?: Signer] | ConstructorParameters<typeof ContractFactory>;
export declare class TreasuryVault__factory extends ContractFactory {
    constructor(...args: TreasuryVaultConstructorParams);
    getDeployTransaction(_owner: AddressLike, _token: AddressLike, overrides?: NonPayableOverrides & {
        from?: string;
    }): Promise<ContractDeployTransaction>;
    deploy(_owner: AddressLike, _token: AddressLike, overrides?: NonPayableOverrides & {
        from?: string;
    }): Promise<TreasuryVault & {
        deploymentTransaction(): ContractTransactionResponse;
    }>;
    connect(runner: ContractRunner | null): TreasuryVault__factory;
    static readonly bytecode = "0x60a060405234801561000f575f5ffd5b50604051612ca8380380612ca883398181016040528101906100319190610488565b815f73ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff16036100a2575f6040517f1e4fbdf700000000000000000000000000000000000000000000000000000000815260040161009991906104d5565b60405180910390fd5b6100b18161020860201b60201c565b5060016002819055505f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff160361011f576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f73ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff1603610184576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b6101965f5f1b836102cb60201b60201c565b508073ffffffffffffffffffffffffffffffffffffffff1660808173ffffffffffffffffffffffffffffffffffffffff16815250506001600681905550426007819055505f6008819055505f6009819055505f600a5f6101000a81548160ff02191690831515021790555050506104ee565b5f60015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1690508160015f6101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff1602179055508173ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff167f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e060405160405180910390a35050565b5f6102dc83836103c060201b60201c565b6103b65760015f5f8581526020019081526020015f205f015f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f6101000a81548160ff02191690831515021790555061035361042360201b60201c565b73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16847f2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d60405160405180910390a4600190506103ba565b5f90505b92915050565b5f5f5f8481526020019081526020015f205f015f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f9054906101000a900460ff16905092915050565b5f33905090565b5f5ffd5b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f6104578261042e565b9050919050565b6104678161044d565b8114610471575f5ffd5b50565b5f815190506104828161045e565b92915050565b5f5f6040838503121561049e5761049d61042a565b5b5f6104ab85828601610474565b92505060206104bc85828601610474565b9150509250929050565b6104cf8161044d565b82525050565b5f6020820190506104e85f8301846104c6565b92915050565b6080516127476105615f395f81816106c70152818161076701528181610845015281816108ff01528181610bcb01528181610ed501528181610fbb015281816110ed01528181611191015281816112b901528181611497015281816115cc015281816116840152611b1a01526127475ff3fe608060405234801561000f575f5ffd5b50600436106101cd575f3560e01c80638da5cb5b11610102578063cf95769a116100a0578063ef299b0b1161006f578063ef299b0b146104da578063f2fde38b146104f6578063f3fef3a314610512578063fc0c546a1461052e576101cd565b8063cf95769a14610464578063d547741f14610482578063e256888f1461049e578063e976d431146104bc576101cd565b8063a217fddf116100dc578063a217fddf146103e3578063a70b9f0c14610401578063a9fd1a8f1461041f578063be6c674414610446576101cd565b80638da5cb5b1461037957806391d14854146103975780639e1a00aa146103c7576101cd565b806336568abe1161016f5780634de5120e116101495780634de5120e14610303578063715018a6146103335780637f83d8081461033d578063814aca281461035b576101cd565b806336568abe146102c15780633aab0a62146102dd5780634959a185146102e7576101cd565b806312065fe0116101ab57806312065fe01461023b5780631e98dd6414610259578063248a9ca3146102755780632f2ff15d146102a5576101cd565b806301ffc9a7146101d157806302768de41461020157806302842a2c1461021f575b5f5ffd5b6101eb60048036038101906101e69190611eff565b61054c565b6040516101f89190611f44565b60405180910390f35b6102096105c5565b6040516102169190611f75565b60405180910390f35b6102396004803603810190610234919061201b565b6105e9565b005b6102436108fc565b6040516102509190612068565b60405180910390f35b610273600480360381019061026e9190612081565b61099a565b005b61028f600480360381019061028a91906120d6565b610ad8565b60405161029c9190611f75565b60405180910390f35b6102bf60048036038101906102ba9190612101565b610af4565b005b6102db60048036038101906102d69190612101565b610b16565b005b6102e5610b91565b005b61030160048036038101906102fc9190612081565b610cb2565b005b61031d60048036038101906103189190612081565b610d30565b60405161032a9190612068565b60405180910390f35b61033b610d45565b005b610345610d58565b6040516103529190612068565b60405180910390f35b610363610d66565b6040516103709190612068565b60405180910390f35b610381610d6c565b60405161038e919061214e565b60405180910390f35b6103b160048036038101906103ac9190612101565b610d94565b6040516103be9190611f44565b60405180910390f35b6103e160048036038101906103dc919061201b565b610df7565b005b6103eb611072565b6040516103f89190611f75565b60405180910390f35b610409611078565b6040516104169190612068565b60405180910390f35b61042761107e565b60405161043d9a99989796959493929190612182565b60405180910390f35b61044e61122b565b60405161045b9190612068565b60405180910390f35b61046c611231565b6040516104799190612068565b60405180910390f35b61049c60048036038101906104979190612101565b611237565b005b6104a6611259565b6040516104b39190612068565b60405180910390f35b6104c461125f565b6040516104d19190612068565b60405180910390f35b6104f460048036038101906104ef919061221c565b611265565b005b610510600480360381019061050b9190612081565b611357565b005b61052c6004803603810190610527919061201b565b6113db565b005b610536611682565b60405161054391906122a2565b60405180910390f35b5f7f7965db0b000000000000000000000000000000000000000000000000000000007bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916827bffffffffffffffffffffffffffffffffffffffffffffffffffffffff191614806105be57506105bd826116a6565b5b9050919050565b7fba279271fb7bbf76a6f3df3cc57bf80647fcafdea60ec3383d90f459de74e7c081565b6105f161170f565b7fba279271fb7bbf76a6f3df3cc57bf80647fcafdea60ec3383d90f459de74e7c061061b81611753565b5f73ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff1603610680576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f82036106c457816040517f2281b0da0000000000000000000000000000000000000000000000000000000081526004016106bb9190612068565b60405180910390fd5b817f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff1663dd62ed3e85306040518363ffffffff1660e01b81526004016107209291906122bb565b602060405180830381865afa15801561073b573d5f5f3e3d5ffd5b505050506040513d601f19601f8201168201806040525081019061075f91906122f6565b101561083d577f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff1663dd62ed3e84306040518363ffffffff1660e01b81526004016107c09291906122bb565b602060405180830381865afa1580156107db573d5f5f3e3d5ffd5b505050506040513d601f19601f820116820180604052508101906107ff91906122f6565b826040517f2a1b2dd8000000000000000000000000000000000000000000000000000000008152600401610834929190612321565b60405180910390fd5b61088a8330847f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff16611767909392919063ffffffff16565b3373ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff167fbb0d4825eab33d0c35a773ca528155086ec67cbd01419492cf12ae0eba7190cd846040516108e79190612068565b60405180910390a3506108f86117e9565b5050565b5f7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166370a08231306040518263ffffffff1660e01b8152600401610956919061214e565b602060405180830381865afa158015610971573d5f5f3e3d5ffd5b505050506040513d601f19601f8201168201806040525081019061099591906122f6565b905090565b5f5f1b6109a681611753565b5f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff1603610a0b576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f8273ffffffffffffffffffffffffffffffffffffffff163b03610a6657816040517fe08c825c000000000000000000000000000000000000000000000000000000008152600401610a5d919061214e565b60405180910390fd5b610a907fba279271fb7bbf76a6f3df3cc57bf80647fcafdea60ec3383d90f459de74e7c0836117f3565b508173ffffffffffffffffffffffffffffffffffffffff167fc6f6d0710d7b1e5f41b262bca6bc46c4e46d91cae331c18bea31157423c87df760405160405180910390a25050565b5f5f5f8381526020019081526020015f20600101549050919050565b610afd82610ad8565b610b0681611753565b610b1083836117f3565b50505050565b610b1e6118dc565b73ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff1614610b82576040517f6697b23200000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b610b8c82826118e3565b505050565b5f60075442610ba09190612375565b90506146508110610caf5760065f815480929190610bbd906123a8565b9190505550426007819055507f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166370a08231306040518263ffffffff1660e01b8152600401610c22919061214e565b602060405180830381865afa158015610c3d573d5f5f3e3d5ffd5b505050506040513d601f19601f82011682018060405250810190610c6191906122f6565b6008819055505f6009819055506006547f29db3deb62ef2036e5eb93aad68d2362aec0711af592cb365566603bd88651d4600854600754604051610ca6929190612321565b60405180910390a25b50565b5f5f1b610cbe81611753565b610ce87fba279271fb7bbf76a6f3df3cc57bf80647fcafdea60ec3383d90f459de74e7c0836118e3565b508173ffffffffffffffffffffffffffffffffffffffff167f54d633e84c2195a221dd363d4e44db4bd5b53f47ea19b8cb2cdfdf2ad9868b4e60405160405180910390a25050565b6005602052805f5260405f205f915090505481565b610d4d6119cc565b610d565f611a53565b565b5f610d61611b16565b905090565b610bb881565b5f60015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff16905090565b5f5f5f8481526020019081526020015f205f015f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f9054906101000a900460ff16905092915050565b610dff61170f565b7fba279271fb7bbf76a6f3df3cc57bf80647fcafdea60ec3383d90f459de74e7c0610e2981611753565b5f73ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff1603610e8e576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f8203610ed257816040517f2281b0da000000000000000000000000000000000000000000000000000000008152600401610ec99190612068565b60405180910390fd5b5f7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166370a08231306040518263ffffffff1660e01b8152600401610f2c919061214e565b602060405180830381865afa158015610f47573d5f5f3e3d5ffd5b505050506040513d601f19601f82011682018060405250810190610f6b91906122f6565b905082811015610fb45780836040517fcf479181000000000000000000000000000000000000000000000000000000008152600401610fab929190612321565b60405180910390fd5b610fff84847f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff16611bc79092919063ffffffff16565b3373ffffffffffffffffffffffffffffffffffffffff168473ffffffffffffffffffffffffffffffffffffffff167f05606c12007550c431de9a0c61a59c03d2c97b56168e5b5357112cac37de05778560405161105c9190612068565b60405180910390a3505061106e6117e9565b5050565b5f5f1b81565b61465081565b5f5f5f5f5f5f5f5f5f5f600654995060075498505f600754426110a19190612375565b905061465081106110b4575f98506110c5565b806146506110c29190612375565b98505b600854975060095496506110d888611c46565b9550600a5f9054906101000a900460ff1694507f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166370a08231306040518263ffffffff1660e01b8152600401611144919061214e565b602060405180830381865afa15801561115f573d5f5f3e3d5ffd5b505050506040513d601f19601f8201168201806040525081019061118391906122f6565b935061118d611b16565b92507f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff1663313ce5676040518163ffffffff1660e01b8152600401602060405180830381865afa1580156111f8573d5f5f3e3d5ffd5b505050506040513d601f19601f8201168201806040525081019061121c9190612419565b91505090919293949596979899565b60045481565b61138881565b61124082610ad8565b61124981611753565b61125383836118e3565b50505050565b61271081565b60035481565b61126d61170f565b5f81036112b157806040517f2281b0da0000000000000000000000000000000000000000000000000000000081526004016112a89190612068565b60405180910390fd5b6112fe3330837f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff16611767909392919063ffffffff16565b3373ffffffffffffffffffffffffffffffffffffffff167f9a2f6da3cf44daef0411f40a04a06a500bbf1006147cf26cde4843149912733a826040516113449190612068565b60405180910390a26113546117e9565b50565b61135f6119cc565b5f73ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff16036113cf575f6040517f1e4fbdf70000000000000000000000000000000000000000000000000000000081526004016113c6919061214e565b60405180910390fd5b6113d881611a53565b50565b6113e36119cc565b6113eb61170f565b5f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff1603611450576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f810361149457806040517f2281b0da00000000000000000000000000000000000000000000000000000000815260040161148b9190612068565b60405180910390fd5b5f7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166370a08231306040518263ffffffff1660e01b81526004016114ee919061214e565b602060405180830381865afa158015611509573d5f5f3e3d5ffd5b505050506040513d601f19601f8201168201806040525081019061152d91906122f6565b9050818110156115765780826040517fcf47918100000000000000000000000000000000000000000000000000000000815260040161156d929190612321565b60405180910390fd5b600a5f9054906101000a900460ff16156115bc576040517f7f62348f00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b6115c582611c86565b61161083837f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff16611bc79092919063ffffffff16565b8273ffffffffffffffffffffffffffffffffffffffff163373ffffffffffffffffffffffffffffffffffffffff167f8fa99e33077b02ad26ca4ce2e83e40cfd65ada0457fa74964c3e2d4f30d6f7c08460405161166d9190612068565b60405180910390a35061167e6117e9565b5050565b7f000000000000000000000000000000000000000000000000000000000000000081565b5f7f01ffc9a7000000000000000000000000000000000000000000000000000000007bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916827bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916149050919050565b600280540361174a576040517f3ee5aeb500000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b60028081905550565b6117648161175f6118dc565b611dba565b50565b6117e3848573ffffffffffffffffffffffffffffffffffffffff166323b872dd86868660405160240161179c93929190612444565b604051602081830303815290604052915060e01b6020820180517bffffffffffffffffffffffffffffffffffffffffffffffffffffffff8381831617835250505050611e0b565b50505050565b6001600281905550565b5f6117fe8383610d94565b6118d25760015f5f8581526020019081526020015f205f015f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f6101000a81548160ff02191690831515021790555061186f6118dc565b73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16847f2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d60405160405180910390a4600190506118d6565b5f90505b92915050565b5f33905090565b5f6118ee8383610d94565b156119c2575f5f5f8581526020019081526020015f205f015f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f6101000a81548160ff02191690831515021790555061195f6118dc565b73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16847ff6391f5c32d9c69d2a47ea670b442974b53935d1edc7fd64eb21e047a839171b60405160405180910390a4600190506119c6565b5f90505b92915050565b6119d46118dc565b73ffffffffffffffffffffffffffffffffffffffff166119f2610d6c565b73ffffffffffffffffffffffffffffffffffffffff1614611a5157611a156118dc565b6040517f118cdaa7000000000000000000000000000000000000000000000000000000008152600401611a48919061214e565b60405180910390fd5b565b5f60015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1690508160015f6101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff1602179055508173ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff167f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e060405160405180910390a35050565b5f5f7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff1663313ce5676040518163ffffffff1660e01b8152600401602060405180830381865afa158015611b81573d5f5f3e3d5ffd5b505050506040513d601f19601f82011682018060405250810190611ba59190612419565b905080600a611bb491906125a8565b611388611bc191906125f2565b91505090565b611c41838473ffffffffffffffffffffffffffffffffffffffff1663a9059cbb8585604051602401611bfa929190612633565b604051602081830303815290604052915060e01b6020820180517bffffffffffffffffffffffffffffffffffffffffffffffffffffffff8381831617835250505050611e0b565b505050565b5f5f611c50611b16565b9050808310611c7c57612710610bb884611c6a91906125f2565b611c749190612687565b915050611c81565b829150505b919050565b5f60085403611cc1576040517f67cfa8e200000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f611ccd600854611c46565b90505f82600954611cde91906126b7565b905081811115611d34578260095483611cf79190612375565b6040517fb945e2d8000000000000000000000000000000000000000000000000000000008152600401611d2b929190612321565b60405180910390fd5b806009819055505f611d44611b16565b90508060085410158015611d585750828210155b15611db4576001600a5f6101000a81548160ff0219169083151502179055506006547fe553cb63c0a66b26902fb14d192215f28dd0d427117b0c2ef07045116fa538cd8385604051611dab929190612321565b60405180910390a25b50505050565b611dc48282610d94565b611e075780826040517fe2517d3f000000000000000000000000000000000000000000000000000000008152600401611dfe9291906126ea565b60405180910390fd5b5050565b5f5f60205f8451602086015f885af180611e2a576040513d5f823e3d81fd5b3d92505f519150505f8214611e43576001811415611e5e565b5f8473ffffffffffffffffffffffffffffffffffffffff163b145b15611ea057836040517f5274afe7000000000000000000000000000000000000000000000000000000008152600401611e97919061214e565b60405180910390fd5b50505050565b5f5ffd5b5f7fffffffff0000000000000000000000000000000000000000000000000000000082169050919050565b611ede81611eaa565b8114611ee8575f5ffd5b50565b5f81359050611ef981611ed5565b92915050565b5f60208284031215611f1457611f13611ea6565b5b5f611f2184828501611eeb565b91505092915050565b5f8115159050919050565b611f3e81611f2a565b82525050565b5f602082019050611f575f830184611f35565b92915050565b5f819050919050565b611f6f81611f5d565b82525050565b5f602082019050611f885f830184611f66565b92915050565b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f611fb782611f8e565b9050919050565b611fc781611fad565b8114611fd1575f5ffd5b50565b5f81359050611fe281611fbe565b92915050565b5f819050919050565b611ffa81611fe8565b8114612004575f5ffd5b50565b5f8135905061201581611ff1565b92915050565b5f5f6040838503121561203157612030611ea6565b5b5f61203e85828601611fd4565b925050602061204f85828601612007565b9150509250929050565b61206281611fe8565b82525050565b5f60208201905061207b5f830184612059565b92915050565b5f6020828403121561209657612095611ea6565b5b5f6120a384828501611fd4565b91505092915050565b6120b581611f5d565b81146120bf575f5ffd5b50565b5f813590506120d0816120ac565b92915050565b5f602082840312156120eb576120ea611ea6565b5b5f6120f8848285016120c2565b91505092915050565b5f5f6040838503121561211757612116611ea6565b5b5f612124858286016120c2565b925050602061213585828601611fd4565b9150509250929050565b61214881611fad565b82525050565b5f6020820190506121615f83018461213f565b92915050565b5f60ff82169050919050565b61217c81612167565b82525050565b5f610140820190506121965f83018d612059565b6121a3602083018c612059565b6121b0604083018b612059565b6121bd606083018a612059565b6121ca6080830189612059565b6121d760a0830188612059565b6121e460c0830187611f35565b6121f160e0830186612059565b6121ff610100830185612059565b61220d610120830184612173565b9b9a5050505050505050505050565b5f6020828403121561223157612230611ea6565b5b5f61223e84828501612007565b91505092915050565b5f819050919050565b5f61226a61226561226084611f8e565b612247565b611f8e565b9050919050565b5f61227b82612250565b9050919050565b5f61228c82612271565b9050919050565b61229c81612282565b82525050565b5f6020820190506122b55f830184612293565b92915050565b5f6040820190506122ce5f83018561213f565b6122db602083018461213f565b9392505050565b5f815190506122f081611ff1565b92915050565b5f6020828403121561230b5761230a611ea6565b5b5f612318848285016122e2565b91505092915050565b5f6040820190506123345f830185612059565b6123416020830184612059565b9392505050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52601160045260245ffd5b5f61237f82611fe8565b915061238a83611fe8565b92508282039050818111156123a2576123a1612348565b5b92915050565b5f6123b282611fe8565b91507fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff82036123e4576123e3612348565b5b600182019050919050565b6123f881612167565b8114612402575f5ffd5b50565b5f81519050612413816123ef565b92915050565b5f6020828403121561242e5761242d611ea6565b5b5f61243b84828501612405565b91505092915050565b5f6060820190506124575f83018661213f565b612464602083018561213f565b6124716040830184612059565b949350505050565b5f8160011c9050919050565b5f5f8291508390505b60018511156124ce578086048111156124aa576124a9612348565b5b60018516156124b95780820291505b80810290506124c785612479565b945061248e565b94509492505050565b5f826124e657600190506125a1565b816124f3575f90506125a1565b8160018114612509576002811461251357612542565b60019150506125a1565b60ff84111561252557612524612348565b5b8360020a91508482111561253c5761253b612348565b5b506125a1565b5060208310610133831016604e8410600b84101617156125775782820a90508381111561257257612571612348565b5b6125a1565b6125848484846001612485565b9250905081840481111561259b5761259a612348565b5b81810290505b9392505050565b5f6125b282611fe8565b91506125bd83612167565b92506125ea7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff84846124d7565b905092915050565b5f6125fc82611fe8565b915061260783611fe8565b925082820261261581611fe8565b9150828204841483151761262c5761262b612348565b5b5092915050565b5f6040820190506126465f83018561213f565b6126536020830184612059565b9392505050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52601260045260245ffd5b5f61269182611fe8565b915061269c83611fe8565b9250826126ac576126ab61265a565b5b828204905092915050565b5f6126c182611fe8565b91506126cc83611fe8565b92508282019050808211156126e4576126e3612348565b5b92915050565b5f6040820190506126fd5f83018561213f565b61270a6020830184611f66565b939250505056fea26469706673582212201ac095e46a89592e7521e9d85e2b3420afc64d4a7d7fafd98c18e0ba9368c2a664736f6c634300081c0033";
    static readonly abi: readonly [{
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "_owner";
            readonly type: "address";
        }, {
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
        readonly inputs: readonly [];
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
            readonly internalType: "address";
            readonly name: "operator";
            readonly type: "address";
        }];
        readonly name: "ProtocolRoleGranted";
        readonly type: "event";
    }, {
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: true;
            readonly internalType: "address";
            readonly name: "operator";
            readonly type: "address";
        }];
        readonly name: "ProtocolRoleRevoked";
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
            readonly name: "from";
            readonly type: "address";
        }, {
            readonly indexed: false;
            readonly internalType: "uint256";
            readonly name: "amount";
            readonly type: "uint256";
        }];
        readonly name: "VaultRecharged";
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
            readonly name: "amount";
            readonly type: "uint256";
        }];
        readonly name: "VaultWithdrawn";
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
        readonly name: "BASE_BALANCE_THRESHOLD";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "";
            readonly type: "uint256";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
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
        readonly name: "PERCENTAGE_PRECISION";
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
        readonly name: "WITHDRAWAL_LIMIT_PERCENTAGE";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "";
            readonly type: "uint256";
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
        readonly name: "getBalanceThreshold";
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
            readonly name: "balanceSnapshot";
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
            readonly internalType: "bool";
            readonly name: "thirtyPercentLimitReached";
            readonly type: "bool";
        }, {
            readonly internalType: "uint256";
            readonly name: "currentBalance";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "balanceThreshold";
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
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "";
            readonly type: "address";
        }];
        readonly name: "lastWithdrawalTime";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "";
            readonly type: "uint256";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [];
        readonly name: "maxWithdrawalAmount";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "";
            readonly type: "uint256";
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
            readonly internalType: "uint256";
            readonly name: "_amount";
            readonly type: "uint256";
        }];
        readonly name: "recharge";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [];
        readonly name: "renounceOwnership";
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
            readonly name: "newOwner";
            readonly type: "address";
        }];
        readonly name: "transferOwnership";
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
        readonly name: "withdraw";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [];
        readonly name: "withdrawalCooldownPeriod";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "";
            readonly type: "uint256";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }];
    static createInterface(): TreasuryVaultInterface;
    attach(address: string | Addressable): TreasuryVault;
    static connect(address: string, runner?: ContractRunner | null): TreasuryVault;
}
export {};
//# sourceMappingURL=TreasuryVault__factory.d.ts.map