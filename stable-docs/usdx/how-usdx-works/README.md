---
description: This Page Outlines How USDX Works
---

# How USDX Works

## Overview

USDX is a USD-pegged stablecoin whose reserve funds US mortgage lending. Most US mortgages are now made by nonbank lenders, who fund each loan on a warehouse line until they sell it, usually within a few weeks. USDX's reserve lends on those lines: short, secured by the mortgage, and repaid when the loan sells.

USDX is overcollateralized: the protocol targets a reserve book value of at least 102% of outstanding USDX supply. Redemption against reserves is the primary peg mechanism, supported by the onchain liquidity sleeve and onchain liquidity pools. See [Redeeming USDX](../redeeming-usdx.md) for how dollar liquidity is delivered.

By staking USDX, holders earn the [reserve's yield](../staking-usdx.md) through mUSDX, a non-rebasing yield-bearing token.

## How USDX Works

#### 1. The reserve

USDX is backed by its reserve: warehouse lines to mortgage lenders, plus an onchain liquidity sleeve (stablecoins deployed into lending markets such as Kamino and Jupiter Lend) while the loan book grows. Every USDX in circulation is backed by this reserve. See [Reserves & Proof of Reserves](../risk-and-transparency/reserves-and-proof-of-reserves.md) for today's composition.

#### 2. Lending

The reserve lends on warehouse lines to approved mortgage lenders. Lenders borrow the dollars backing USDX, never USDX itself. A lender funds a home loan from its line, sells the loan to an agency or investor, and repays the line with interest. Every line and loan is a position recorded onchain.

#### 3. Minting

USDX is minted through two surfaces. Anyone can mint permissionlessly by depositing a supported stablecoin and receiving USDX 1:1, less a small mint fee. Institutional partners who have completed KYB/KYC can mint by depositing eligible mortgage collateral — whole loans or agency MBS — and receiving USDX against the mark-to-market value of those assets. Both surfaces route deposits into the same reserve portfolio and produce the same USDX token. See [Minting USDX](../minting-usdx.md) for asset-class eligibility.

#### 4. Earning yield (mUSDX)

The reserve generates yield from the interest lenders pay on warehouse lines and from the liquidity sleeve. Stable keeps 20% of that yield; the rest goes to mUSDX. Holders who stake USDX receive [mUSDX](../staking-usdx.md), whose exchange rate rises as that net yield accrues — so each mUSDX redeems for a growing amount of USDX over time. USDX held unstaked does not earn yield and behaves as a cash-equivalent dollar.

#### 5. Redemption

USDX holders can redeem for dollars against the reserve through a tiered redemption queue (a standard window and an expedited window for a higher fee), or — for approved institutional participants — for the underlying mortgage assets or MBS. Redemption against reserves at par is what anchors the USDX peg. See [Redeeming USDX](../redeeming-usdx.md).

## Cross-chain

Stable is a launch partner of Chainlink CCIP, as an asset issuer at launch. CCIP vault adapters bring deposits in from other chains. Deployments and addresses are listed in [Official Accounts & Contracts](../../../official-accounts.md).

## Whitepaper

You can find the USDX Whitepaper [here in the docs](../../../usdx-whitepaper/) or in full in the [Whitepaper GitHub Repository](https://github.com/Stable-Finance/whitepaper/).
