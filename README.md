# Radbot Protocol SDK

A comprehensive TypeScript SDK for interacting with the Radbot Protocol smart contracts. This SDK supports both browser (React) and Node.js environments using the latest Wagmi and Ethers.js libraries.

## Features

- 🔗 **Dual Environment Support**: Works in both browser (React) and Node.js environments
- 🎣 **React Hooks**: Built-in hooks for React applications using Wagmi
- 📊 **Complete Protocol Coverage**: All major protocol functions including shares, yield, referrals
- 🛡️ **Type Safety**: Full TypeScript support with generated types from contract ABIs
- ⚡ **Performance**: Optimized for both read and write operations
- 🔧 **Flexible Configuration**: Support for multiple providers (HTTP, WebSocket, Alchemy, Infura)

## Installation

```bash
npm install @radbot/sdk
# or
yarn add @radbot/sdk
```

## Quick Start

### Browser Environment (React)

```tsx
import { useRadbotSDK } from "@radbot/sdk";
import { WagmiProvider } from "wagmi";
import { config } from "./wagmi-config";

const radbotConfig = {
  protocolAddress: "0x...",
  poolAddress: "0x...",
  radtTokenAddress: "0x...",
  sRadtTokenAddress: "0x...",
  usdcTokenAddress: "0x...",
  referralManagerAddress: "0x...",
  historyManagerAddress: "0x...",
  shareManagerAddress: "0x...",
  treasuryVaultAddress: "0x...",
  priceOracleAddress: "0x...",
};

function App() {
  return (
    <WagmiProvider config={config}>
      <RadbotApp />
    </WagmiProvider>
  );
}

function RadbotApp() {
  const { createAccount, buyShares, getUserAccount, isConnected, address } =
    useRadbotSDK(radbotConfig);

  const handleCreateAccount = async () => {
    try {
      const txHash = await createAccount("myusername", undefined, {
        onSuccess: (hash) => console.log("Account created:", hash),
        onError: (error) => console.error("Error:", error),
      });
    } catch (error) {
      console.error("Failed to create account:", error);
    }
  };

  const handleBuyShares = async () => {
    try {
      const shareAmount = ethers.parseUnits("1", 18); // 1 share
      const maxUSDC = ethers.parseUnits("100", 6); // Max 100 USDC

      const txHash = await buyShares(shareAmount, maxUSDC, {
        onSuccess: (hash) => console.log("Shares bought:", hash),
        onError: (error) => console.error("Error:", error),
      });
    } catch (error) {
      console.error("Failed to buy shares:", error);
    }
  };

  return (
    <div>
      {!isConnected ? (
        <button>Connect Wallet</button>
      ) : (
        <div>
          <p>Connected: {address}</p>
          <button onClick={handleCreateAccount}>Create Account</button>
          <button onClick={handleBuyShares}>Buy Shares</button>
        </div>
      )}
    </div>
  );
}
```

### Node.js Environment

```typescript
import { createHttpSDK, formatUSDC, formatShares } from "@radbot/sdk";

const radbotConfig = {
  protocolAddress: "0x...",
  poolAddress: "0x...",
  radtTokenAddress: "0x...",
  sRadtTokenAddress: "0x...",
  usdcTokenAddress: "0x...",
  referralManagerAddress: "0x...",
  historyManagerAddress: "0x...",
  shareManagerAddress: "0x...",
  treasuryVaultAddress: "0x...",
  priceOracleAddress: "0x...",
};

// Create SDK instance
const sdk = createHttpSDK(
  "https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY",
  radbotConfig,
  "YOUR_PRIVATE_KEY" // Optional, for signing transactions
);

async function main() {
  try {
    // Get protocol statistics
    const stats = await sdk.getProtocolStats();
    console.log("Total shares issued:", formatShares(stats.totalSharesIssued));
    console.log("Total users:", stats.totalUsers.toString());

    // Get user account
    const userAddress = "0x...";
    const account = await sdk.getUserAccount(userAddress);
    console.log("Username:", account.username);
    console.log("Total yield earned:", formatUSDC(account.totalYieldEarned));

    // Buy shares (if signer is provided)
    const shareAmount = ethers.parseUnits("1", 18);
    const maxUSDC = ethers.parseUnits("100", 6);
    const txHash = await sdk.buyShares(shareAmount, maxUSDC);
    console.log("Transaction hash:", txHash);
  } catch (error) {
    console.error("Error:", error);
  }
}

main();
```

