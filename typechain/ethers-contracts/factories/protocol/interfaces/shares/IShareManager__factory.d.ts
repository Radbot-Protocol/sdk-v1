import { type ContractRunner } from "ethers";
import type { IShareManager, IShareManagerInterface } from "../../../../protocol/interfaces/shares/IShareManager.js";
export declare class IShareManager__factory {
    static readonly abi: readonly [{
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
            readonly name: "totalActiveShares";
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
    }];
    static createInterface(): IShareManagerInterface;
    static connect(address: string, runner?: ContractRunner | null): IShareManager;
}
//# sourceMappingURL=IShareManager__factory.d.ts.map