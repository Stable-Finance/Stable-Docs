# Underwriting & Risk Management

### Scope

This page describes how collateral enters the USDX reserve, how it is monitored, and how the peg is defended on Solana.

### Lender approval

The reserve lends only to approved US mortgage lenders. Before a warehouse line is opened, Stable reviews the lender, sets a limit on the line and agrees the terms. Lenders borrow the dollars backing USDX, never USDX itself.

### What secures each advance

* **Geography:** US residential real property only
* **Collateral:** each advance is tied to a specific closed mortgage
* **Duration:** short; a loan typically stays on a line for a few weeks, until the lender sells it
* **Record:** every line and loan is recorded onchain

### Ongoing monitoring

Stable monitors each line for:

* Balance against its limit
* How long each loan has been on the line
* Loans that have not sold within the expected window

### Peg stability on Solana

The USDX/USDC peg is defended in real time by an on-chain rebalancer that:

1. Streams the Raydium USDX/USDC CLMM pool via Alchemy Yellowstone gRPC
2. Detects peg deviation the moment it appears
3. Executes an arbitrage swap through Jupiter, routed via Helius RPC
4. Draws on the USDX program's express-redemption USDC vault when the swap requires it

A 5-minute cron-based rebalancing pass runs as a fallback in case the real-time stream is disrupted.

* **Primary liquidity venue:** Raydium USDX/USDC CLMM pool at `EXr7o3CswyovMVZzUoYcQhTqVSGqqZM233E9dMFyoycc`
* **External price feed:** Switchboard USDX/USD at `Z6yHUWH6inzJHruXzFFWsXTApbVsS15WBVoNb4mAAaR`

### Current minting and redemption operations

* **Minting** with supported stablecoins is permissionless via [app.trystable.co](https://app.trystable.co) and settles in the same transaction. See [Minting USDX](../minting-usdx.md).
* **Redemption** for stablecoins is permissionless via [app.trystable.co](https://app.trystable.co) at a 0.20% fee and settles within 24 hours. See [Redeeming USDX](../redeeming-usdx.md).