## API Reference

### Core SDK Classes

#### `RadbotSDK`

Base SDK class for both environments.

#### `RadbotNodeSDK`

Extended SDK class for Node.js with additional utility methods.

### React Hooks

#### `useRadbotSDK(config)`

Main hook for React applications. Returns SDK instance and all protocol functions.

#### `useUserAccount(userAddress?)`

Hook for reading user account data.

#### `useProtocolStats()`

Hook for reading protocol statistics.

#### `useShareOperations()`

Hook for share-related operations (buy, redeem, get costs).

#### `useYieldOperations()`

Hook for yield-related operations (claim yield, claim referral rewards).

### Node.js Factory Functions

#### `createHttpSDK(rpcUrl, config, privateKey?)`

Create SDK with HTTP provider.

#### `createWebSocketSDK(wsUrl, config, privateKey?)`

Create SDK with WebSocket provider.

#### `createAlchemySDK(apiKey, config, privateKey?, network?)`

Create SDK with Alchemy provider.

#### `createInfuraSDK(projectId, config, privateKey?, network?)`

Create SDK with Infura provider.

#### `createNodeSDK(provider, config, privateKey?)`

Create SDK with custom provider.

### Account Management

```typescript
// Create account
await sdk.createAccount(username, referrer?)

// Get user account
const account = await sdk.getUserAccount(address)

// Check if account exists
const exists = await sdk.accountExists(address)

// Set delegate
await sdk.setDelegate(delegateAddress)

// Check delegate status
const isDelegate = await sdk.isDelegate(user, delegate)
```

### Share Operations

```typescript
// Buy shares
const txHash = await sdk.buyShares(shareAmount, maxUSDCAmount);

// Redeem shares
const txHash = await sdk.redeemShares(shareId, minUSDCAmount);

// Get purchase cost
const cost = await sdk.getSharePurchaseCost(shareAmount);
console.log("USDC needed:", formatUSDC(cost.usdcNeeded));
console.log("Fees:", formatUSDC(cost.fees));

// Get redemption cost
const redemption = await sdk.getShareRedemptionCost(shareAmount);
console.log("USDC to receive:", formatUSDC(redemption.usdcToReceive));
```

### Yield Operations

```typescript
// Claim yield
const txHash = await sdk.claimYield();

// Claim referral rewards
const txHash = await sdk.claimReferralRewards();

// Get unclaimed referral rewards
const rewards = await sdk.getUnclaimedReferralRewards(userAddress);
```

### Protocol Statistics

```typescript
// Get protocol stats
const stats = await sdk.getProtocolStats();
console.log("Total shares issued:", formatShares(stats.totalSharesIssued));
console.log("Total users:", stats.totalUsers.toString());
console.log("Available shares:", formatShares(stats.availableShares));

// Get oracle config
const oracle = await sdk.getOracleConfig();
console.log("Price oracle:", oracle.priceOracle);
console.log("TWAP period:", oracle.twapPeriod);
```

### Token Operations

```typescript
// Get balances
const usdcBalance = await sdk.getUSDCBalance(userAddress);
const radtBalance = await sdk.getRADTBalance(userAddress);
const sRadtBalance = await sdk.getSRADTBalance(userAddress);

// Approve USDC spending
await sdk.approveUSDC(amount);

// Get USDC allowance
const allowance = await sdk.getUSDCAllowance(ownerAddress);
```

### Admin Functions (Node.js only)

