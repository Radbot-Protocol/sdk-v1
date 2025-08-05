import { type ContractRunner } from "ethers";
import type { IReferralManager, IReferralManagerInterface } from "../../../../protocol/interfaces/referral/IReferralManager.js";
export declare class IReferralManager__factory {
    static readonly abi: readonly [{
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
            readonly name: "_user";
            readonly type: "address";
        }];
        readonly name: "hasReferrer";
        readonly outputs: readonly [{
            readonly internalType: "bool";
            readonly name: "hasReferrer";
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
    }];
    static createInterface(): IReferralManagerInterface;
    static connect(address: string, runner?: ContractRunner | null): IReferralManager;
}
//# sourceMappingURL=IReferralManager__factory.d.ts.map