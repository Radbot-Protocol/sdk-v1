import { type ContractRunner } from "ethers";
import type { IHistoryManager, IHistoryManagerInterface } from "../../../../protocol/interfaces/history/IHistoryManager.js";
export declare class IHistoryManager__factory {
    static readonly abi: readonly [{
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
    }];
    static createInterface(): IHistoryManagerInterface;
    static connect(address: string, runner?: ContractRunner | null): IHistoryManager;
}
//# sourceMappingURL=IHistoryManager__factory.d.ts.map