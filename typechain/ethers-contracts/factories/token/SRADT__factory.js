import { Contract, ContractFactory, Interface } from "ethers";
const _abi = [
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "_owner",
                "type": "address"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "inputs": [],
        "name": "CheckpointUnorderedInsertion",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "ECDSAInvalidSignature",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "length",
                "type": "uint256"
            }
        ],
        "name": "ECDSAInvalidSignatureLength",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "s",
                "type": "bytes32"
            }
        ],
        "name": "ECDSAInvalidSignatureS",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "increasedSupply",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "cap",
                "type": "uint256"
            }
        ],
        "name": "ERC20ExceededSafeSupply",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "spender",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "allowance",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "needed",
                "type": "uint256"
            }
        ],
        "name": "ERC20InsufficientAllowance",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "sender",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "balance",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "needed",
                "type": "uint256"
            }
        ],
        "name": "ERC20InsufficientBalance",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "approver",
                "type": "address"
            }
        ],
        "name": "ERC20InvalidApprover",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            }
        ],
        "name": "ERC20InvalidReceiver",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "sender",
                "type": "address"
            }
        ],
        "name": "ERC20InvalidSender",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "spender",
                "type": "address"
            }
        ],
        "name": "ERC20InvalidSpender",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "deadline",
                "type": "uint256"
            }
        ],
        "name": "ERC2612ExpiredSignature",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "signer",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            }
        ],
        "name": "ERC2612InvalidSigner",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "timepoint",
                "type": "uint256"
            },
            {
                "internalType": "uint48",
                "name": "clock",
                "type": "uint48"
            }
        ],
        "name": "ERC5805FutureLookup",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "ERC6372InconsistentClock",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "currentNonce",
                "type": "uint256"
            }
        ],
        "name": "InvalidAccountNonce",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "InvalidShortString",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "_amount",
                "type": "uint256"
            }
        ],
        "name": "MaxSupplyExceeded",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            }
        ],
        "name": "OwnableInvalidOwner",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            }
        ],
        "name": "OwnableUnauthorizedAccount",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint8",
                "name": "bits",
                "type": "uint8"
            },
            {
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "SafeCastOverflowedUintDowncast",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "string",
                "name": "str",
                "type": "string"
            }
        ],
        "name": "StringTooLong",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "TokenIsSoulBound",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            }
        ],
        "name": "VotesExpiredSignature",
        "type": "error"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "spender",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "Approval",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "delegator",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "fromDelegate",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "toDelegate",
                "type": "address"
            }
        ],
        "name": "DelegateChanged",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "delegate",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "previousVotes",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "newVotes",
                "type": "uint256"
            }
        ],
        "name": "DelegateVotesChanged",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [],
        "name": "EIP712DomainChanged",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "previousOwner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "newOwner",
                "type": "address"
            }
        ],
        "name": "OwnershipTransferred",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "from",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "Transfer",
        "type": "event"
    },
    {
        "inputs": [],
        "name": "CLOCK_MODE",
        "outputs": [
            {
                "internalType": "string",
                "name": "",
                "type": "string"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "DOMAIN_SEPARATOR",
        "outputs": [
            {
                "internalType": "bytes32",
                "name": "",
                "type": "bytes32"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "spender",
                "type": "address"
            }
        ],
        "name": "allowance",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "name": "approve",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            }
        ],
        "name": "balanceOf",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "_amount",
                "type": "uint256"
            }
        ],
        "name": "burn",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "_account",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "_amount",
                "type": "uint256"
            }
        ],
        "name": "burnFrom",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            },
            {
                "internalType": "uint32",
                "name": "pos",
                "type": "uint32"
            }
        ],
        "name": "checkpoints",
        "outputs": [
            {
                "components": [
                    {
                        "internalType": "uint48",
                        "name": "_key",
                        "type": "uint48"
                    },
                    {
                        "internalType": "uint208",
                        "name": "_value",
                        "type": "uint208"
                    }
                ],
                "internalType": "struct Checkpoints.Checkpoint208",
                "name": "",
                "type": "tuple"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "clock",
        "outputs": [
            {
                "internalType": "uint48",
                "name": "",
                "type": "uint48"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "decimals",
        "outputs": [
            {
                "internalType": "uint8",
                "name": "",
                "type": "uint8"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "delegatee",
                "type": "address"
            }
        ],
        "name": "delegate",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "delegatee",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "nonce",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            },
            {
                "internalType": "uint8",
                "name": "v",
                "type": "uint8"
            },
            {
                "internalType": "bytes32",
                "name": "r",
                "type": "bytes32"
            },
            {
                "internalType": "bytes32",
                "name": "s",
                "type": "bytes32"
            }
        ],
        "name": "delegateBySig",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            }
        ],
        "name": "delegates",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "eip712Domain",
        "outputs": [
            {
                "internalType": "bytes1",
                "name": "fields",
                "type": "bytes1"
            },
            {
                "internalType": "string",
                "name": "name",
                "type": "string"
            },
            {
                "internalType": "string",
                "name": "version",
                "type": "string"
            },
            {
                "internalType": "uint256",
                "name": "chainId",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "verifyingContract",
                "type": "address"
            },
            {
                "internalType": "bytes32",
                "name": "salt",
                "type": "bytes32"
            },
            {
                "internalType": "uint256[]",
                "name": "extensions",
                "type": "uint256[]"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "timepoint",
                "type": "uint256"
            }
        ],
        "name": "getPastTotalSupply",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "timepoint",
                "type": "uint256"
            }
        ],
        "name": "getPastVotes",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            }
        ],
        "name": "getVotes",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "_to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "_amount",
                "type": "uint256"
            }
        ],
        "name": "mint",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "name",
        "outputs": [
            {
                "internalType": "string",
                "name": "",
                "type": "string"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            }
        ],
        "name": "nonces",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            }
        ],
        "name": "numCheckpoints",
        "outputs": [
            {
                "internalType": "uint32",
                "name": "",
                "type": "uint32"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "owner",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "spender",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "deadline",
                "type": "uint256"
            },
            {
                "internalType": "uint8",
                "name": "v",
                "type": "uint8"
            },
            {
                "internalType": "bytes32",
                "name": "r",
                "type": "bytes32"
            },
            {
                "internalType": "bytes32",
                "name": "s",
                "type": "bytes32"
            }
        ],
        "name": "permit",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "renounceOwnership",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "symbol",
        "outputs": [
            {
                "internalType": "string",
                "name": "",
                "type": "string"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "totalSupply",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "name": "transfer",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "name": "transferFrom",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "newOwner",
                "type": "address"
            }
        ],
        "name": "transferOwnership",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    }
];
const _bytecode = "0x610160604052348015610010575f5ffd5b5060405161436538038061436583398181016040528101906100329190610495565b806040518060400160405280600a81526020017f5241445420536861726500000000000000000000000000000000000000000000815250806040518060400160405280600181526020017f31000000000000000000000000000000000000000000000000000000000000008152506040518060400160405280600a81526020017f52414454205368617265000000000000000000000000000000000000000000008152506040518060400160405280600581526020017f7352414454000000000000000000000000000000000000000000000000000000815250816003908161011b91906106fd565b50806004908161012b91906106fd565b50505061014260058361025f60201b90919060201c565b610120818152505061015e60068261025f60201b90919060201c565b6101408181525050818051906020012060e08181525050808051906020012061010081815250504660a0818152505061019b6102ac60201b60201c565b608081815250503073ffffffffffffffffffffffffffffffffffffffff1660c08173ffffffffffffffffffffffffffffffffffffffff16815250505050505f73ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff1603610249575f6040517f1e4fbdf700000000000000000000000000000000000000000000000000000000815260040161024091906107db565b60405180910390fd5b6102588161030660201b60201c565b5050610985565b5f60208351101561028057610279836103c960201b60201c565b90506102a6565b826102908361042e60201b60201c565b5f01908161029e91906106fd565b5060ff5f1b90505b92915050565b5f7f8b73c3c69bb8fe3d512ecc4cf759cc79239f7b179b0ffacaa9a75d522b39400f60e0516101005146306040516020016102eb95949392919061081b565b60405160208183030381529060405280519060200120905090565b5f600b5f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff16905081600b5f6101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff1602179055508173ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff167f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e060405160405180910390a35050565b5f5f829050601f8151111561041557826040517f305a27a900000000000000000000000000000000000000000000000000000000815260040161040c91906108d2565b60405180910390fd5b8051816104219061091f565b5f1c175f1b915050919050565b5f819050919050565b5f5ffd5b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f6104648261043b565b9050919050565b6104748161045a565b811461047e575f5ffd5b50565b5f8151905061048f8161046b565b92915050565b5f602082840312156104aa576104a9610437565b5b5f6104b784828501610481565b91505092915050565b5f81519050919050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52604160045260245ffd5b7f4e487b71000000000000000000000000000000000000000000000000000000005f52602260045260245ffd5b5f600282049050600182168061053b57607f821691505b60208210810361054e5761054d6104f7565b5b50919050565b5f819050815f5260205f209050919050565b5f6020601f8301049050919050565b5f82821b905092915050565b5f600883026105b07fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff82610575565b6105ba8683610575565b95508019841693508086168417925050509392505050565b5f819050919050565b5f819050919050565b5f6105fe6105f96105f4846105d2565b6105db565b6105d2565b9050919050565b5f819050919050565b610617836105e4565b61062b61062382610605565b848454610581565b825550505050565b5f5f905090565b610642610633565b61064d81848461060e565b505050565b5b81811015610670576106655f8261063a565b600181019050610653565b5050565b601f8211156106b55761068681610554565b61068f84610566565b8101602085101561069e578190505b6106b26106aa85610566565b830182610652565b50505b505050565b5f82821c905092915050565b5f6106d55f19846008026106ba565b1980831691505092915050565b5f6106ed83836106c6565b9150826002028217905092915050565b610706826104c0565b67ffffffffffffffff81111561071f5761071e6104ca565b5b6107298254610524565b610734828285610674565b5f60209050601f831160018114610765575f8415610753578287015190505b61075d85826106e2565b8655506107c4565b601f19841661077386610554565b5f5b8281101561079a57848901518255600182019150602085019450602081019050610775565b868310156107b757848901516107b3601f8916826106c6565b8355505b6001600288020188555050505b505050505050565b6107d58161045a565b82525050565b5f6020820190506107ee5f8301846107cc565b92915050565b5f819050919050565b610806816107f4565b82525050565b610815816105d2565b82525050565b5f60a08201905061082e5f8301886107fd565b61083b60208301876107fd565b61084860408301866107fd565b610855606083018561080c565b61086260808301846107cc565b9695505050505050565b5f82825260208201905092915050565b8281835e5f83830152505050565b5f601f19601f8301169050919050565b5f6108a4826104c0565b6108ae818561086c565b93506108be81856020860161087c565b6108c78161088a565b840191505092915050565b5f6020820190508181035f8301526108ea818461089a565b905092915050565b5f81519050919050565b5f819050602082019050919050565b5f61091682516107f4565b80915050919050565b5f610929826108f2565b82610933846108fc565b905061093e8161090b565b9250602082101561097e576109797fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff83602003600802610575565b831692505b5050919050565b60805160a05160c05160e05161010051610120516101405161398f6109d65f395f61157901525f61153e01525f6117b401525f61179301525f610ec001525f610f1601525f610f3f015261398f5ff3fe608060405234801561000f575f5ffd5b50600436106101cd575f3560e01c8063715018a61161010257806395d89b41116100a0578063d505accf1161006f578063d505accf1461055b578063dd62ed3e14610577578063f1127ed8146105a7578063f2fde38b146105d7576101cd565b806395d89b41146104c15780639ab24eb0146104df578063a9059cbb1461050f578063c3cda5201461053f576101cd565b806384b0196e116100dc57806384b0196e146104315780638da5cb5b146104555780638e539e8c1461047357806391ddadf4146104a3576101cd565b8063715018a6146103db57806379cc6790146103e55780637ecebe0014610401576101cd565b806340c10f191161016f578063587cde1e11610149578063587cde1e1461032f5780635c19a95c1461035f5780636fcfff451461037b57806370a08231146103ab576101cd565b806340c10f19146102d957806342966c68146102f55780634bf5d7e914610311576101cd565b806323b872dd116101ab57806323b872dd1461023d578063313ce5671461026d5780633644e5151461028b5780633a46b1a8146102a9576101cd565b806306fdde03146101d1578063095ea7b3146101ef57806318160ddd1461021f575b5f5ffd5b6101d96105f3565b6040516101e69190612cb2565b60405180910390f35b61020960048036038101906102049190612d63565b610683565b6040516102169190612dbb565b60405180910390f35b6102276106b6565b6040516102349190612de3565b60405180910390f35b61025760048036038101906102529190612dfc565b6106bf565b6040516102649190612dbb565b60405180910390f35b6102756106f2565b6040516102829190612e67565b60405180910390f35b6102936106fa565b6040516102a09190612e98565b60405180910390f35b6102c360048036038101906102be9190612d63565b610708565b6040516102d09190612de3565b60405180910390f35b6102f360048036038101906102ee9190612d63565b610784565b005b61030f600480360381019061030a9190612eb1565b61079a565b005b6103196107a7565b6040516103269190612cb2565b60405180910390f35b61034960048036038101906103449190612edc565b61083b565b6040516103569190612f16565b60405180910390f35b61037960048036038101906103749190612edc565b6108a0565b005b61039560048036038101906103909190612edc565b6108b9565b6040516103a29190612f4d565b60405180910390f35b6103c560048036038101906103c09190612edc565b6108ca565b6040516103d29190612de3565b60405180910390f35b6103e361090f565b005b6103ff60048036038101906103fa9190612d63565b610922565b005b61041b60048036038101906104169190612edc565b61093b565b6040516104289190612de3565b60405180910390f35b61043961094c565b60405161044c9796959493929190613057565b60405180910390f35b61045d6109f1565b60405161046a9190612f16565b60405180910390f35b61048d60048036038101906104889190612eb1565b610a19565b60405161049a9190612de3565b60405180910390f35b6104ab610a59565b6040516104b891906130f9565b60405180910390f35b6104c9610a67565b6040516104d69190612cb2565b60405180910390f35b6104f960048036038101906104f49190612edc565b610af7565b6040516105069190612de3565b60405180910390f35b61052960048036038101906105249190612d63565b610b60565b6040516105369190612dbb565b60405180910390f35b61055960048036038101906105549190613166565b610b93565b005b610575600480360381019061057091906131ef565b610c58565b005b610591600480360381019061058c919061328c565b610d9d565b60405161059e9190612de3565b60405180910390f35b6105c160048036038101906105bc91906132f4565b610e1f565b6040516105ce91906133a2565b60405180910390f35b6105f160048036038101906105ec9190612edc565b610e39565b005b606060038054610602906133e8565b80601f016020809104026020016040519081016040528092919081815260200182805461062e906133e8565b80156106795780601f1061065057610100808354040283529160200191610679565b820191905f5260205f20905b81548152906001019060200180831161065c57829003601f168201915b5050505050905090565b5f6040517fa3c47ac400000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f600254905090565b5f6040517fa3c47ac400000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f6012905090565b5f610703610ebd565b905090565b5f61076061071583610f73565b60095f8673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20610fde90919063ffffffff16565b79ffffffffffffffffffffffffffffffffffffffffffffffffffff16905092915050565b61078c6110ce565b6107968282611155565b5050565b6107a433826111d4565b50565b60606107b1611253565b65ffffffffffff166107c1610a59565b65ffffffffffff1614610800576040517f6ff0714000000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b6040518060400160405280601d81526020017f6d6f64653d626c6f636b6e756d6265722666726f6d3d64656661756c74000000815250905090565b5f60085f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff169050919050565b5f6108a9611262565b90506108b58183611269565b5050565b5f6108c382611379565b9050919050565b5f5f5f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20549050919050565b6109176110ce565b6109205f6113ce565b565b61092d823383611491565b61093782826111d4565b5050565b5f61094582611524565b9050919050565b5f6060805f5f5f606061095d611535565b610965611570565b46305f5f1b5f67ffffffffffffffff81111561098457610983613418565b5b6040519080825280602002602001820160405280156109b25781602001602082028036833780820191505090505b507f0f00000000000000000000000000000000000000000000000000000000000000959493929190965096509650965096509650965090919293949596565b5f600b5f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff16905090565b5f610a36610a2683610f73565b600a610fde90919063ffffffff16565b79ffffffffffffffffffffffffffffffffffffffffffffffffffff169050919050565b5f610a62611253565b905090565b606060048054610a76906133e8565b80601f0160208091040260200160405190810160405280929190818152602001828054610aa2906133e8565b8015610aed5780601f10610ac457610100808354040283529160200191610aed565b820191905f5260205f20905b815481529060010190602001808311610ad057829003601f168201915b5050505050905090565b5f610b3d60095f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f206115ab565b79ffffffffffffffffffffffffffffffffffffffffffffffffffff169050919050565b5f6040517fa3c47ac400000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b83421115610bd857836040517f4683af0e000000000000000000000000000000000000000000000000000000008152600401610bcf9190612de3565b60405180910390fd5b5f610c39610c317fe48329057bfd03d55e49b547132e39cffd9c1820ad7b9d4c5307691425d15adf898989604051602001610c169493929190613445565b6040516020818303038152906040528051906020012061160d565b858585611626565b9050610c458187611654565b610c4f8188611269565b50505050505050565b83421115610c9d57836040517f62791302000000000000000000000000000000000000000000000000000000008152600401610c949190612de3565b60405180910390fd5b5f7f6e71edae12b1b97f4d1f60370fef10105fa2faae0126114a169c64845d6126c9888888610ccb8c6116ab565b89604051602001610ce196959493929190613488565b6040516020818303038152906040528051906020012090505f610d038261160d565b90505f610d1282878787611626565b90508973ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff1614610d8657808a6040517f4b800e46000000000000000000000000000000000000000000000000000000008152600401610d7d9291906134e7565b60405180910390fd5b610d918a8a8a6116fe565b50505050505050505050565b5f60015f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f2054905092915050565b610e27612c06565b610e318383611710565b905092915050565b610e416110ce565b5f73ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff1603610eb1575f6040517f1e4fbdf7000000000000000000000000000000000000000000000000000000008152600401610ea89190612f16565b60405180910390fd5b610eba816113ce565b50565b5f7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff163073ffffffffffffffffffffffffffffffffffffffff16148015610f3857507f000000000000000000000000000000000000000000000000000000000000000046145b15610f65577f00000000000000000000000000000000000000000000000000000000000000009050610f70565b610f6d61176f565b90505b90565b5f5f610f7d610a59565b90508065ffffffffffff168310610fcd5782816040517fecd3f81e000000000000000000000000000000000000000000000000000000008152600401610fc492919061350e565b60405180910390fd5b610fd683611804565b915050919050565b5f5f835f018054905090505f5f90505f8290506005831115611062575f6110048461185d565b8461100f9190613562565b905061101d875f01826119f7565b5f015f9054906101000a900465ffffffffffff1665ffffffffffff168665ffffffffffff16101561105057809150611060565b60018161105d9190613595565b92505b505b5f611071875f01878585611a09565b90505f81146110c057611092875f0160018361108d9190613562565b6119f7565b5f0160069054906101000a900479ffffffffffffffffffffffffffffffffffffffffffffffffffff166110c2565b5f5b94505050505092915050565b6110d6611262565b73ffffffffffffffffffffffffffffffffffffffff166110f46109f1565b73ffffffffffffffffffffffffffffffffffffffff161461115357611117611262565b6040517f118cdaa700000000000000000000000000000000000000000000000000000000815260040161114a9190612f16565b60405180910390fd5b565b5f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16036111c5575f6040517fec442f050000000000000000000000000000000000000000000000000000000081526004016111bc9190612f16565b60405180910390fd5b6111d05f8383611a7e565b5050565b5f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff1603611244575f6040517f96c6fd1e00000000000000000000000000000000000000000000000000000000815260040161123b9190612f16565b60405180910390fd5b61124f825f83611a7e565b5050565b5f61125d43611804565b905090565b5f33905090565b5f6112738361083b565b90508160085f8573ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f6101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff1602179055508173ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff168473ffffffffffffffffffffffffffffffffffffffff167f3134e8a2e6d97e929a7e54011ea5485d7d196dd5f0ba4d4ef95803e8e3fc257f60405160405180910390a4611374818361136f86611a8e565b611a9f565b505050565b5f6113c76113c260095f8573ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20611d0f565b611d1e565b9050919050565b5f600b5f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff16905081600b5f6101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff1602179055508173ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff167f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e060405160405180910390a35050565b5f61149c8484610d9d565b90507fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff81101561151e578181101561150f578281836040517ffb8f41b2000000000000000000000000000000000000000000000000000000008152600401611506939291906135c8565b60405180910390fd5b61151d84848484035f611d75565b5b50505050565b5f61152e82611f44565b9050919050565b606061156b60057f0000000000000000000000000000000000000000000000000000000000000000611f8a90919063ffffffff16565b905090565b60606115a660067f0000000000000000000000000000000000000000000000000000000000000000611f8a90919063ffffffff16565b905090565b5f5f825f018054905090505f8114611603576115d5835f016001836115d09190613562565b6119f7565b5f0160069054906101000a900479ffffffffffffffffffffffffffffffffffffffffffffffffffff16611605565b5f5b915050919050565b5f61161f611619610ebd565b83612037565b9050919050565b5f5f5f5f61163688888888612077565b925092509250611646828261215e565b829350505050949350505050565b5f61165e836116ab565b90508082146116a65782816040517f752d88c000000000000000000000000000000000000000000000000000000000815260040161169d9291906135fd565b60405180910390fd5b505050565b5f60075f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f815480929190600101919050559050919050565b61170b8383836001611d75565b505050565b611718612c06565b6117678260095f8673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f206122c090919063ffffffff16565b905092915050565b5f7f8b73c3c69bb8fe3d512ecc4cf759cc79239f7b179b0ffacaa9a75d522b39400f7f00000000000000000000000000000000000000000000000000000000000000007f000000000000000000000000000000000000000000000000000000000000000046306040516020016117e9959493929190613624565b60405160208183030381529060405280519060200120905090565b5f65ffffffffffff8016821115611855576030826040517f6dfcc65000000000000000000000000000000000000000000000000000000000815260040161184c9291906136b7565b60405180910390fd5b819050919050565b5f6001821161186e578190506119f2565b5f8290505f60019050700100000000000000000000000000000000821061189e57608082901c9150604081901b90505b6801000000000000000082106118bd57604082901c9150602081901b90505b64010000000082106118d857602082901c9150601081901b90505b6201000082106118f157601082901c9150600881901b90505b610100821061190957600882901c9150600481901b90505b6010821061192057600482901c9150600281901b90505b6004821061193057600181901b90505b600181600302901c9050600181858161194c5761194b6136de565b5b048201901c90506001818581611965576119646136de565b5b048201901c9050600181858161197e5761197d6136de565b5b048201901c90506001818581611997576119966136de565b5b048201901c905060018185816119b0576119af6136de565b5b048201901c905060018185816119c9576119c86136de565b5b048201901c90506119eb8185816119e3576119e26136de565b5b04821161238f565b8103925050505b919050565b5f825f528160205f2001905092915050565b5f5b81831015611a73575f611a1e848461239a565b90508465ffffffffffff16611a3387836119f7565b5f015f9054906101000a900465ffffffffffff1665ffffffffffff161115611a5d57809250611a6d565b600181611a6a9190613595565b93505b50611a0b565b819050949350505050565b611a898383836123bf565b505050565b5f611a98826108ca565b9050919050565b8173ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff1614158015611ada57505f81115b15611d0a575f73ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff1614611bf4575f5f611b6560095f8773ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f2061246d611b6086612482565b6124ef565b79ffffffffffffffffffffffffffffffffffffffffffffffffffff16915079ffffffffffffffffffffffffffffffffffffffffffffffffffff1691508473ffffffffffffffffffffffffffffffffffffffff167fdec2bacdd2f05b59de34da9b523dff8be42e5e38e818c82fdb0bae774387a7248383604051611be992919061370b565b60405180910390a250505b5f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff1614611d09575f5f611c7a60095f8673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f2061252e611c7586612482565b6124ef565b79ffffffffffffffffffffffffffffffffffffffffffffffffffff16915079ffffffffffffffffffffffffffffffffffffffffffffffffffff1691508373ffffffffffffffffffffffffffffffffffffffff167fdec2bacdd2f05b59de34da9b523dff8be42e5e38e818c82fdb0bae774387a7248383604051611cfe92919061370b565b60405180910390a250505b5b505050565b5f815f01805490509050919050565b5f63ffffffff8016821115611d6d576020826040517f6dfcc650000000000000000000000000000000000000000000000000000000008152600401611d6492919061376b565b60405180910390fd5b819050919050565b5f73ffffffffffffffffffffffffffffffffffffffff168473ffffffffffffffffffffffffffffffffffffffff1603611de5575f6040517fe602df05000000000000000000000000000000000000000000000000000000008152600401611ddc9190612f16565b60405180910390fd5b5f73ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff1603611e55575f6040517f94280d62000000000000000000000000000000000000000000000000000000008152600401611e4c9190612f16565b60405180910390fd5b8160015f8673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f8573ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20819055508015611f3e578273ffffffffffffffffffffffffffffffffffffffff168473ffffffffffffffffffffffffffffffffffffffff167f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b92584604051611f359190612de3565b60405180910390a35b50505050565b5f60075f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20549050919050565b606060ff5f1b8314611fa657611f9f83612543565b9050612031565b818054611fb2906133e8565b80601f0160208091040260200160405190810160405280929190818152602001828054611fde906133e8565b80156120295780601f1061200057610100808354040283529160200191612029565b820191905f5260205f20905b81548152906001019060200180831161200c57829003601f168201915b505050505090505b92915050565b5f6040517f190100000000000000000000000000000000000000000000000000000000000081528360028201528260228201526042812091505092915050565b5f5f5f7f7fffffffffffffffffffffffffffffff5d576e7357a4501ddfe92f46681b20a0845f1c11156120b3575f600385925092509250612154565b5f6001888888886040515f81526020016040526040516120d69493929190613792565b6020604051602081039080840390855afa1580156120f6573d5f5f3e3d5ffd5b5050506020604051035190505f73ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff1603612147575f60015f5f1b93509350935050612154565b805f5f5f1b935093509350505b9450945094915050565b5f6003811115612171576121706137d5565b5b826003811115612184576121836137d5565b5b03156122bc576001600381111561219e5761219d6137d5565b5b8260038111156121b1576121b06137d5565b5b036121e8576040517ff645eedf00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b600260038111156121fc576121fb6137d5565b5b82600381111561220f5761220e6137d5565b5b0361225357805f1c6040517ffce698f700000000000000000000000000000000000000000000000000000000815260040161224a9190612de3565b60405180910390fd5b600380811115612266576122656137d5565b5b826003811115612279576122786137d5565b5b036122bb57806040517fd78bce0c0000000000000000000000000000000000000000000000000000000081526004016122b29190612e98565b60405180910390fd5b5b5050565b6122c8612c06565b825f018263ffffffff16815481106122e3576122e2613802565b5b905f5260205f20016040518060400160405290815f82015f9054906101000a900465ffffffffffff1665ffffffffffff1665ffffffffffff1681526020015f820160069054906101000a900479ffffffffffffffffffffffffffffffffffffffffffffffffffff1679ffffffffffffffffffffffffffffffffffffffffffffffffffff1679ffffffffffffffffffffffffffffffffffffffffffffffffffff1681525050905092915050565b5f8115159050919050565b5f60028284186123aa919061382f565b8284166123b79190613595565b905092915050565b6123ca8383836125b5565b5f73ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff160361245d575f6124066106b6565b90505f6124116127ce565b90508082111561245a5781816040517f1cb15d2600000000000000000000000000000000000000000000000000000000815260040161245192919061370b565b60405180910390fd5b50505b6124688383836127f1565b505050565b5f818361247a919061385f565b905092915050565b5f79ffffffffffffffffffffffffffffffffffffffffffffffffffff80168211156124e75760d0826040517f6dfcc6500000000000000000000000000000000000000000000000000000000081526004016124de9291906138e5565b60405180910390fd5b819050919050565b5f5f6125226124fc610a59565b612512612508886115ab565b868863ffffffff16565b876128a99092919063ffffffff16565b91509150935093915050565b5f818361253b919061390c565b905092915050565b60605f61254f836128c4565b90505f602067ffffffffffffffff81111561256d5761256c613418565b5b6040519080825280601f01601f19166020018201604052801561259f5781602001600182028036833780820191505090505b5090508181528360208201528092505050919050565b5f73ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff1603612605578060025f8282546125f99190613595565b925050819055506126d3565b5f5f5f8573ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205490508181101561268e578381836040517fe450d38c000000000000000000000000000000000000000000000000000000008152600401612685939291906135c8565b60405180910390fd5b8181035f5f8673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f2081905550505b5f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff160361271a578060025f8282540392505081905550612764565b805f5f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f82825401925050819055505b8173ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff167fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef836040516127c19190612de3565b60405180910390a3505050565b5f79ffffffffffffffffffffffffffffffffffffffffffffffffffff8016905090565b5f73ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff160361283d5761283a600a61252e61283584612482565b6124ef565b50505b5f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff160361288957612886600a61246d61288184612482565b6124ef565b50505b6128a46128958461083b565b61289e8461083b565b83611a9f565b505050565b5f5f6128b8855f018585612912565b91509150935093915050565b5f5f60ff835f1c169050601f811115612909576040517fb3512b0c00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b80915050919050565b5f5f5f858054905090505f811115612b1e575f61293b876001846129369190613562565b6119f7565b90505f815f015f9054906101000a900465ffffffffffff1690505f825f0160069054906101000a900479ffffffffffffffffffffffffffffffffffffffffffffffffffff1690508765ffffffffffff168265ffffffffffff1611156129cc576040517f2520601d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b8765ffffffffffff168265ffffffffffff1603612a365786835f0160066101000a81548179ffffffffffffffffffffffffffffffffffffffffffffffffffff021916908379ffffffffffffffffffffffffffffffffffffffffffffffffffff160217905550612b0f565b8860405180604001604052808a65ffffffffffff1681526020018979ffffffffffffffffffffffffffffffffffffffffffffffffffff16815250908060018154018082558091505060019003905f5260205f20015f909190919091505f820151815f015f6101000a81548165ffffffffffff021916908365ffffffffffff1602179055506020820151815f0160066101000a81548179ffffffffffffffffffffffffffffffffffffffffffffffffffff021916908379ffffffffffffffffffffffffffffffffffffffffffffffffffff16021790555050505b80879550955050505050612bfe565b8560405180604001604052808765ffffffffffff1681526020018679ffffffffffffffffffffffffffffffffffffffffffffffffffff16815250908060018154018082558091505060019003905f5260205f20015f909190919091505f820151815f015f6101000a81548165ffffffffffff021916908365ffffffffffff1602179055506020820151815f0160066101000a81548179ffffffffffffffffffffffffffffffffffffffffffffffffffff021916908379ffffffffffffffffffffffffffffffffffffffffffffffffffff16021790555050505f8492509250505b935093915050565b60405180604001604052805f65ffffffffffff1681526020015f79ffffffffffffffffffffffffffffffffffffffffffffffffffff1681525090565b5f81519050919050565b5f82825260208201905092915050565b8281835e5f83830152505050565b5f601f19601f8301169050919050565b5f612c8482612c42565b612c8e8185612c4c565b9350612c9e818560208601612c5c565b612ca781612c6a565b840191505092915050565b5f6020820190508181035f830152612cca8184612c7a565b905092915050565b5f5ffd5b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f612cff82612cd6565b9050919050565b612d0f81612cf5565b8114612d19575f5ffd5b50565b5f81359050612d2a81612d06565b92915050565b5f819050919050565b612d4281612d30565b8114612d4c575f5ffd5b50565b5f81359050612d5d81612d39565b92915050565b5f5f60408385031215612d7957612d78612cd2565b5b5f612d8685828601612d1c565b9250506020612d9785828601612d4f565b9150509250929050565b5f8115159050919050565b612db581612da1565b82525050565b5f602082019050612dce5f830184612dac565b92915050565b612ddd81612d30565b82525050565b5f602082019050612df65f830184612dd4565b92915050565b5f5f5f60608486031215612e1357612e12612cd2565b5b5f612e2086828701612d1c565b9350506020612e3186828701612d1c565b9250506040612e4286828701612d4f565b9150509250925092565b5f60ff82169050919050565b612e6181612e4c565b82525050565b5f602082019050612e7a5f830184612e58565b92915050565b5f819050919050565b612e9281612e80565b82525050565b5f602082019050612eab5f830184612e89565b92915050565b5f60208284031215612ec657612ec5612cd2565b5b5f612ed384828501612d4f565b91505092915050565b5f60208284031215612ef157612ef0612cd2565b5b5f612efe84828501612d1c565b91505092915050565b612f1081612cf5565b82525050565b5f602082019050612f295f830184612f07565b92915050565b5f63ffffffff82169050919050565b612f4781612f2f565b82525050565b5f602082019050612f605f830184612f3e565b92915050565b5f7fff0000000000000000000000000000000000000000000000000000000000000082169050919050565b612f9a81612f66565b82525050565b5f81519050919050565b5f82825260208201905092915050565b5f819050602082019050919050565b612fd281612d30565b82525050565b5f612fe38383612fc9565b60208301905092915050565b5f602082019050919050565b5f61300582612fa0565b61300f8185612faa565b935061301a83612fba565b805f5b8381101561304a5781516130318882612fd8565b975061303c83612fef565b92505060018101905061301d565b5085935050505092915050565b5f60e08201905061306a5f83018a612f91565b818103602083015261307c8189612c7a565b905081810360408301526130908188612c7a565b905061309f6060830187612dd4565b6130ac6080830186612f07565b6130b960a0830185612e89565b81810360c08301526130cb8184612ffb565b905098975050505050505050565b5f65ffffffffffff82169050919050565b6130f3816130d9565b82525050565b5f60208201905061310c5f8301846130ea565b92915050565b61311b81612e4c565b8114613125575f5ffd5b50565b5f8135905061313681613112565b92915050565b61314581612e80565b811461314f575f5ffd5b50565b5f813590506131608161313c565b92915050565b5f5f5f5f5f5f60c087890312156131805761317f612cd2565b5b5f61318d89828a01612d1c565b965050602061319e89828a01612d4f565b95505060406131af89828a01612d4f565b94505060606131c089828a01613128565b93505060806131d189828a01613152565b92505060a06131e289828a01613152565b9150509295509295509295565b5f5f5f5f5f5f5f60e0888a03121561320a57613209612cd2565b5b5f6132178a828b01612d1c565b97505060206132288a828b01612d1c565b96505060406132398a828b01612d4f565b955050606061324a8a828b01612d4f565b945050608061325b8a828b01613128565b93505060a061326c8a828b01613152565b92505060c061327d8a828b01613152565b91505092959891949750929550565b5f5f604083850312156132a2576132a1612cd2565b5b5f6132af85828601612d1c565b92505060206132c085828601612d1c565b9150509250929050565b6132d381612f2f565b81146132dd575f5ffd5b50565b5f813590506132ee816132ca565b92915050565b5f5f6040838503121561330a57613309612cd2565b5b5f61331785828601612d1c565b9250506020613328858286016132e0565b9150509250929050565b61333b816130d9565b82525050565b5f79ffffffffffffffffffffffffffffffffffffffffffffffffffff82169050919050565b61336f81613341565b82525050565b604082015f8201516133895f850182613332565b50602082015161339c6020850182613366565b50505050565b5f6040820190506133b55f830184613375565b92915050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52602260045260245ffd5b5f60028204905060018216806133ff57607f821691505b602082108103613412576134116133bb565b5b50919050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52604160045260245ffd5b5f6080820190506134585f830187612e89565b6134656020830186612f07565b6134726040830185612dd4565b61347f6060830184612dd4565b95945050505050565b5f60c08201905061349b5f830189612e89565b6134a86020830188612f07565b6134b56040830187612f07565b6134c26060830186612dd4565b6134cf6080830185612dd4565b6134dc60a0830184612dd4565b979650505050505050565b5f6040820190506134fa5f830185612f07565b6135076020830184612f07565b9392505050565b5f6040820190506135215f830185612dd4565b61352e60208301846130ea565b9392505050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52601160045260245ffd5b5f61356c82612d30565b915061357783612d30565b925082820390508181111561358f5761358e613535565b5b92915050565b5f61359f82612d30565b91506135aa83612d30565b92508282019050808211156135c2576135c1613535565b5b92915050565b5f6060820190506135db5f830186612f07565b6135e86020830185612dd4565b6135f56040830184612dd4565b949350505050565b5f6040820190506136105f830185612f07565b61361d6020830184612dd4565b9392505050565b5f60a0820190506136375f830188612e89565b6136446020830187612e89565b6136516040830186612e89565b61365e6060830185612dd4565b61366b6080830184612f07565b9695505050505050565b5f819050919050565b5f819050919050565b5f6136a161369c61369784613675565b61367e565b612e4c565b9050919050565b6136b181613687565b82525050565b5f6040820190506136ca5f8301856136a8565b6136d76020830184612dd4565b9392505050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52601260045260245ffd5b5f60408201905061371e5f830185612dd4565b61372b6020830184612dd4565b9392505050565b5f819050919050565b5f61375561375061374b84613732565b61367e565b612e4c565b9050919050565b6137658161373b565b82525050565b5f60408201905061377e5f83018561375c565b61378b6020830184612dd4565b9392505050565b5f6080820190506137a55f830187612e89565b6137b26020830186612e58565b6137bf6040830185612e89565b6137cc6060830184612e89565b95945050505050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52602160045260245ffd5b7f4e487b71000000000000000000000000000000000000000000000000000000005f52603260045260245ffd5b5f61383982612d30565b915061384483612d30565b925082613854576138536136de565b5b828204905092915050565b5f61386982613341565b915061387483613341565b9250828203905079ffffffffffffffffffffffffffffffffffffffffffffffffffff8111156138a6576138a5613535565b5b92915050565b5f819050919050565b5f6138cf6138ca6138c5846138ac565b61367e565b612e4c565b9050919050565b6138df816138b5565b82525050565b5f6040820190506138f85f8301856138d6565b6139056020830184612dd4565b9392505050565b5f61391682613341565b915061392183613341565b9250828201905079ffffffffffffffffffffffffffffffffffffffffffffffffffff81111561395357613952613535565b5b9291505056fea2646970667358221220b6b5fd583e94fb1a15ca259311e79ab701e955cd1dacf4e9bccc915c4039d2b164736f6c634300081c0033";
const isSuperArgs = (xs) => xs.length > 1;
export class SRADT__factory extends ContractFactory {
    constructor(...args) {
        if (isSuperArgs(args)) {
            super(...args);
        }
        else {
            super(_abi, _bytecode, args[0]);
        }
    }
    getDeployTransaction(_owner, overrides) {
        return super.getDeployTransaction(_owner, overrides || {});
    }
    ;
    deploy(_owner, overrides) {
        return super.deploy(_owner, overrides || {});
    }
    connect(runner) {
        return super.connect(runner);
    }
    static bytecode = _bytecode;
    static abi = _abi;
    static createInterface() {
        return new Interface(_abi);
    }
    attach(address) {
        return super.attach(address);
    }
    static connect(address, runner) {
        return new Contract(address, _abi, runner);
    }
}
//# sourceMappingURL=SRADT__factory.js.map