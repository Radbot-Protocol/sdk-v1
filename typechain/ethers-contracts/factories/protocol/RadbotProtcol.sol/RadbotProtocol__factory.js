import { Contract, ContractFactory, Interface } from "ethers";
const _abi = [
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "_owner",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "_priceOracle",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "_usdcToken",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "_radtToken",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "_sRADTToken",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "_referralManager",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "_historyManager",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "_shareManager",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "_radBotPool",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "_treasuryVault",
                "type": "address"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "inputs": [],
        "name": "AccessControlBadConfirmation",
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
                "internalType": "bytes32",
                "name": "neededRole",
                "type": "bytes32"
            }
        ],
        "name": "AccessControlUnauthorizedAccount",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "AccountAlreadyExists",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "AccountDoesNotExist",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "ArrayLengthMismatch",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "InsufficientPayment",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "InsufficientShares",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "InsufficientYieldBuffer",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "InvalidAmount",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "InvalidReferrer",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "InvalidShareId",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "InvalidSlippage",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "InvalidUsername",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "InvalidYieldPercentage",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "NoActiveShares",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "NoYieldToClaim",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "NotAuthorized",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "OracleNotSet",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "ReentrancyGuardReentrantCall",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "token",
                "type": "address"
            }
        ],
        "name": "SafeERC20FailedOperation",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "SelfReferralNotAllowed",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "ShareAlreadyRedeemed",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "ShareCapExceeded",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "ShareRedemptionTooEarly",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "SlippageExceeded",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "UserNotRegistered",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "UsernameAlreadyTaken",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "YieldClaimTooEarly",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "ZeroAddress",
        "type": "error"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "user",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "bytes16",
                "name": "username",
                "type": "bytes16"
            }
        ],
        "name": "AccountCreated",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "user",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "bool",
                "name": "isActive",
                "type": "bool"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "activeShares",
                "type": "uint256"
            }
        ],
        "name": "ActiveUserStatusChanged",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "admin",
                "type": "address"
            }
        ],
        "name": "AdminAdded",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "admin",
                "type": "address"
            }
        ],
        "name": "AdminRemoved",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "user",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "delegate",
                "type": "address"
            }
        ],
        "name": "DelegateSet",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": false,
                "internalType": "address",
                "name": "newTreasury",
                "type": "address"
            }
        ],
        "name": "FeeTreasuryUpdated",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "totalReferrers",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "totalBonusAmount",
                "type": "uint256"
            }
        ],
        "name": "ReferralBonusDistributed",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "referee",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "referrer",
                "type": "address"
            }
        ],
        "name": "ReferralRelationshipEstablished",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "referrer",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "ReferralRewardClaimed",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "referee",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "referrer",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "rewardAmount",
                "type": "uint256"
            }
        ],
        "name": "ReferralUsed",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "role",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "previousAdminRole",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "newAdminRole",
                "type": "bytes32"
            }
        ],
        "name": "RoleAdminChanged",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "role",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "account",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "sender",
                "type": "address"
            }
        ],
        "name": "RoleGranted",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "role",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "account",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "sender",
                "type": "address"
            }
        ],
        "name": "RoleRevoked",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "user",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "shareAmount",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "totalCost",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "fees",
                "type": "uint256"
            }
        ],
        "name": "SharesBought",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "user",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "shareId",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "shareAmount",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "redeemValue",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "fees",
                "type": "uint256"
            }
        ],
        "name": "SharesRedeemed",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "newBuffer",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "bool",
                "name": "isAddition",
                "type": "bool"
            }
        ],
        "name": "YieldBufferUpdated",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "user",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "YieldClaimed",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "totalUsers",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "totalYieldAmount",
                "type": "uint256"
            }
        ],
        "name": "YieldDistributed",
        "type": "event"
    },
    {
        "inputs": [],
        "name": "ADMIN_ROLE",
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
        "inputs": [],
        "name": "BASIS_POINTS",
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
        "inputs": [],
        "name": "DEFAULT_ADMIN_ROLE",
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
        "inputs": [],
        "name": "FEE_PERCENTAGE",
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
        "inputs": [],
        "name": "MAX_SHARES",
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
        "inputs": [],
        "name": "REFERRAL_BONUS_PERCENTAGE",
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
        "inputs": [],
        "name": "YIELD_CLAIM_DELAY",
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
                "name": "_user",
                "type": "address"
            }
        ],
        "name": "accountExists",
        "outputs": [
            {
                "internalType": "bool",
                "name": "exists",
                "type": "bool"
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
            }
        ],
        "name": "accounts",
        "outputs": [
            {
                "internalType": "bytes16",
                "name": "username",
                "type": "bytes16"
            },
            {
                "internalType": "bool",
                "name": "exists",
                "type": "bool"
            },
            {
                "internalType": "uint256",
                "name": "totalYieldEarned",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "firstSharePurchase",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "delegate",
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
                "name": "_admin",
                "type": "address"
            }
        ],
        "name": "addAdmin",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "_shareAmount",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "_maxUSDCAmount",
                "type": "uint256"
            }
        ],
        "name": "buyShares",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address[]",
                "name": "_addresses",
                "type": "address[]"
            }
        ],
        "name": "checkActiveStatus",
        "outputs": [
            {
                "internalType": "bool[]",
                "name": "statuses",
                "type": "bool[]"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "claimReferralRewards",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "claimYield",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "bytes16",
                "name": "_username",
                "type": "bytes16"
            },
            {
                "internalType": "address",
                "name": "_referrer",
                "type": "address"
            }
        ],
        "name": "createAccount",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "name": "delegateToUser",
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
                "internalType": "address[]",
                "name": "_users",
                "type": "address[]"
            },
            {
                "internalType": "uint256[]",
                "name": "_bonusAmounts",
                "type": "uint256[]"
            }
        ],
        "name": "distributeReferralBonuses",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address[]",
                "name": "_addresses",
                "type": "address[]"
            }
        ],
        "name": "filterActiveUsers",
        "outputs": [
            {
                "internalType": "address[]",
                "name": "activeUsers",
                "type": "address[]"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "getAvailableShares",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "available",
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
                "name": "_delegate",
                "type": "address"
            }
        ],
        "name": "getDelegateUser",
        "outputs": [
            {
                "internalType": "address",
                "name": "userAddress",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "role",
                "type": "bytes32"
            }
        ],
        "name": "getRoleAdmin",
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
                "internalType": "uint256",
                "name": "_shareAmount",
                "type": "uint256"
            }
        ],
        "name": "getSharePurchaseCost",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            },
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
                "name": "_shareAmount",
                "type": "uint256"
            }
        ],
        "name": "getShareRedemptionCost",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            },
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
                "name": "_address",
                "type": "address"
            }
        ],
        "name": "getUserAccountInfo",
        "outputs": [
            {
                "internalType": "bytes16",
                "name": "username",
                "type": "bytes16"
            },
            {
                "internalType": "uint256",
                "name": "totalYieldEarned",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "firstSharePurchase",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "delegate",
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
                "name": "_user",
                "type": "address"
            }
        ],
        "name": "getUserActiveShares",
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
                "name": "_user",
                "type": "address"
            }
        ],
        "name": "getUserHistory",
        "outputs": [
            {
                "components": [
                    {
                        "internalType": "uint256",
                        "name": "totalEarnings",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "totalSpending",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "totalSharesBought",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "totalSharesRedeemed",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "avgBuyPrice",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "avgSellPrice",
                        "type": "uint256"
                    },
                    {
                        "internalType": "int256",
                        "name": "netProfit",
                        "type": "int256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "lastUpdateTime",
                        "type": "uint256"
                    }
                ],
                "internalType": "struct IUserFinancialSummary.UserFinancialSummary",
                "name": "",
                "type": "tuple"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "_user",
                "type": "address"
            }
        ],
        "name": "getUserReferralInfo",
        "outputs": [
            {
                "internalType": "address[]",
                "name": "referrals",
                "type": "address[]"
            },
            {
                "internalType": "uint256",
                "name": "totalCount",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "role",
                "type": "bytes32"
            },
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            }
        ],
        "name": "grantRole",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "role",
                "type": "bytes32"
            },
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            }
        ],
        "name": "hasRole",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "historyManager",
        "outputs": [
            {
                "internalType": "contract IHistoryManager",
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
                "name": "",
                "type": "address"
            }
        ],
        "name": "isActiveUser",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "_user",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "_delegate",
                "type": "address"
            }
        ],
        "name": "isDelegate",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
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
            }
        ],
        "name": "isRegisteredUser",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "_user",
                "type": "address"
            }
        ],
        "name": "isUserActive",
        "outputs": [
            {
                "internalType": "bool",
                "name": "isActive",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "maxSlippageBPS",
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
        "inputs": [],
        "name": "priceOracle",
        "outputs": [
            {
                "internalType": "contract IStaticOracle",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "radBotPool",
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
        "name": "radtToken",
        "outputs": [
            {
                "internalType": "contract IERC20",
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
                "internalType": "uint256",
                "name": "_shareId",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "_minUSDCAmount",
                "type": "uint256"
            }
        ],
        "name": "redeemShares",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "referralManager",
        "outputs": [
            {
                "internalType": "contract IReferralManager",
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
                "name": "_admin",
                "type": "address"
            }
        ],
        "name": "removeAdmin",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "role",
                "type": "bytes32"
            },
            {
                "internalType": "address",
                "name": "callerConfirmation",
                "type": "address"
            }
        ],
        "name": "renounceRole",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "role",
                "type": "bytes32"
            },
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            }
        ],
        "name": "revokeRole",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "sRADTToken",
        "outputs": [
            {
                "internalType": "contract IsRADT",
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
                "name": "_delegate",
                "type": "address"
            }
        ],
        "name": "setDelegate",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "_priceOracle",
                "type": "address"
            }
        ],
        "name": "setPriceOracle",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "shareManager",
        "outputs": [
            {
                "internalType": "contract IShareManager",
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
                "internalType": "bytes4",
                "name": "interfaceId",
                "type": "bytes4"
            }
        ],
        "name": "supportsInterface",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "totalActiveUsers",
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
        "inputs": [],
        "name": "totalSharesIssued",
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
        "inputs": [],
        "name": "totalUsers",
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
        "inputs": [],
        "name": "treasuryVault",
        "outputs": [
            {
                "internalType": "contract ITreasuryVault",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "twapPeriod",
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
        "inputs": [
            {
                "internalType": "address",
                "name": "_newOracle",
                "type": "address"
            },
            {
                "internalType": "uint32",
                "name": "_newTwapPeriod",
                "type": "uint32"
            },
            {
                "internalType": "uint256",
                "name": "_newMaxSlippageBPS",
                "type": "uint256"
            }
        ],
        "name": "updateOracleConfig",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address[]",
                "name": "_users",
                "type": "address[]"
            },
            {
                "internalType": "uint256[]",
                "name": "_yieldAmounts",
                "type": "uint256[]"
            }
        ],
        "name": "updateYield",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "usdcToken",
        "outputs": [
            {
                "internalType": "contract IERC20",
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
                "internalType": "bytes16",
                "name": "",
                "type": "bytes16"
            }
        ],
        "name": "usernameTaken",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    }
];
const _bytecode = "0x6101806040526103e8600455601e60055f6101000a81548163ffffffff021916908363ffffffff1602179055505f60065534801561003b575f5ffd5b5060405161712e38038061712e833981810160405281019061005d9190610673565b600180819055505f73ffffffffffffffffffffffffffffffffffffffff168673ffffffffffffffffffffffffffffffffffffffff1614806100c957505f73ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff16145b806100ff57505f73ffffffffffffffffffffffffffffffffffffffff168a73ffffffffffffffffffffffffffffffffffffffff16145b8061013557505f73ffffffffffffffffffffffffffffffffffffffff168973ffffffffffffffffffffffffffffffffffffffff16145b8061016b57505f73ffffffffffffffffffffffffffffffffffffffff168873ffffffffffffffffffffffffffffffffffffffff16145b806101a157505f73ffffffffffffffffffffffffffffffffffffffff168773ffffffffffffffffffffffffffffffffffffffff16145b806101d757505f73ffffffffffffffffffffffffffffffffffffffff168573ffffffffffffffffffffffffffffffffffffffff16145b8061020d57505f73ffffffffffffffffffffffffffffffffffffffff168473ffffffffffffffffffffffffffffffffffffffff16145b8061024357505f73ffffffffffffffffffffffffffffffffffffffff168373ffffffffffffffffffffffffffffffffffffffff16145b8061027957505f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16145b156102b0576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b8860025f6101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff1602179055508773ffffffffffffffffffffffffffffffffffffffff166101208173ffffffffffffffffffffffffffffffffffffffff16815250508673ffffffffffffffffffffffffffffffffffffffff166101408173ffffffffffffffffffffffffffffffffffffffff16815250508573ffffffffffffffffffffffffffffffffffffffff166101608173ffffffffffffffffffffffffffffffffffffffff16815250508473ffffffffffffffffffffffffffffffffffffffff1660e08173ffffffffffffffffffffffffffffffffffffffff16815250508373ffffffffffffffffffffffffffffffffffffffff166101008173ffffffffffffffffffffffffffffffffffffffff16815250508273ffffffffffffffffffffffffffffffffffffffff1660c08173ffffffffffffffffffffffffffffffffffffffff16815250508173ffffffffffffffffffffffffffffffffffffffff1660a08173ffffffffffffffffffffffffffffffffffffffff16815250508073ffffffffffffffffffffffffffffffffffffffff1660808173ffffffffffffffffffffffffffffffffffffffff16815250506104a65f5f1b8b6104b660201b60201c565b505050505050505050505061074c565b5f6104c783836105ab60201b60201c565b6105a15760015f5f8581526020019081526020015f205f015f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f6101000a81548160ff02191690831515021790555061053e61060e60201b60201c565b73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16847f2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d60405160405180910390a4600190506105a5565b5f90505b92915050565b5f5f5f8481526020019081526020015f205f015f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f9054906101000a900460ff16905092915050565b5f33905090565b5f5ffd5b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f61064282610619565b9050919050565b61065281610638565b811461065c575f5ffd5b50565b5f8151905061066d81610649565b92915050565b5f5f5f5f5f5f5f5f5f5f6101408b8d03121561069257610691610615565b5b5f61069f8d828e0161065f565b9a505060206106b08d828e0161065f565b99505060406106c18d828e0161065f565b98505060606106d28d828e0161065f565b97505060806106e38d828e0161065f565b96505060a06106f48d828e0161065f565b95505060c06107058d828e0161065f565b94505060e06107168d828e0161065f565b9350506101006107288d828e0161065f565b92505061012061073a8d828e0161065f565b9150509295989b9194979a5092959850565b60805160a05160c05160e051610100516101205161014051610160516168996108955f395f8181611140015281816113d601526131d201525f8181610be50152818161217201528181612e0f015281816144060152614a4501525f818161103e01528181612fca015281816144270152614a6601525f8181610e8e015281816114760152818161152d01528181611692015281816119a101528181611ae3015281816125e301528181613272015261332901525f8181610c9501528181610d69015281816116b601528181612bb4015281816139a701528181613dd8015261408301525f818161129301528181611c5201528181611dbb015281816124da0152818161309a01528181613d05015261468101525f81816111160152612fa801525f8181610e060152818161134e015281816119100152818161274e015261301101526168995ff3fe608060405234801561000f575f5ffd5b5060043610610380575f3560e01c80635fec5d0b116101dc578063af8b1c6f1161010d578063d3552712116100ab578063e1f1c4a71161007a578063e1f1c4a714610aec578063f620732614610b0a578063fab2cb3614610b28578063fb93d98814610b4657610380565b8063d355271214610a53578063d547741f14610a84578063d58f4cba14610aa0578063dfdb54ae14610abc57610380565b8063bff1f9e1116100e7578063bff1f9e1146109cd578063c044bfb5146109eb578063ca5eb5e114610a1b578063d01bd32014610a3757610380565b8063af8b1c6f14610977578063b63dad0314610995578063beebc5da146109b157610380565b8063817bc0cb1161017a5780639939655c116101545780639939655c146108ef5780639ee20b151461090b578063a217fddf1461093b578063acbca7e21461095957610380565b8063817bc0cb1461087157806391d148541461088f578063970da88f146108bf57610380565b80636cc2ff5e116101b65780636cc2ff5e146107d7578063704802751461080757806375b238fc1461082357806375cd51ed1461084157610380565b80635fec5d0b1461075957806361339e0c1461078957806362d4f29a146107b957610380565b8063248a9ca3116102b6578063406cf22911610254578063530e784f1161022e578063530e784f146106b95780635b28c645146106d55780635c60173d146107075780635e5c06e21461072557610380565b8063406cf2291461064f5780634202d214146106595780634fb3d3b11461068957610380565b80632ccd9623116102905780632ccd9623146105db5780632f2ff15d146105f957806336568abe146106155780633e8ff57b1461063157610380565b8063248a9ca31461056f5780632630c12f1461059f5780632970aac4146105bd57610380565b806316b7addf116103235780631911687a116102fd5780631911687a146104e75780631e694b29146105055780631f5bdf5d146105235780631f6a11151461055357610380565b806316b7addf1461047d5780631785f53c146104ad57806318cc31c3146104c957610380565b806305eaab4b1161035f57806305eaab4b146103f05780630cc06221146103fa57806311eac8551461042d57806313255fdf1461044b57610380565b80620b46f81461038457806301ffc9a7146103a25780630277a4c0146103d2575b5f5ffd5b61038c610b64565b6040516103999190614cfe565b60405180910390f35b6103bc60048036038101906103b79190614d7d565b610b6a565b6040516103c99190614dc2565b60405180910390f35b6103da610be3565b6040516103e79190614e55565b60405180910390f35b6103f8610c07565b005b610414600480360381019061040f9190614ea9565b610f9d565b6040516104249493929190614f1d565b60405180910390f35b61043561103c565b6040516104429190614e55565b60405180910390f35b61046560048036038101906104609190614f8a565b611060565b60405161047493929190614fb5565b60405180910390f35b61049760048036038101906104929190615014565b611079565b6040516104a49190614dc2565b60405180910390f35b6104c760048036038101906104c29190614ea9565b611096565b005b6104d1611114565b6040516104de919061503f565b60405180910390f35b6104ef611138565b6040516104fc9190614cfe565b60405180910390f35b61050d61113e565b60405161051a9190615078565b60405180910390f35b61053d60048036038101906105389190614ea9565b611162565b60405161054a9190614dc2565b60405180910390f35b61056d60048036038101906105689190615091565b61117f565b005b61058960048036038101906105849190615102565b61164f565b604051610596919061513c565b60405180910390f35b6105a761166b565b6040516105b49190615175565b60405180910390f35b6105c5611690565b6040516105d291906151ae565b60405180910390f35b6105e36116b4565b6040516105f091906151e7565b60405180910390f35b610613600480360381019061060e9190615200565b6116d8565b005b61062f600480360381019061062a9190615200565b6116fa565b005b610639611775565b6040516106469190614cfe565b60405180910390f35b61065761177b565b005b610673600480360381019061066e9190614ea9565b611ab0565b6040516106809190614dc2565b60405180910390f35b6106a3600480360381019061069e9190614ea9565b611acd565b6040516106b09190615305565b60405180910390f35b6106d360048036038101906106ce9190614ea9565b611b82565b005b6106ef60048036038101906106ea9190614f8a565b611c37565b6040516106fe93929190614fb5565b60405180910390f35b61070f611c50565b60405161071c919061533f565b60405180910390f35b61073f600480360381019061073a9190614ea9565b611c74565b604051610750959493929190615358565b60405180910390f35b610773600480360381019061076e91906153a9565b611cdd565b6040516107809190614dc2565b60405180910390f35b6107a3600480360381019061079e9190614ea9565b611dac565b6040516107b09190614cfe565b60405180910390f35b6107c1611e59565b6040516107ce9190614cfe565b60405180910390f35b6107f160048036038101906107ec9190615448565b611e5f565b6040516107fe919061554a565b60405180910390f35b610821600480360381019061081c9190614ea9565b612077565b005b61082b6120f5565b604051610838919061513c565b60405180910390f35b61085b60048036038101906108569190614ea9565b612119565b6040516108689190614dc2565b60405180910390f35b61087961216e565b6040516108869190614cfe565b60405180910390f35b6108a960048036038101906108a49190615200565b612234565b6040516108b69190614dc2565b60405180910390f35b6108d960048036038101906108d49190614ea9565b612297565b6040516108e6919061503f565b60405180910390f35b610909600480360381019061090491906155bf565b6122c7565b005b61092560048036038101906109209190614ea9565b6126ee565b6040516109329190614dc2565b60405180910390f35b610943612740565b604051610950919061513c565b60405180910390f35b610961612746565b60405161096e9190614cfe565b60405180910390f35b61097f61274c565b60405161098c919061565d565b60405180910390f35b6109af60048036038101906109aa9190615676565b612770565b005b6109cb60048036038101906109c69190615091565b612d48565b005b6109d561344a565b6040516109e29190614cfe565b60405180910390f35b610a056004803603810190610a009190615448565b613450565b604051610a12919061576b565b60405180910390f35b610a356004803603810190610a309190614ea9565b61355a565b005b610a516004803603810190610a4c91906157c4565b61385e565b005b610a6d6004803603810190610a689190614ea9565b613996565b604051610a7b929190615814565b60405180910390f35b610a9e6004803603810190610a999190615200565b613a6e565b005b610aba6004803603810190610ab591906155bf565b613a90565b005b610ad66004803603810190610ad19190614ea9565b614151565b604051610ae3919061503f565b60405180910390f35b610af46141b6565b604051610b019190614cfe565b60405180910390f35b610b126141bc565b604051610b1f9190615851565b60405180910390f35b610b306141d1565b604051610b3d9190614cfe565b60405180910390f35b610b4e6141d7565b604051610b5b9190614cfe565b60405180910390f35b6101f481565b5f7f7965db0b000000000000000000000000000000000000000000000000000000007bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916827bffffffffffffffffffffffffffffffffffffffffffffffffffffffff19161480610bdc5750610bdb826141dc565b5b9050919050565b7f000000000000000000000000000000000000000000000000000000000000000081565b610c0f614245565b60075f3373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f0160109054906101000a900460ff16610c92576040517fe76ea87f00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166369a69e29336040518263ffffffff1660e01b8152600401610cec919061503f565b602060405180830381865afa158015610d07573d5f5f3e3d5ffd5b505050506040513d601f19601f82011682018060405250810190610d2b919061587e565b90505f8103610d66576040517fb2b8dcdc00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff1663e7b752a633846040518363ffffffff1660e01b8152600401610dc29291906158a9565b6020604051808303815f875af1158015610dde573d5f5f3e3d5ffd5b505050506040513d601f19601f82011682018060405250810190610e02919061587e565b90507f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff16639e1a00aa33836040518363ffffffff1660e01b8152600401610e5f9291906158a9565b5f604051808303815f87803b158015610e76575f5ffd5b505af1158015610e88573d5f5f3e3d5ffd5b505050507f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166398df24ad336001845f5f42604051602001610edf9190615944565b604051602081830303815290604052805190602001206040518763ffffffff1660e01b8152600401610f1696959493929190615a15565b5f604051808303815f87803b158015610f2d575f5ffd5b505af1158015610f3f573d5f5f3e3d5ffd5b505050503373ffffffffffffffffffffffffffffffffffffffff167f5be4d22009fea85381595ed91090bc5c0bc92a93fe07ed7472c5888eb1993f8382604051610f899190614cfe565b60405180910390a25050610f9b61428b565b565b5f5f5f5f5f610fab86614294565b90505f60075f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f209050805f015f9054906101000a900460801b81600101548260020154836003015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff16955095509550955050509193509193565b7f000000000000000000000000000000000000000000000000000000000000000081565b5f5f5f61106c846143c2565b9250925092509193909250565b6008602052805f5260405f205f915054906101000a900460ff1681565b5f5f1b6110a2816144fc565b6110cc7fa49807205ce4d355092ef5a8a18f56e8913cf4a201fbe287825b095693c2177583614510565b508173ffffffffffffffffffffffffffffffffffffffff167fa3b62bc36326052d97ea62d63c3d60308ed4c3ea8ac079dd8499f1e9c4f80c0f60405160405180910390a25050565b7f000000000000000000000000000000000000000000000000000000000000000081565b60045481565b7f000000000000000000000000000000000000000000000000000000000000000081565b600a602052805f5260405f205f915054906101000a900460ff1681565b611187614245565b60075f3373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f0160109054906101000a900460ff1661120a576040517fe76ea87f00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f73ffffffffffffffffffffffffffffffffffffffff1660025f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1603611290576040517ff8794e0400000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff16637ac2a52033856040518363ffffffff1660e01b81526004016112ec9291906158a9565b60408051808303815f875af1158015611307573d5f5f3e3d5ffd5b505050506040513d601f19601f8201168201806040525081019061132b9190615a74565b5090505f5f5f61133a846143c2565b92509250925061134c818660016145f9565b7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff16639e1a00aa33856040518363ffffffff1660e01b81526004016113a79291906158a9565b5f604051808303815f87803b1580156113be575f5ffd5b505af11580156113d0573d5f5f3e3d5ffd5b505050507f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166379cc679033866040518363ffffffff1660e01b815260040161142f9291906158a9565b5f604051808303815f87803b158015611446575f5ffd5b505af1158015611458573d5f5f3e3d5ffd5b505050508360035f82825461146d9190615adf565b925050819055507f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166398df24ad336004868886426040516020016114c79190615b5c565b604051602081830303815290604052805190602001206040518763ffffffff1660e01b81526004016114fe96959493929190615b81565b5f604051808303815f87803b158015611515575f5ffd5b505af1158015611527573d5f5f3e3d5ffd5b505050507f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166398df24ad336003855f5f4260405160200161157e9190615c2a565b604051602081830303815290604052805190602001206040518763ffffffff1660e01b81526004016115b596959493929190615a15565b5f604051808303815f87803b1580156115cc575f5ffd5b505af11580156115de573d5f5f3e3d5ffd5b505050506115eb3361467e565b3373ffffffffffffffffffffffffffffffffffffffff167f707ef029985e5ec15bed758a700db482925d01dcd62ad511cc4d985ed5c466c4878686866040516116379493929190615c4f565b60405180910390a25050505061164b61428b565b5050565b5f5f5f8381526020019081526020015f20600101549050919050565b60025f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1681565b7f000000000000000000000000000000000000000000000000000000000000000081565b7f000000000000000000000000000000000000000000000000000000000000000081565b6116e18261164f565b6116ea816144fc565b6116f48383614911565b50505050565b6117026149fa565b73ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff1614611766576040517f6697b23200000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b6117708282614510565b505050565b6103e881565b611783614245565b60075f3373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f0160109054906101000a900460ff16611806576040517fe76ea87f00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f60075f3373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f2090505f816002015403611883576040517f5390169100000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b603c81600201546118949190615c92565b4210156118cd576040517f5390169100000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f816001015490505f810361190e576040517fb2b8dcdc00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff16639e1a00aa33836040518363ffffffff1660e01b81526004016119699291906158a9565b5f604051808303815f87803b158015611980575f5ffd5b505af1158015611992573d5f5f3e3d5ffd5b505050505f82600101819055507f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166398df24ad336005845f5f426040516020016119f29190615d0f565b604051602081830303815290604052805190602001206040518763ffffffff1660e01b8152600401611a2996959493929190615a15565b5f604051808303815f87803b158015611a40575f5ffd5b505af1158015611a52573d5f5f3e3d5ffd5b505050503373ffffffffffffffffffffffffffffffffffffffff167fc04825ba3f383b602255d2a13065a68e325c65c9e0ed5d031ea2b06f641873af82604051611a9c9190614cfe565b60405180910390a25050611aae61428b565b565b600b602052805f5260405f205f915054906101000a900460ff1681565b611ad5614ca9565b5f611adf83614294565b90507f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff1663a21f7188826040518263ffffffff1660e01b8152600401611b3a919061503f565b61010060405180830381865afa158015611b56573d5f5f3e3d5ffd5b505050506040513d601f19601f82011682018060405250810190611b7a9190615eb1565b915050919050565b5f5f1b611b8e816144fc565b5f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff1603611bf3576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b8160025f6101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff1602179055505050565b5f5f5f611c4384614a01565b9250925092509193909250565b7f000000000000000000000000000000000000000000000000000000000000000081565b6007602052805f5260405f205f91509050805f015f9054906101000a900460801b90805f0160109054906101000a900460ff1690806001015490806002015490806003015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff16905085565b5f8173ffffffffffffffffffffffffffffffffffffffff1660075f8573ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f206003015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16148015611da457505f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff1614155b905092915050565b5f5f611db783614294565b90507f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff1663e369a7bf826040518263ffffffff1660e01b8152600401611e12919061503f565b602060405180830381865afa158015611e2d573d5f5f3e3d5ffd5b505050506040513d601f19601f82011682018060405250810190611e51919061587e565b915050919050565b610bb881565b60605f5f90505f5f90505b84849050811015611f0757600b5f868684818110611e8b57611e8a615edd565b5b9050602002016020810190611ea09190614ea9565b73ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f9054906101000a900460ff1615611efa578180611ef690615f0a565b9250505b8080600101915050611e6a565b508067ffffffffffffffff811115611f2257611f21615d48565b5b604051908082528060200260200182016040528015611f505781602001602082028036833780820191505090505b5091505f5f90505f5f90505b8585905081101561206e57600b5f878784818110611f7d57611f7c615edd565b5b9050602002016020810190611f929190614ea9565b73ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f9054906101000a900460ff161561206157858582818110611ff057611fef615edd565b5b90506020020160208101906120059190614ea9565b84838151811061201857612017615edd565b5b602002602001019073ffffffffffffffffffffffffffffffffffffffff16908173ffffffffffffffffffffffffffffffffffffffff1681525050818061205d90615f0a565b9250505b8080600101915050611f5c565b50505092915050565b5f5f1b612083816144fc565b6120ad7fa49807205ce4d355092ef5a8a18f56e8913cf4a201fbe287825b095693c2177583614911565b508173ffffffffffffffffffffffffffffffffffffffff167f44d6d25963f097ad14f29f06854a01f575648a1ef82f30e562ccd3889717e33960405160405180910390a25050565b7fa49807205ce4d355092ef5a8a18f56e8913cf4a201fbe287825b095693c2177581565b5f60075f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f0160109054906101000a900460ff169050919050565b5f5f7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff1663313ce5676040518163ffffffff1660e01b8152600401602060405180830381865afa1580156121d9573d5f5f3e3d5ffd5b505050506040513d601f19601f820116820180604052508101906121fd9190615f87565b60ff1690505f81600a61221091906160e1565b6103e861221d919061612b565b90506003548161222d9190615adf565b9250505090565b5f5f5f8481526020019081526020015f205f015f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f9054906101000a900460ff16905092915050565b6009602052805f5260405f205f915054906101000a900473ffffffffffffffffffffffffffffffffffffffff1681565b7fa49807205ce4d355092ef5a8a18f56e8913cf4a201fbe287825b095693c217756122f1816144fc565b828290508585905014612330576040517fa24a13a600000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f858590500361236c576040517f2c5211c600000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f5f90505f5f90505f5f90505b878790508110156126ab575f88888381811061239857612397615edd565b5b90506020020160208101906123ad9190614ea9565b90505f8787848181106123c3576123c2615edd565b5b9050602002013590505f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff160361240657505061269e565b5f810361241457505061269e565b60075f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f0160109054906101000a900460ff16612497576040517f2163950f00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f60075f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f2090505f7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff1663e369a7bf856040518263ffffffff1660e01b8152600401612531919061503f565b602060405180830381865afa15801561254c573d5f5f3e3d5ffd5b505050506040513d601f19601f82011682018060405250810190612570919061587e565b90505f81036125ab576040517fd7d0b56f00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b82826001015f8282546125be9190615c92565b9250508190555082866125d19190615c92565b955086806125de90615f0a565b9750507f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166398df24ad855f865f5f428b604051602001612635929190616245565b604051602081830303815290604052805190602001206040518763ffffffff1660e01b815260040161266c96959493929190615a15565b5f604051808303815f87803b158015612683575f5ffd5b505af1158015612695573d5f5f3e3d5ffd5b50505050505050505b8080600101915050612379565b507ffe4996cd48c364c468cee70dd6b9061874ff01b05c5ea49311cbcabd9b9cb61582826040516126dd929190616286565b60405180910390a150505050505050565b5f600b5f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f9054906101000a900460ff169050919050565b5f5f1b81565b600c5481565b7f000000000000000000000000000000000000000000000000000000000000000081565b60075f3373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f0160109054906101000a900460ff16156127f4576040517f69783db700000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f60801b6fffffffffffffffffffffffffffffffff1916826fffffffffffffffffffffffffffffffff191603612856576040517f50ef328800000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b60085f836fffffffffffffffffffffffffffffffff19166fffffffffffffffffffffffffffffffff191681526020019081526020015f205f9054906101000a900460ff16156128d1576040517f9e9987d900000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b8160075f3373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f015f6101000a8154816fffffffffffffffffffffffffffffffff021916908360801c0217905550600160075f3373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f0160106101000a81548160ff0219169083151502179055505f60075f3373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20600101819055505f60075f3373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20600201819055505f60075f3373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f206003015f6101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff1602179055505f73ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff1614612c3b573373ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff1603612b2f576040517f83463f4a00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b60075f8273ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f0160109054906101000a900460ff16612bb2576040517f6110422800000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff1663a396bb4233836040518363ffffffff1660e01b8152600401612c0d9291906162ad565b5f604051808303815f87803b158015612c24575f5ffd5b505af1158015612c36573d5f5f3e3d5ffd5b505050505b600160085f846fffffffffffffffffffffffffffffffff19166fffffffffffffffffffffffffffffffff191681526020019081526020015f205f6101000a81548160ff0219169083151502179055506001600a5f3373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f6101000a81548160ff02191690831515021790555060065f815480929190612cf190615f0a565b91905055503373ffffffffffffffffffffffffffffffffffffffff167f7852e1ae0c5eec4bc43d89edd16defb0548b435be42be52aa05994123260664c83604051612d3c91906162d4565b60405180910390a25050565b612d50614245565b60075f3373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f0160109054906101000a900460ff16612dd3576040517fe76ea87f00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f8203612e0c576040517f2c5211c600000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff1663313ce5676040518163ffffffff1660e01b8152600401602060405180830381865afa158015612e76573d5f5f3e3d5ffd5b505050506040513d601f19601f82011682018060405250810190612e9a9190615f87565b60ff16905080600a612eac91906160e1565b6103e8612eb9919061612b565b83600354612ec79190615c92565b1115612eff576040517f5b33d68600000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f73ffffffffffffffffffffffffffffffffffffffff1660025f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1603612f85576040517ff8794e0400000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f5f5f612f9186614a01565b925092509250612fa281865f6145f9565b61300f337f0000000000000000000000000000000000000000000000000000000000000000857f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff16614b3b909392919063ffffffff16565b7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166302842a2c33846040518363ffffffff1660e01b815260040161306a9291906158a9565b5f604051808303815f87803b158015613081575f5ffd5b505af1158015613093573d5f5f3e3d5ffd5b505050505f7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166371dac329338988600a6130e391906160e1565b6040518463ffffffff1660e01b8152600401613101939291906162ed565b6020604051808303815f875af115801561311d573d5f5f3e3d5ffd5b505050506040513d601f19601f82011682018060405250810190613141919061587e565b90505f60075f3373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f2060020154036131d0574260075f3373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20600201819055505b7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166340c10f1933896040518363ffffffff1660e01b815260040161322b9291906158a9565b5f604051808303815f87803b158015613242575f5ffd5b505af1158015613254573d5f5f3e3d5ffd5b505050508660035f8282546132699190615c92565b925050819055507f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166398df24ad336002878b87426040516020016132c3919061636c565b604051602081830303815290604052805190602001206040518763ffffffff1660e01b81526004016132fa96959493929190615b81565b5f604051808303815f87803b158015613311575f5ffd5b505af1158015613323573d5f5f3e3d5ffd5b505050507f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166398df24ad336003865f5f4260405160200161337a91906163db565b604051602081830303815290604052805190602001206040518763ffffffff1660e01b81526004016133b196959493929190615a15565b5f604051808303815f87803b1580156133c8575f5ffd5b505af11580156133da573d5f5f3e3d5ffd5b505050506133e73361467e565b3373ffffffffffffffffffffffffffffffffffffffff167f849165c18b9d0fb161bcb145e4ab523d350e5c98f1dbbb1960331e7ee3ca676788848660405161343193929190614fb5565b60405180910390a2505050505061344661428b565b5050565b60065481565b60608282905067ffffffffffffffff81111561346f5761346e615d48565b5b60405190808252806020026020018201604052801561349d5781602001602082028036833780820191505090505b5090505f5f90505b8383905081101561355357600b5f8585848181106134c6576134c5615edd565b5b90506020020160208101906134db9190614ea9565b73ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f9054906101000a900460ff1682828151811061353457613533615edd565b5b60200260200101901515908115158152505080806001019150506134a5565b5092915050565b60075f3373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f0160109054906101000a900460ff166135dd576040517fe76ea87f00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f60075f3373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f206003015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1690505f73ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff16146136d35760095f8273ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f6101000a81549073ffffffffffffffffffffffffffffffffffffffff02191690555b8160075f3373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f206003015f6101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff1602179055505f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff1614613800573360095f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f6101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff1602179055505b8173ffffffffffffffffffffffffffffffffffffffff163373ffffffffffffffffffffffffffffffffffffffff167f6ee10e9ed4d6ce9742703a498707862f4b00f1396a87195eb93267b3d798398160405160405180910390a35050565b7fa49807205ce4d355092ef5a8a18f56e8913cf4a201fbe287825b095693c21775613888816144fc565b5f73ffffffffffffffffffffffffffffffffffffffff168473ffffffffffffffffffffffffffffffffffffffff16036138ed576040517fd92e233d00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b612710821115613929576040517f334ee9a100000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b8360025f6101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff1602179055508260055f6101000a81548163ffffffff021916908363ffffffff1602179055508160048190555050505050565b60605f5f6139a384614294565b90507f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff1663c88a2e4d825f7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff6040518463ffffffff1660e01b8152600401613a2293929190616400565b5f60405180830381865afa158015613a3c573d5f5f3e3d5ffd5b505050506040513d5f823e3d601f19601f82011682018060405250810190613a649190616509565b9250925050915091565b613a778261164f565b613a80816144fc565b613a8a8383614510565b50505050565b7fa49807205ce4d355092ef5a8a18f56e8913cf4a201fbe287825b095693c21775613aba816144fc565b828290508585905014613af9576040517fa24a13a600000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f8585905003613b35576040517f2c5211c600000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f5f90505f5f90505f8787905067ffffffffffffffff811115613b5b57613b5a615d48565b5b604051908082528060200260200182016040528015613b895781602001602082028036833780820191505090505b5090505f8888905067ffffffffffffffff811115613baa57613ba9615d48565b5b604051908082528060200260200182016040528015613bd85781602001602082028036833780820191505090505b5090505f5f90505f5f90505b8a8a9050811015613f23575f8b8b83818110613c0357613c02615edd565b5b9050602002016020810190613c189190614ea9565b90505f8a8a84818110613c2e57613c2d615edd565b5b9050602002013590505f73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff1603613c71575050613f16565b5f8103613c7f575050613f16565b60075f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f0160109054906101000a900460ff16613d02576040517f2163950f00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5f7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff1663e369a7bf846040518263ffffffff1660e01b8152600401613d5c919061503f565b602060405180830381865afa158015613d77573d5f5f3e3d5ffd5b505050506040513d601f19601f82011682018060405250810190613d9b919061587e565b90505f8103613dd6576040517fd7d0b56f00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166318452cd8846040518263ffffffff1660e01b8152600401613e2f919061503f565b602060405180830381865afa158015613e4a573d5f5f3e3d5ffd5b505050506040513d601f19601f82011682018060405250810190613e6e919061658d565b613e7a57505050613f16565b82878681518110613e8e57613e8d615edd565b5b602002602001019073ffffffffffffffffffffffffffffffffffffffff16908173ffffffffffffffffffffffffffffffffffffffff168152505081868681518110613edc57613edb615edd565b5b6020026020010181815250508480613ef390615f0a565b9550508188613f029190615c92565b97508880613f0f90615f0a565b9950505050505b8080600101915050613be4565b505f811115614145575f8167ffffffffffffffff811115613f4757613f46615d48565b5b604051908082528060200260200182016040528015613f755781602001602082028036833780820191505090505b5090505f8267ffffffffffffffff811115613f9357613f92615d48565b5b604051908082528060200260200182016040528015613fc15781602001602082028036833780820191505090505b5090505f5f90505b8381101561408057858181518110613fe457613fe3615edd565b5b6020026020010151838281518110613fff57613ffe615edd565b5b602002602001019073ffffffffffffffffffffffffffffffffffffffff16908173ffffffffffffffffffffffffffffffffffffffff168152505084818151811061404c5761404b615edd565b5b602002602001015182828151811061406757614066615edd565b5b6020026020010181815250508080600101915050613fc9565b507f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff1663d58f4cba83836040518363ffffffff1660e01b81526004016140dc929190616660565b5f604051808303815f87803b1580156140f3575f5ffd5b505af1158015614105573d5f5f3e3d5ffd5b505050507f67eb7a0c6462c89a739c533687df56df0c880a810c86597f6258a005582343fe878760405161413a929190616286565b60405180910390a150505b50505050505050505050565b5f60095f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff169050919050565b61271081565b60055f9054906101000a900463ffffffff1681565b60035481565b603c81565b5f7f01ffc9a7000000000000000000000000000000000000000000000000000000007bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916827bffffffffffffffffffffffffffffffffffffffffffffffffffffffff1916149050919050565b600260015403614281576040517f3ee5aeb500000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b6002600181905550565b60018081905550565b5f60075f8373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f0160109054906101000a900460ff16156142ef578190506143bd565b5f60095f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1690505f73ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff161461438b57809150506143bd565b6040517fe76ea87f00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b919050565b5f5f5f5f60025f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16630757bc81867f00000000000000000000000000000000000000000000000000000000000000007f000000000000000000000000000000000000000000000000000000000000000060055f9054906101000a900463ffffffff166040518563ffffffff1660e01b815260040161447794939291906166bf565b5f60405180830381865afa158015614491573d5f5f3e3d5ffd5b505050506040513d5f823e3d601f19601f820116820180604052508101906144b99190616702565b5090505f6127106101f4836144ce919061612b565b6144d89190616789565b90505f81836144e79190615adf565b90508282829550955095505050509193909250565b61450d816145086149fa565b614bbd565b50565b5f61451b8383612234565b156145ef575f5f5f8581526020019081526020015f205f015f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f6101000a81548160ff02191690831515021790555061458c6149fa565b73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16847ff6391f5c32d9c69d2a47ea670b442974b53935d1edc7fd64eb21e047a839171b60405160405180910390a4600190506145f3565b5f90505b92915050565b801561463e5781831015614639576040517f8199f5f300000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b614679565b81831115614678576040517f8199f5f300000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b5b505050565b5f7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff1663e369a7bf836040518263ffffffff1660e01b81526004016146d8919061503f565b602060405180830381865afa1580156146f3573d5f5f3e3d5ffd5b505050506040513d601f19601f82011682018060405250810190614717919061587e565b90505f5f821190505f600b5f8573ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f9054906101000a900460ff169050818015614777575080155b1561483e576001600b5f8673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f6101000a81548160ff021916908315150217905550600c5f8154809291906147e390615f0a565b91905055508373ffffffffffffffffffffffffffffffffffffffff167ff35717f3c57c1409ec65153ab06c5cae9a2e1479026e1503731867736e4749386001856040516148319291906167b9565b60405180910390a261490b565b811580156148495750805b1561490a575f600b5f8673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f6101000a81548160ff021916908315150217905550600c5f8154809291906148b4906167e0565b91905055508373ffffffffffffffffffffffffffffffffffffffff167ff35717f3c57c1409ec65153ab06c5cae9a2e1479026e1503731867736e4749385f856040516149019291906167b9565b60405180910390a25b5b50505050565b5f61491c8383612234565b6149f05760015f5f8581526020019081526020015f205f015f8473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f6101000a81548160ff02191690831515021790555061498d6149fa565b73ffffffffffffffffffffffffffffffffffffffff168273ffffffffffffffffffffffffffffffffffffffff16847f2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d60405160405180910390a4600190506149f4565b5f90505b92915050565b5f33905090565b5f5f5f5f60025f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16630757bc81867f00000000000000000000000000000000000000000000000000000000000000007f000000000000000000000000000000000000000000000000000000000000000060055f9054906101000a900463ffffffff166040518563ffffffff1660e01b8152600401614ab694939291906166bf565b5f60405180830381865afa158015614ad0573d5f5f3e3d5ffd5b505050506040513d5f823e3d601f19601f82011682018060405250810190614af89190616702565b5090505f6127106101f483614b0d919061612b565b614b179190616789565b90505f8183614b269190615c92565b90508282829550955095505050509193909250565b614bb7848573ffffffffffffffffffffffffffffffffffffffff166323b872dd868686604051602401614b7093929190616807565b604051602081830303815290604052915060e01b6020820180517bffffffffffffffffffffffffffffffffffffffffffffffffffffffff8381831617835250505050614c0e565b50505050565b614bc78282612234565b614c0a5780826040517fe2517d3f000000000000000000000000000000000000000000000000000000008152600401614c0192919061683c565b60405180910390fd5b5050565b5f5f60205f8451602086015f885af180614c2d576040513d5f823e3d81fd5b3d92505f519150505f8214614c46576001811415614c61565b5f8473ffffffffffffffffffffffffffffffffffffffff163b145b15614ca357836040517f5274afe7000000000000000000000000000000000000000000000000000000008152600401614c9a919061503f565b60405180910390fd5b50505050565b6040518061010001604052805f81526020015f81526020015f81526020015f81526020015f81526020015f81526020015f81526020015f81525090565b5f819050919050565b614cf881614ce6565b82525050565b5f602082019050614d115f830184614cef565b92915050565b5f604051905090565b5f5ffd5b5f5ffd5b5f7fffffffff0000000000000000000000000000000000000000000000000000000082169050919050565b614d5c81614d28565b8114614d66575f5ffd5b50565b5f81359050614d7781614d53565b92915050565b5f60208284031215614d9257614d91614d20565b5b5f614d9f84828501614d69565b91505092915050565b5f8115159050919050565b614dbc81614da8565b82525050565b5f602082019050614dd55f830184614db3565b92915050565b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f819050919050565b5f614e1d614e18614e1384614ddb565b614dfa565b614ddb565b9050919050565b5f614e2e82614e03565b9050919050565b5f614e3f82614e24565b9050919050565b614e4f81614e35565b82525050565b5f602082019050614e685f830184614e46565b92915050565b5f614e7882614ddb565b9050919050565b614e8881614e6e565b8114614e92575f5ffd5b50565b5f81359050614ea381614e7f565b92915050565b5f60208284031215614ebe57614ebd614d20565b5b5f614ecb84828501614e95565b91505092915050565b5f7fffffffffffffffffffffffffffffffff0000000000000000000000000000000082169050919050565b614f0881614ed4565b82525050565b614f1781614e6e565b82525050565b5f608082019050614f305f830187614eff565b614f3d6020830186614cef565b614f4a6040830185614cef565b614f576060830184614f0e565b95945050505050565b614f6981614ce6565b8114614f73575f5ffd5b50565b5f81359050614f8481614f60565b92915050565b5f60208284031215614f9f57614f9e614d20565b5b5f614fac84828501614f76565b91505092915050565b5f606082019050614fc85f830186614cef565b614fd56020830185614cef565b614fe26040830184614cef565b949350505050565b614ff381614ed4565b8114614ffd575f5ffd5b50565b5f8135905061500e81614fea565b92915050565b5f6020828403121561502957615028614d20565b5b5f61503684828501615000565b91505092915050565b5f6020820190506150525f830184614f0e565b92915050565b5f61506282614e24565b9050919050565b61507281615058565b82525050565b5f60208201905061508b5f830184615069565b92915050565b5f5f604083850312156150a7576150a6614d20565b5b5f6150b485828601614f76565b92505060206150c585828601614f76565b9150509250929050565b5f819050919050565b6150e1816150cf565b81146150eb575f5ffd5b50565b5f813590506150fc816150d8565b92915050565b5f6020828403121561511757615116614d20565b5b5f615124848285016150ee565b91505092915050565b615136816150cf565b82525050565b5f60208201905061514f5f83018461512d565b92915050565b5f61515f82614e24565b9050919050565b61516f81615155565b82525050565b5f6020820190506151885f830184615166565b92915050565b5f61519882614e24565b9050919050565b6151a88161518e565b82525050565b5f6020820190506151c15f83018461519f565b92915050565b5f6151d182614e24565b9050919050565b6151e1816151c7565b82525050565b5f6020820190506151fa5f8301846151d8565b92915050565b5f5f6040838503121561521657615215614d20565b5b5f615223858286016150ee565b925050602061523485828601614e95565b9150509250929050565b61524781614ce6565b82525050565b5f819050919050565b61525f8161524d565b82525050565b61010082015f82015161527a5f85018261523e565b50602082015161528d602085018261523e565b5060408201516152a0604085018261523e565b5060608201516152b3606085018261523e565b5060808201516152c6608085018261523e565b5060a08201516152d960a085018261523e565b5060c08201516152ec60c0850182615256565b5060e08201516152ff60e085018261523e565b50505050565b5f610100820190506153195f830184615265565b92915050565b5f61532982614e24565b9050919050565b6153398161531f565b82525050565b5f6020820190506153525f830184615330565b92915050565b5f60a08201905061536b5f830188614eff565b6153786020830187614db3565b6153856040830186614cef565b6153926060830185614cef565b61539f6080830184614f0e565b9695505050505050565b5f5f604083850312156153bf576153be614d20565b5b5f6153cc85828601614e95565b92505060206153dd85828601614e95565b9150509250929050565b5f5ffd5b5f5ffd5b5f5ffd5b5f5f83601f840112615408576154076153e7565b5b8235905067ffffffffffffffff811115615425576154246153eb565b5b602083019150836020820283011115615441576154406153ef565b5b9250929050565b5f5f6020838503121561545e5761545d614d20565b5b5f83013567ffffffffffffffff81111561547b5761547a614d24565b5b615487858286016153f3565b92509250509250929050565b5f81519050919050565b5f82825260208201905092915050565b5f819050602082019050919050565b6154c581614e6e565b82525050565b5f6154d683836154bc565b60208301905092915050565b5f602082019050919050565b5f6154f882615493565b615502818561549d565b935061550d836154ad565b805f5b8381101561553d57815161552488826154cb565b975061552f836154e2565b925050600181019050615510565b5085935050505092915050565b5f6020820190508181035f83015261556281846154ee565b905092915050565b5f5f83601f84011261557f5761557e6153e7565b5b8235905067ffffffffffffffff81111561559c5761559b6153eb565b5b6020830191508360208202830111156155b8576155b76153ef565b5b9250929050565b5f5f5f5f604085870312156155d7576155d6614d20565b5b5f85013567ffffffffffffffff8111156155f4576155f3614d24565b5b615600878288016153f3565b9450945050602085013567ffffffffffffffff81111561562357615622614d24565b5b61562f8782880161556a565b925092505092959194509250565b5f61564782614e24565b9050919050565b6156578161563d565b82525050565b5f6020820190506156705f83018461564e565b92915050565b5f5f6040838503121561568c5761568b614d20565b5b5f61569985828601615000565b92505060206156aa85828601614e95565b9150509250929050565b5f81519050919050565b5f82825260208201905092915050565b5f819050602082019050919050565b6156e681614da8565b82525050565b5f6156f783836156dd565b60208301905092915050565b5f602082019050919050565b5f615719826156b4565b61572381856156be565b935061572e836156ce565b805f5b8381101561575e57815161574588826156ec565b975061575083615703565b925050600181019050615731565b5085935050505092915050565b5f6020820190508181035f830152615783818461570f565b905092915050565b5f63ffffffff82169050919050565b6157a38161578b565b81146157ad575f5ffd5b50565b5f813590506157be8161579a565b92915050565b5f5f5f606084860312156157db576157da614d20565b5b5f6157e886828701614e95565b93505060206157f9868287016157b0565b925050604061580a86828701614f76565b9150509250925092565b5f6040820190508181035f83015261582c81856154ee565b905061583b6020830184614cef565b9392505050565b61584b8161578b565b82525050565b5f6020820190506158645f830184615842565b92915050565b5f8151905061587881614f60565b92915050565b5f6020828403121561589357615892614d20565b5b5f6158a08482850161586a565b91505092915050565b5f6040820190506158bc5f830185614f0e565b6158c96020830184614cef565b9392505050565b5f81905092915050565b7f524546455252414c5f434c41494d5f00000000000000000000000000000000005f82015250565b5f61590e600f836158d0565b9150615919826158da565b600f82019050919050565b5f819050919050565b61593e61593982614ce6565b615924565b82525050565b5f61594e82615902565b915061595a828461592d565b60208201915081905092915050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52602160045260245ffd5b600681106159a7576159a6615969565b5b50565b5f8190506159b782615996565b919050565b5f6159c6826159aa565b9050919050565b6159d6816159bc565b82525050565b5f819050919050565b5f6159ff6159fa6159f5846159dc565b614dfa565b614ce6565b9050919050565b615a0f816159e5565b82525050565b5f60c082019050615a285f830189614f0e565b615a3560208301886159cd565b615a426040830187614cef565b615a4f6060830186615a06565b615a5c6080830185615a06565b615a6960a083018461512d565b979650505050505050565b5f5f60408385031215615a8a57615a89614d20565b5b5f615a978582860161586a565b9250506020615aa88582860161586a565b9150509250929050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52601160045260245ffd5b5f615ae982614ce6565b9150615af483614ce6565b9250828203905081811115615b0c57615b0b615ab2565b5b92915050565b7f53484152455f524544454d5054494f4e5f0000000000000000000000000000005f82015250565b5f615b466011836158d0565b9150615b5182615b12565b601182019050919050565b5f615b6682615b3a565b9150615b72828461592d565b60208201915081905092915050565b5f60c082019050615b945f830189614f0e565b615ba160208301886159cd565b615bae6040830187614cef565b615bbb6060830186614cef565b615bc86080830185614cef565b615bd560a083018461512d565b979650505050505050565b7f524544454d5054494f4e5f4645455f00000000000000000000000000000000005f82015250565b5f615c14600f836158d0565b9150615c1f82615be0565b600f82019050919050565b5f615c3482615c08565b9150615c40828461592d565b60208201915081905092915050565b5f608082019050615c625f830187614cef565b615c6f6020830186614cef565b615c7c6040830185614cef565b615c896060830184614cef565b95945050505050565b5f615c9c82614ce6565b9150615ca783614ce6565b9250828201905080821115615cbf57615cbe615ab2565b5b92915050565b7f5949454c445f434c41494d5f00000000000000000000000000000000000000005f82015250565b5f615cf9600c836158d0565b9150615d0482615cc5565b600c82019050919050565b5f615d1982615ced565b9150615d25828461592d565b60208201915081905092915050565b5f5ffd5b5f601f19601f8301169050919050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52604160045260245ffd5b615d7e82615d38565b810181811067ffffffffffffffff82111715615d9d57615d9c615d48565b5b80604052505050565b5f615daf614d17565b9050615dbb8282615d75565b919050565b615dc98161524d565b8114615dd3575f5ffd5b50565b5f81519050615de481615dc0565b92915050565b5f6101008284031215615e0057615dff615d34565b5b615e0b610100615da6565b90505f615e1a8482850161586a565b5f830152506020615e2d8482850161586a565b6020830152506040615e418482850161586a565b6040830152506060615e558482850161586a565b6060830152506080615e698482850161586a565b60808301525060a0615e7d8482850161586a565b60a08301525060c0615e9184828501615dd6565b60c08301525060e0615ea58482850161586a565b60e08301525092915050565b5f6101008284031215615ec757615ec6614d20565b5b5f615ed484828501615dea565b91505092915050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52603260045260245ffd5b5f615f1482614ce6565b91507fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff8203615f4657615f45615ab2565b5b600182019050919050565b5f60ff82169050919050565b615f6681615f51565b8114615f70575f5ffd5b50565b5f81519050615f8181615f5d565b92915050565b5f60208284031215615f9c57615f9b614d20565b5b5f615fa984828501615f73565b91505092915050565b5f8160011c9050919050565b5f5f8291508390505b600185111561600757808604811115615fe357615fe2615ab2565b5b6001851615615ff25780820291505b808102905061600085615fb2565b9450615fc7565b94509492505050565b5f8261601f57600190506160da565b8161602c575f90506160da565b8160018114616042576002811461604c5761607b565b60019150506160da565b60ff84111561605e5761605d615ab2565b5b8360020a91508482111561607557616074615ab2565b5b506160da565b5060208310610133831016604e8410600b84101617156160b05782820a9050838111156160ab576160aa615ab2565b5b6160da565b6160bd8484846001615fbe565b925090508184048111156160d4576160d3615ab2565b5b81810290505b9392505050565b5f6160eb82614ce6565b91506160f683614ce6565b92506161237fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff8484616010565b905092915050565b5f61613582614ce6565b915061614083614ce6565b925082820261614e81614ce6565b9150828204841483151761616557616164615ab2565b5b5092915050565b7f5949454c445f444953545249425554494f4e5f000000000000000000000000005f82015250565b5f6161a06013836158d0565b91506161ab8261616c565b601382019050919050565b7f5f555345525f00000000000000000000000000000000000000000000000000005f82015250565b5f6161ea6006836158d0565b91506161f5826161b6565b600682019050919050565b5f8160601b9050919050565b5f61621682616200565b9050919050565b5f6162278261620c565b9050919050565b61623f61623a82614e6e565b61621d565b82525050565b5f61624f82616194565b915061625b828561592d565b60208201915061626a826161de565b9150616276828461622e565b6014820191508190509392505050565b5f6040820190506162995f830185614cef565b6162a66020830184614cef565b9392505050565b5f6040820190506162c05f830185614f0e565b6162cd6020830184614f0e565b9392505050565b5f6020820190506162e75f830184614eff565b92915050565b5f6060820190506163005f830186614f0e565b61630d6020830185614cef565b61631a6040830184614cef565b949350505050565b7f53484152455f50555243484153455f00000000000000000000000000000000005f82015250565b5f616356600f836158d0565b915061636182616322565b600f82019050919050565b5f6163768261634a565b9150616382828461592d565b60208201915081905092915050565b7f50524f544f434f4c5f4645455f000000000000000000000000000000000000005f82015250565b5f6163c5600d836158d0565b91506163d082616391565b600d82019050919050565b5f6163e5826163b9565b91506163f1828461592d565b60208201915081905092915050565b5f6060820190506164135f830186614f0e565b6164206020830185615a06565b61642d6040830184614cef565b949350505050565b5f67ffffffffffffffff82111561644f5761644e615d48565b5b602082029050602081019050919050565b5f8151905061646e81614e7f565b92915050565b5f61648661648184616435565b615da6565b905080838252602082019050602084028301858111156164a9576164a86153ef565b5b835b818110156164d257806164be8882616460565b8452602084019350506020810190506164ab565b5050509392505050565b5f82601f8301126164f0576164ef6153e7565b5b8151616500848260208601616474565b91505092915050565b5f5f6040838503121561651f5761651e614d20565b5b5f83015167ffffffffffffffff81111561653c5761653b614d24565b5b616548858286016164dc565b92505060206165598582860161586a565b9150509250929050565b61656c81614da8565b8114616576575f5ffd5b50565b5f8151905061658781616563565b92915050565b5f602082840312156165a2576165a1614d20565b5b5f6165af84828501616579565b91505092915050565b5f81519050919050565b5f82825260208201905092915050565b5f819050602082019050919050565b5f6165ec838361523e565b60208301905092915050565b5f602082019050919050565b5f61660e826165b8565b61661881856165c2565b9350616623836165d2565b805f5b8381101561665357815161663a88826165e1565b9750616645836165f8565b925050600181019050616626565b5085935050505092915050565b5f6040820190508181035f83015261667881856154ee565b9050818103602083015261668c8184616604565b90509392505050565b5f6fffffffffffffffffffffffffffffffff82169050919050565b6166b981616695565b82525050565b5f6080820190506166d25f8301876166b0565b6166df6020830186614f0e565b6166ec6040830185614f0e565b6166f96060830184615842565b95945050505050565b5f5f6040838503121561671857616717614d20565b5b5f6167258582860161586a565b925050602083015167ffffffffffffffff81111561674657616745614d24565b5b616752858286016164dc565b9150509250929050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52601260045260245ffd5b5f61679382614ce6565b915061679e83614ce6565b9250826167ae576167ad61675c565b5b828204905092915050565b5f6040820190506167cc5f830185614db3565b6167d96020830184614cef565b9392505050565b5f6167ea82614ce6565b91505f82036167fc576167fb615ab2565b5b600182039050919050565b5f60608201905061681a5f830186614f0e565b6168276020830185614f0e565b6168346040830184614cef565b949350505050565b5f60408201905061684f5f830185614f0e565b61685c602083018461512d565b939250505056fea2646970667358221220f41bbb0527b824d5008003b29aceb67cb35e2cf177acb41f26bfd5caf45bed3364736f6c634300081c0033";
const isSuperArgs = (xs) => xs.length > 1;
export class RadbotProtocol__factory extends ContractFactory {
    constructor(...args) {
        if (isSuperArgs(args)) {
            super(...args);
        }
        else {
            super(_abi, _bytecode, args[0]);
        }
    }
    getDeployTransaction(_owner, _priceOracle, _usdcToken, _radtToken, _sRADTToken, _referralManager, _historyManager, _shareManager, _radBotPool, _treasuryVault, overrides) {
        return super.getDeployTransaction(_owner, _priceOracle, _usdcToken, _radtToken, _sRADTToken, _referralManager, _historyManager, _shareManager, _radBotPool, _treasuryVault, overrides || {});
    }
    ;
    deploy(_owner, _priceOracle, _usdcToken, _radtToken, _sRADTToken, _referralManager, _historyManager, _shareManager, _radBotPool, _treasuryVault, overrides) {
        return super.deploy(_owner, _priceOracle, _usdcToken, _radtToken, _sRADTToken, _referralManager, _historyManager, _shareManager, _radBotPool, _treasuryVault, overrides || {});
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
//# sourceMappingURL=RadbotProtocol__factory.js.map