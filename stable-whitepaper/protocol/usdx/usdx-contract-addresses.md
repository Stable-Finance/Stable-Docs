---
description: Official USDX Contract Addresses
---

# USDX Contract Addresses

## Mainnet

These are the official contract addresses of USDX and EURX for the mainnet networks they are deployed natively on.

### USDX

| Blockchain Network | USDX Mainnet Address                                                                                                                 |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| Base               | [0x9235A67F59A6C946207d72545b32AE8860518451](https://basescan.org/token/0x9235A67F59A6C946207d72545b32AE8860518451)                  |
| Monad              | [0xd0a4BDb0422DB3fA77dC46189b6d043D2cd5A7B9](https://monadscan.com/token/0xd0a4BDb0422DB3fA77dC46189b6d043D2cd5A7B9)                 |
| Solana             | [9Gst2E7KovZ9jwecyGqnnhpG1mhHKdyLpJQnZonkCFhA](https://solscan.io/token/9Gst2E7KovZ9jwecyGqnnhpG1mhHKdyLpJQnZonkCFhA)                |
| Ethereum           | [0xfea577f08d1984e6654813be0acee3140e5d7d42](https://etherscan.io/token/0xfea577f08d1984e6654813be0acee3140e5d7d42)                  |
| Robinhood Chain    | [0x44d6B2EfF8242875d2B640fe3805ABf866614CB3](https://robinhoodchain.blockscout.com/token/0x44d6B2EfF8242875d2B640fe3805ABf866614CB3) |
| Arbitrum One       | [0x44d6B2EfF8242875d2B640fe3805ABf866614CB3](https://arbiscan.io/token/0x44d6B2EfF8242875d2B640fe3805ABf866614CB3)                   |

#### Mortgage NFT Collection

* **Stable Home Debt NFT Collection** — [`AQ5V6TFPGCJpoVJVEQzNTJQYHsf8y1AJHxj94cSWLY93`](https://magiceden.io/marketplace/AQ5V6TFPGCJpoVJVEQzNTJQYHsf8y1AJHxj94cSWLY93)

Metaplex certified collection; members are verified on-chain. Derived as a PDA of the USDX Token Program. Members are enumerable via DAS or by viewing the collection on Solscan / Magic Eden.

#### mUSDX (Staked USDX)

| Blockchain Network | mUSDX Mainnet Address                                                                                                 |
| ------------------ | --------------------------------------------------------------------------------------------------------------------- |
| Solana             | [3RyhjAivYTA1VyXJUG1qXgCLHq4zBvbD9B6bcrcDnKB9](https://solscan.io/token/3RyhjAivYTA1VyXJUG1qXgCLHq4zBvbD9B6bcrcDnKB9) |

#### EURX

| Blockchain Network | EURX Mainnet Address                                                                                                |
| ------------------ | ------------------------------------------------------------------------------------------------------------------- |
| Base               | [0x81F2678D8a08c40c50D90d2d8AF7a574ED957fC3](https://basescan.org/token/0x81F2678D8a08c40c50D90d2d8AF7a574ED957fC3) |

## Price Feed Oracles

These are the official contract addresses of USDX and EURX price feed oracles for the mainnet networks they are natively deployed on.

| Blockchain | Provider    | Pair      | Link                                                                                                                                              |
| ---------- | ----------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Solana     | Switchboard | USDX/USD  | [Z6yHUWH6inzJHruXzFFWsXTApbVsS15WBVoNb4mAAaR](https://ondemand.switchboard.xyz/solana/mainnet/feed/Z6yHUWH6inzJHruXzFFWsXTApbVsS15WBVoNb4mAAaR)   |
| Solana     | Switchboard | mUSDX/USD | [DcXQmwQ1bz177STVkLqubbb5ohjTVnJzMB2PTQkWvbmQ](https://ondemand.switchboard.xyz/solana/mainnet/feed/DcXQmwQ1bz177STVkLqubbb5ohjTVnJzMB2PTQkWvbmQ) |

## Stable Points

Stable Points (SP) are a way for users to be recognized for participating in Stable's ecosystem. You can read more about Stable's Point Program on [Medium](https://medium.com/stable-inc/why-we-built-the-stable-points-program-b0398141c0ff).

Season 2 is live from October 29, 2026 through January 31, 2027, and every Season 1 point carried over. Season 2 rates and multipliers are on [Official Accounts](../../reference/official-accounts.md#stable-points).

For SP earned outside of DEX Pools, here is how it works:

* SP for minting USDX or EURX is earned by minting through any combination of supported swaps on any supported chain thru app.trystable.co/swap
* SP for referrals or for being referred is awarded when the referred user mints on app.trystable.co/swap
* SP for the holdings of users you have referred is calculated based on the SP awarded to the wallet of that user. Each wallet address can only be referred once
* SP for staking USDX is earned by staking on app.trystable.co/stake (aka app.trystable.co/staking)

#### Stable Points for Trading and Liquidity

SP for trading and/or providing liquidity to DEX pools can be earned by providing liquidity or swapping the tokens of these pools.

| Blockchain | Exchange  | Pair       | Pool                                                                                                                                                                                                                                                                          |
| ---------- | --------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Solana     | Raydium   | USDX/USDC  | [EXr7o3CswyovMVZzUoYcQhTqVSGqqZM233E9dMFyoycc](https://raydium.io/clmm/create-position/?pool_id=EXr7o3CswyovMVZzUoYcQhTqVSGqqZM233E9dMFyoycc)                                                                                                                                 |
| Solana     | Raydium   | SOL/USDX   | [FCKcRsyUbs1Zasz4Dj8zA74riH1LTjuQfzgfMBouxXoH](https://raydium.io/clmm/create-position/?pool_id=FCKcRsyUbs1Zasz4Dj8zA74riH1LTjuQfzgfMBouxXoH)                                                                                                                                 |
| Solana     | Orca      | mUSDX/USDX | [FVxyfzzoPb6krQbefLZtBAcXLJwUfvaX8ypqsHQPso2o](https://www.orca.so/pools/FVxyfzzoPb6krQbefLZtBAcXLJwUfvaX8ypqsHQPso2o)                                                                                                                                                        |
| Monad      | Uniswap   | USDC/USDX  | [0xdE6EB765B2cc7E16D03039C7d0ea48C3A7F05305](https://app.uniswap.org/explore/pools/monad/0xdE6EB765B2cc7E16D03039C7d0ea48C3A7F05305)                                                                                                                                          |
| Monad      | Uniswap   | MON/USDX   | [0x638de8d2F2fab07161c071F5f9CAcE2F7f8cf806](https://app.uniswap.org/explore/pools/monad/0x638de8d2F2fab07161c071F5f9CAcE2F7f8cf806)                                                                                                                                          |
| Base       | Aerodrome | EURC/EURX  | [0xdbb73e4767f1f7001be2b0046ac212c2849d9de6](https://aero.drome.eth.limo/deposit?token0=0x60a3e35cc302bfa44cb288bc5a4f316fdb1adb42\&token1=0x81f2678d8a08c40c50d90d2d8af7a574ed957fc3\&type=10\&chain0=8453\&chain1=8453\&factory=0xaDe65c38CD4849aDBA595a4323a8C7DdfE89716a) |
| Robinhood  | Uniswap   | USDX/USDG  | [0x769D16d9ff247f5fC4d686006Fa0e25eCf240368](https://app.uniswap.org/explore/pools/robinhood/0x769D16d9ff247f5fC4d686006Fa0e25eCf240368)                                                                                                                                      |
| Robinhood  | Uniswap   | ETH/USDX   | [0x168cB617343e2CE1C9932ae4e30B31fbdFF88D94](https://app.uniswap.org/explore/pools/robinhood/0x168cB617343e2CE1C9932ae4e30B31fbdFF88D94)                                                                                                                                      |

## Reserves

Stable hosts a Reserves & Transparency page at [trystable.co/reserves](https://trystable.co/reserves) that displays a near real time report on mortgages, reserves, and the health of USDX including links to relevant addresses, collections, and documentation.
