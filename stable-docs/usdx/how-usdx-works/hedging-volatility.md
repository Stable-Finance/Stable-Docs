---
description: How the USDX reserve is structured to hold its value.
---

# Managing Risk

## Overview

USDX holds its dollar value because the reserve behind it is short-dated, secured and partly held as onchain dollars. This page covers the main risks the reserve carries and how each one is managed.

The reserve has two parts:

- **Warehouse lines** to approved US mortgage lenders. Each line funds home loans for the few weeks between closing and sale.
- **An onchain liquidity sleeve**: stablecoins in lending markets such as Kamino and Jupiter Lend, available for redemptions.

The protocol targets a reserve book value of at least 102% of USDX supply. Current figures are on [Reserves & Transparency](https://trystable.co/reserves).

## Interest-rate risk

Long-term bonds and mortgages lose market value when rates rise. A warehouse line is different: it is short and repaid at face value when the lender sells the loan, so the reserve does not hold long-duration assets whose price moves with rates.

The lender carries the rate risk on the loans in its pipeline between rate lock and sale. Lenders hedge that risk themselves, as standard practice in the industry.

## Credit risk

- **The lender.** Lenders are approved before a line is opened, and each line has a limit.
- **The loan.** Every advance is secured by a specific closed mortgage, which in turn is secured by the home.
- **Diversification.** As the book grows, exposure is spread across more lenders and more loans.

Every line and every loan is recorded onchain, so anyone can check what the reserve has lent and to whom it is outstanding.

## Liquidity risk

Loans take weeks to sell, but redemptions can come at any time. The liquidity sleeve covers that gap: it holds stablecoins that can be withdrawn and paid out to redeemers without waiting on the loan book. USDX also trades on decentralized exchanges, where an onchain rebalancer keeps the price close to par.

If redemption demand is unusually high, settlement can take longer while the reserve raises liquidity in an orderly way instead of selling assets at a loss. See [Redeeming USDX](../redeeming-usdx.md).

## Peg

Redemption at par against the reserve is the main peg mechanism. When USDX trades below a dollar, buying it on an exchange and redeeming it is profitable, which pulls the price back. See [Peg Stability](../../../usdx-whitepaper/peg-stability.md) in the whitepaper.

{% hint style="info" %}
For the full list of risks, read [Risk Disclosures](../risk-and-transparency/risk-disclosures.md).
{% endhint %}