```typescript
// Update yield for users
await sdk.updateYield(users, yieldAmounts);

// Distribute referral bonuses
await sdk.distributeReferralBonuses(users, bonusAmounts);

// Update oracle configuration
await sdk.updateOracleConfig(newOracle, newTwapPeriod, newMaxSlippageBPS);
```

### Batch Operations (Node.js only)

```typescript
// Batch get user accounts
const accounts = await sdk.batchGetUserAccounts(addresses);

// Batch get share purchase costs
const costs = await sdk.batchGetSharePurchaseCosts(shareAmounts);

// Batch get share redemption costs
const redemptions = await sdk.batchGetShareRedemptionCosts(shareAmounts);
```

## Configuration

The SDK requires a configuration object with all contract addresses:

```typescript
interface RadbotConfig {
  protocolAddress: string;
  poolAddress: string;
  radtTokenAddress: string;
  sRadtTokenAddress: string;
  usdcTokenAddress: string;
  referralManagerAddress: string;
  historyManagerAddress: string;
  shareManagerAddress: string;
  treasuryVaultAddress: string;
  priceOracleAddress: string;
}
```

## Utility Functions

```typescript
import {
  formatUSDC,
  parseUSDC,
  formatRADT,
  parseRADT,
  formatShares,
  parseShares,
  calculatePercentage,
  applySlippage,
  isValidAddress,
  shortenAddress,
  formatUsername,
  usernameToBytes,
} from "@radbot/sdk";

// Format amounts
const usdcFormatted = formatUSDC(1000000n); // "1.0"
const radtFormatted = formatRADT(ethers.parseEther("1")); // "1.0"

// Parse amounts
const usdcAmount = parseUSDC("1.5"); // 1500000n
const radtAmount = parseRADT("2.5"); // 2500000000000000000n

// Calculate percentages
const percentage = calculatePercentage(500n, 1000n); // 50.0

// Apply slippage
const amountWithSlippage = applySlippage(1000n, 100n, true); // 1100n

// Address utilities
const isValid = isValidAddress("0x...");
const shortened = shortenAddress("0x1234567890abcdef..."); // "0x1234...cdef"

// Username utilities
const username = formatUsername("0x6d79757365726e616d6500000000000000"); // "myusername"
const usernameBytes = usernameToBytes("myusername"); // "0x6d79757365726e616d6500000000000000"
```

## Constants

```typescript
import { CONSTANTS } from "@radbot/sdk";

console.log("Max shares:", CONSTANTS.MAX_SHARES.toString());
console.log("Fee percentage:", CONSTANTS.FEE_PERCENTAGE.toString());
console.log("Basis points:", CONSTANTS.BASIS_POINTS.toString());
```

## Error Handling

The SDK provides custom error types with error codes:

```typescript
import { RadbotSDKError, ERROR_CODES } from "@radbot/sdk";

try {
  await sdk.buyShares(shareAmount, maxUSDC);
} catch (error) {
  if (error instanceof RadbotSDKError) {
    switch (error.code) {
      case ERROR_CODES.SIGNER_REQUIRED:
        console.error("Wallet not connected");
        break;
      case ERROR_CODES.BUY_SHARES_FAILED:
        console.error("Failed to buy shares:", error.message);
        break;
      default:
        console.error("Unknown error:", error.message);
    }
  }
}
```

## Wagmi Integration

The SDK is designed to work seamlessly with Wagmi v2. Make sure you have the proper Wagmi configuration:

```typescript
import { createConfig, http } from "wagmi";
import { mainnet } from "wagmi/chains";
import { injected, walletConnect } from "wagmi/connectors";

export const config = createConfig({
  chains: [mainnet],
  connectors: [injected(), walletConnect({ projectId: "YOUR_PROJECT_ID" })],
  transports: {
    [mainnet.id]: http(),
  },
});
```

## Examples

See the [examples](./examples) directory for complete usage examples:

- [React App Example](./examples/react-app)
- [Node.js Bot Example](./examples/node-bot)
- [Admin Dashboard Example](./examples/admin-dashboard)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

MIT License - see [LICENSE](./LICENSE) for details.
