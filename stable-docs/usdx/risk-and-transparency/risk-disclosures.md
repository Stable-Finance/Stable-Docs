# Risk Disclosures

### Scope

This page covers material risks affecting **USDX on Solana**. USDX deployments on other networks have treasury-isolated reserves with no bridging to or from Solana today, so risks affecting those deployments are not in scope and do not flow to Solana USDX holders.

### Credit risk

The reserve lends on warehouse lines to approved US mortgage lenders. If a lender fails to repay, the reserve depends on the mortgages that secure its advances. Exposure is managed by:

* Approving each lender before a line is opened, with a limit on each line
* Securing every advance with a specific closed US residential mortgage
* Short exposure: a loan typically stays on a line for a few weeks before the lender sells it
* Recording every line and loan onchain
* Spreading exposure across more lenders and loans as the book grows

A lender failure, or a breakdown in the market where lenders sell their loans, would leave the reserve holding mortgages that take longer to turn into cash and may be worth less than the amount advanced.

### Market risk

The mortgages that secure warehouse advances are valued against US home prices and interest rates. Because advances are short, the reserve's exposure to long-term rate moves is limited, but a sharp fall in mortgage prices while a loan is on a line could reduce the value of the collateral.

### Liquidity risk

Mortgage loans are not instantly liquid. The reserve holds an onchain liquidity sleeve of stablecoins, either idle against pending redemptions or deployed into onchain lending markets (Kamino, Jupiter Lend) that can be withdrawn quickly. Redemptions normally settle within 24 hours. Under a redemption surge combined with stress in onchain lending markets, settlement can take longer.

### Peg risk

The on-chain peg defender operates against the Raydium USDX/USDC pool. Under extreme stress — particularly if the pool is thin relative to sell pressure, or if the program's express-redemption USDC reserve is depleted — USDX may temporarily trade below $1 on Solana. The peg defender requires reserves and can be overwhelmed in the tail.

### Counterparty risk

Solana USDX depends on:

* **On-chain venues holding reserves:** Kamino, Jupiter Lend
* **On-chain venues supporting peg defense:** Raydium (primary USDX/USDC liquidity), Jupiter (swap routing), Helius (RPC), Alchemy (Yellowstone gRPC stream)
* **Off-chain counterparties:** the mortgage lenders that borrow on warehouse lines, and the banks and custodians that hold dollars

Failure of any of these counterparties may impair reserves, delay redemptions, or degrade peg defense.

### Regulatory risk

USDX's reserve funds US mortgage lending, which is subject to US mortgage and lending regulation. Changes in law, regulatory interpretation, or enforcement posture could affect the lenders the reserve can fund, the legal characterization of USDX, or the set of available redemption paths.

### Governance / admin risk

USDX programs on Solana are currently upgradeable by the upgrade authority listed on Contract Addresses. A compromise of upgrade authority could result in malicious program upgrades.

### Smart contract dependencies

USDX on Solana is made up of multiple Anchor programs listed on Contract Addresses. External program dependencies (Kamino, Jupiter Lend, Raydium, Jupiter router) each carry their own smart contract surface that propagates to USDX reserves and peg defense.

### Chain isolation

USDX on Monad, Base, Ethereum, Robinhood Chain, and Arbitrum One has treasury reserves isolated per chain and is not bridgeable to or from Solana today. Risks affecting those deployments are not in scope for this page and do not affect Solana USDX holders.
