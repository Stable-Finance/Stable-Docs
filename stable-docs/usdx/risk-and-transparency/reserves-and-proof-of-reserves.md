# Reserves & Proof of Reserves

### Scope

This page describes reserves backing **USDX on Solana**. USDX is also deployed to Base, Monad, Ethereum, Robinhood Chain, and Arbitrum One, but those deployments are treasury-isolated per chain and are not bridgeable to or from Solana today, so Solana USDX is backed only by reserves held on behalf of Solana USDX holders.

### Reserve composition

Solana USDX is currently backed by two things:

* **Warehouse lines.** Short-term lines to approved US mortgage lenders, each advance secured by a specific closed residential mortgage. Every line and loan is a position recorded onchain. See [How USDX Works](../how-usdx-works/).
* **Onchain liquidity sleeve.** USDC deployed into Kamino and Jupiter Lend, where it earns low-risk permissionless-lending-market yield while remaining callable on a short timescale. USDC may also be held idle against a pending redemption rather than deployed.

### How USDC minting flows into reserves

When USDX is minted against USDC on Solana, the incoming USDC is deployed according to current reserve policy:

1. If there is a pending redemption that matches the inflow, the USDC is held against that redemption and not deployed.
2. Otherwise, the USDC is lent on warehouse lines or deployed into Kamino or Jupiter Lend until it is lent.

### Custody

* **On-chain reserves** (USDC held in the USDX program's vaults, in Kamino, and in Jupiter Lend) are custodied in Solana programs. See Contract Addresses for the full list.
* **Off-chain loan documentation and lien recordation** (note, deed of trust, servicing records) are custodied by US document custodians.

### Proof of Reserves

* **On-chain USDC reserves** are fully verifiable in real time via the published program and vault addresses.
* **Warehouse lines and loans** are recorded onchain as positions with a matching NFT, so the amount lent and outstanding is independently verifiable on Solana. See Contract Addresses for the collection address.

Stable hosts a Reserves & Transparency page at [trystable.co/reserves](https://trystable.co/reserves) that displays a near real time report on lending, reserves, and the health of USDX including links to relevant addresses, collections, and documentation.
