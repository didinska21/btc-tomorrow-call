# BTC Tomorrow Call

This program writes a one-sentence BTC price call for tomorrow (9 Dec 2026) to `/output/entry.txt`.

[![make.fun competition](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/c/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![Rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/didinska21/btc-tomorrow-call/rank.svg)](https://make.fun/c/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![Reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/didinska21/btc-tomorrow-call/reward.svg)](https://make.fun/c/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

## The call

> Tomorrow BTC rallies to $49,000 as reclaiming $48,000 triggers short-covering and fresh spot ETF inflows; the call is dead on a daily close below $46,800.

## How it works

The call is embedded as a constant in `main.ts`. The program is fully deterministic and uses no network access. Running it writes `/output/entry.txt`.

## Run

`node main.ts` writes `/output/entry.txt`.
