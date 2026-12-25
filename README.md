<p align="center">
  <img src="assets/hero.png" alt="Memecoin API" width="100%">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/nodejs.svg" alt="nodejs" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/solana.png" alt="solana" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/pumpfun.png" alt="pumpfun" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/ethereum.png" alt="ethereum" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/base.png" alt="base" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/bnb.png" alt="bnb" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/blix.png" alt="blix" height="26">
</p>

<p align="center">
  <a href="https://github.com/blixtrade/memecoin-api/stargazers"><img src="https://img.shields.io/github/stars/blixtrade/memecoin-api?style=for-the-badge&logo=github&color=14f195&labelColor=0b101b" alt="Stars"></a>
  <a href="https://github.com/blixtrade/memecoin-api/actions"><img src="https://img.shields.io/github/actions/workflow/status/blixtrade/memecoin-api/test.yml?style=for-the-badge&logo=githubactions&logoColor=white&label=CI&labelColor=0b101b" alt="CI"></a>
  <img src="https://img.shields.io/badge/Dependencies-0-14f195?style=for-the-badge&labelColor=0b101b" alt="0 Dependencies">
  <img src="https://img.shields.io/badge/Node-%E2%89%A518-5FA04E?style=for-the-badge&logo=node.js&logoColor=white&labelColor=0b101b" alt="Node">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-38bdf8?style=for-the-badge&labelColor=0b101b" alt="MIT"></a>
</p>

<p align="center">
  <b><a href="https://blixtrade.github.io">🌐 Live Web Scanner</a></b> ·
  <b><a href="https://github.com/blixtrade">🛠️ All 45+ Blix Trade Tools</a></b> ·
  <b><a href="https://blixvip.com/?utm_source=github&utm_medium=memecoin-api">⚡ Open BLIX (0% Fees)</a></b> ·
  <b><a href="https://github.com/blixtrade/memecoin-api/issues">🤝 Good First Issues</a></b>
</p>

---

The official-style Node.js client for **[memecoinapi.com](https://memecoinapi.com)**: 88 endpoints for memecoins and crypto data in one zero-dependency package. New pump.fun launches, bonding curves, graduations, holders, bundles, snipers, dev history, rug and honeypot checks, wallet PnL, trending coins and a live WebSocket stream, on Solana, Base, BNB Chain and 80 more chains.

<p>
  <a href="https://memecoinapi.com"><b>memecoinapi.com</b></a> &middot; <a href="https://memecoinapi.com/keys"><b>Get an API key &rarr;</b></a> &middot; <a href="https://memecoinapi.com/endpoints/">All endpoints</a> &middot; <a href="https://memecoinapi.com/mcp/">MCP server for Claude and Cursor</a>
</p>

[![npm version](https://img.shields.io/npm/v/%40blixtrade%2Fmemecoin-api?color=14f195)](https://www.npmjs.com/package/@blixtrade/memecoin-api) [![npm downloads](https://img.shields.io/npm/dm/%40blixtrade%2Fmemecoin-api)](https://www.npmjs.com/package/@blixtrade/memecoin-api) [![GitHub stars](https://img.shields.io/github/stars/blixtrade/memecoin-api?style=flat&color=14f195)](https://github.com/blixtrade/memecoin-api/stargazers) [![Tests](https://github.com/blixtrade/memecoin-api/actions/workflows/test.yml/badge.svg)](https://github.com/blixtrade/memecoin-api/actions/workflows/test.yml) ![license](https://img.shields.io/badge/license-MIT-green) ![node](https://img.shields.io/badge/node-%3E%3D18-blue) ![deps](https://img.shields.io/badge/dependencies-0-brightgreen) ![endpoints](https://img.shields.io/badge/endpoints-88-orange)

<p align="center">
  <img src="assets/demo.svg" alt="memecoin-api terminal demo" width="820">
</p>


## Try in 5 seconds (no API key needed)

Test live upstream status and latency immediately with zero signup:

```js
import { crypto } from '@blixtrade/memecoin-api';

const health = await crypto.status(); // no API key required
console.log(health);
```

## Install

```bash
npm install @blixtrade/memecoin-api
export MEMECOINAPI_KEY=c2a_your_key        # PowerShell: $env:MEMECOINAPI_KEY="c2a_your_key"
```

Make the key at [memecoinapi.com/keys](https://memecoinapi.com/keys). Calls cost a fraction of a cent each from prepaid credit; see [pricing](https://memecoinapi.com/pricing).

## Quick start

```js
import { memecoin, crypto, stream } from '@blixtrade/memecoin-api';

// Newest pump.fun launches
const { launches } = await memecoin.launches({ limit: 10 });

// Is this coin safe? Who bought first? Did the dev sell?
const mint = '8o9YbJHdhhpJgyPoWDRZBqvJkKCiKZYuVkW6Qpccpump';
const safety = await memecoin.safety(mint);
const snipers = await memecoin.firstBuyers(mint, { limit: 20 });
const dev = await memecoin.creatorTrades(mint);

// Trending memecoins on Base over the last hour
const hot = await memecoin.trending({ chain: 'base', window: '1h' });

// Any token's price on any chain
const sol = await crypto.price({ mint: 'SOL' });

// Live launches as they land on chain (Node 22+)
stream({ channel: 'launches', onEvent: (e) => console.log(e.symbol, e.mint) });
```

Every function returns the endpoint's `data`. Errors throw `MemecoinApiError` with `status` and `code`.

Use `createClient` to share an API key, base URL, or timeout across calls. Options passed to an individual method override the client defaults; `undefined` leaves the default in place.

```js
import { createClient } from '@blixtrade/memecoin-api';

const api = createClient({
  key: process.env.MEMECOINAPI_KEY,
  baseUrl: 'https://api.memecoinapi.com',
  timeoutMs: 5000,
});

await api.memecoin.launches();
await api.memecoin.launches({ timeoutMs: 1000 }); // override just this call
api.stream({ channel: 'launches', onEvent: console.log });
```

## Every endpoint

### Crypto: Prices

| Function | What it returns | Docs |
| --- | --- | --- |
| `crypto.price()` | The USD price of up to 50 tokens at once. Pass addresses, or the chain's own coin by name (SOL, ETH…). | [docs](https://memecoinapi.com/endpoints/price/) |
| `crypto.candles(mint)` | Open, high, low, close and volume candles for a token's busiest pair, newest first. | [docs](https://memecoinapi.com/endpoints/candles/) |

### Crypto: Tokens

| Function | What it returns | Docs |
| --- | --- | --- |
| `crypto.token(mint)` | Everything about one token: price, market cap, liquidity, volume, supply, who can mint, pairs, logo. | [docs](https://memecoinapi.com/endpoints/token/) |
| `crypto.holders(mint)` | How many wallets hold a token, and what share of the supply the ten biggest hold. | [docs](https://memecoinapi.com/endpoints/holders/) |
| `crypto.pairs(mint)` | Every trading pair for a token, most liquid first, with price, liquidity and 24h volume. | [docs](https://memecoinapi.com/endpoints/pairs/) |

### Crypto: Wallets

| Function | What it returns | Docs |
| --- | --- | --- |
| `crypto.wallet(wallet)` | What a wallet holds: the native coin and every token, with USD values and a total. chain=all for every chain. | [docs](https://memecoinapi.com/endpoints/wallet/) |
| `crypto.transactions(wallet)` | A wallet's recent transactions, newest first: status, fee, every balance that moved, a one-line summary. | [docs](https://memecoinapi.com/endpoints/transactions/) |
| `crypto.activity(wallet)` | A wallet's recent activity in plain English, newest first: "Bought 1.2M BONK for 1.5 SOL on Raydium". | [docs](https://memecoinapi.com/endpoints/activity/) |
| `crypto.pnl(wallet)` | Realized and unrealized profit per token from the wallet's own trades over the last N days. | [docs](https://memecoinapi.com/endpoints/pnl/) |
| `crypto.labels(wallet)` | What is known about an address: exchange or protocol names, contract or not, age, transaction count. | [docs](https://memecoinapi.com/endpoints/labels/) |

### Crypto: Chain

| Function | What it returns | Docs |
| --- | --- | --- |
| `crypto.transaction(signature)` | One transaction: status, fee, programs, every balance that moved, and what it did in one line. | [docs](https://memecoinapi.com/endpoints/transaction/) |
| `crypto.block()` | The newest confirmed block: number, hash, time and how many transactions it holds. | [docs](https://memecoinapi.com/endpoints/block/) |
| `crypto.rpc()` | Any read-only JSON-RPC method, answered by a healthy node. Nothing that signs or sends. | [docs](https://memecoinapi.com/endpoints/rpc/) |
| `crypto.status()` | Whether each data source is answering right now: latency and last error from our own recent calls. No key. | [docs](https://memecoinapi.com/endpoints/status/) |

### Crypto: Market

| Function | What it returns | Docs |
| --- | --- | --- |
| `crypto.trending()` | The 20 tokens trending over the window, as full token records without the pair list. | [docs](https://memecoinapi.com/endpoints/trending/) |
| `crypto.feed()` | The 10 tokens trending over 24h on a chain, as full token records. No key, no charge, never an error. | [docs](https://memecoinapi.com/endpoints/feed/) |
| `crypto.new()` | The newest tokens to get a trading pool, as full token records without the pair list. | [docs](https://memecoinapi.com/endpoints/new/) |
| `crypto.search()` | Find up to 10 tokens by name, symbol or address: exact matches first, then by 24h volume. No pair list. | [docs](https://memecoinapi.com/endpoints/search/) |

### Crypto: Perps

| Function | What it returns | Docs |
| --- | --- | --- |
| `crypto.perps()` | Every perpetual futures market on an exchange: mark price, funding, open interest, 24h volume. Biggest first. | [docs](https://memecoinapi.com/endpoints/perps/) |
| `crypto.perp(symbol)` | One perpetual market: mark and index price, funding per 8h and per year, open interest and its 24h change. | [docs](https://memecoinapi.com/endpoints/perp/) |
| `crypto.funding(symbol)` | A perpetual's funding rate history, newest first, each payment also shown as a yearly percentage. | [docs](https://memecoinapi.com/endpoints/funding/) |
| `crypto.perpCandles(symbol)` | Open, high, low, close and USD volume candles for a perpetual futures market, newest first. | [docs](https://memecoinapi.com/endpoints/perp-candles/) |

### Memecoins: Launches

| Function | What it returns | Docs |
| --- | --- | --- |
| `memecoin.recent()` | The newest coins on every launchpad (pump.fun, LetsBonk, Bags, Meteora…), newest first. | [docs](https://memecoinapi.com/endpoints/recent/) |
| `memecoin.newPools()` | The newest trading pools opened on Solana DEXs and launchpads in the last minutes. | [docs](https://memecoinapi.com/endpoints/new-pools/) |
| `memecoin.launchRate()` | How many coins pump.fun is launching and graduating per hour right now. | [docs](https://memecoinapi.com/endpoints/launch-rate/) |
| `memecoin.launch(mint)` | How a pump.fun coin was born: its create transaction, creator's first buy, and who bought in its first blocks. | [docs](https://memecoinapi.com/endpoints/launch/) |
| `memecoin.bundles(mint)` | Wallets that bought in the coin's own launch block, and the ones that bought in the two blocks after it. | [docs](https://memecoinapi.com/endpoints/bundles/) |
| `memecoin.firstBuyers(mint)` | The first wallets that bought a pump.fun coin, in order, with what each paid and its % of supply. | [docs](https://memecoinapi.com/endpoints/first-buyers/) |
| `memecoin.sameBlockBuyers(mint)` | Wallets that bought in the coin's creation block or the next few, with the % of supply each took. | [docs](https://memecoinapi.com/endpoints/same-block-buyers/) |
| `memecoin.launches()` | The newest coins created on pump.fun: who made each, how far along its launch curve it is, its market cap. | [docs](https://memecoinapi.com/endpoints/launches/) |
| `memecoin.graduating()` | Coins 80 %+ through the pump.fun curve (the launch phase before a real pool), launched today, closest first. | [docs](https://memecoinapi.com/endpoints/graduating/) |
| `memecoin.graduated()` | Coins that just finished the pump.fun curve and now trade in a real pool (PumpSwap), newest first. | [docs](https://memecoinapi.com/endpoints/graduated/) |

### Memecoins: Stream

| Function | What it returns | Docs |
| --- | --- | --- |
| `stream({ channel })` | WebSocket feed: new launches, graduations and a coin's curve trades the moment they land on chain. | [docs](https://memecoinapi.com/endpoints/stream/) |
| `memecoin.streamRecent()` | The stream's last events over plain HTTP: the newest launches or graduations, up to 300. | [docs](https://memecoinapi.com/endpoints/stream-recent/) |

### Memecoins: Curve

| Function | What it returns | Docs |
| --- | --- | --- |
| `memecoin.curve(mint)` | A coin's bonding curve read from chain: reserves, price, progress, what is left to graduate. | [docs](https://memecoinapi.com/endpoints/curve/) |
| `memecoin.curveProgress(mint)` | How far along its bonding curve a coin is, in %, and how much more must be bought to graduate. | [docs](https://memecoinapi.com/endpoints/curve-progress/) |
| `memecoin.isGraduated(mint)` | Whether a coin has left its bonding curve, and which pool it trades in now when the pad says. | [docs](https://memecoinapi.com/endpoints/is-graduated/) |

### Memecoins: Token

| Function | What it returns | Docs |
| --- | --- | --- |
| `memecoin.token(mint)` | Everything about one coin in one call: price, market cap, holders, launchpad, stage, links. | [docs](https://memecoinapi.com/endpoints/token/) |
| `memecoin.price(mint)` | The coin's price in USD and SOL right now, with its 24-hour change. | [docs](https://memecoinapi.com/endpoints/price/) |
| `memecoin.ath(mint)` | The highest price and market cap the coin ever traded at, and how far below it is now. | [docs](https://memecoinapi.com/endpoints/ath/) |
| `memecoin.candles(mint)` | Open, high, low, close and volume candles for the coin's main pool. | [docs](https://memecoinapi.com/endpoints/candles/) |
| `memecoin.metadata(mint)` | The coin's name, ticker, description, image and the links its creator wrote about it. | [docs](https://memecoinapi.com/endpoints/metadata/) |
| `memecoin.socials(mint)` | The coin's website, X and Telegram links, from its metadata and its listings. | [docs](https://memecoinapi.com/endpoints/socials/) |
| `memecoin.age(mint)` | When the coin was created and when it graduated, with its age in minutes. | [docs](https://memecoinapi.com/endpoints/age/) |
| `memecoin.supply(mint)` | Total supply, decimals, and how much is still unsold on the pump.fun curve. | [docs](https://memecoinapi.com/endpoints/supply/) |
| `memecoin.holderCount(mint)` | How many wallets hold the coin, and how much the top 10, 20 and 40 hold together. | [docs](https://memecoinapi.com/endpoints/holder-count/) |
| `memecoin.pools(mint)` | Every pool the coin trades in, deepest first: DEX, liquidity, 24-hour volume. | [docs](https://memecoinapi.com/endpoints/pools/) |
| `memecoin.liquidity(mint)` | How many dollars sit in the coin's pools, in total and in its deepest one. | [docs](https://memecoinapi.com/endpoints/liquidity/) |
| `memecoin.volume(mint)` | Buy and sell volume, buy and sell counts, and the buy ratio over 5m, 1h, 6h and 24h. | [docs](https://memecoinapi.com/endpoints/volume/) |
| `memecoin.traders(mint)` | How many wallets traded the coin, net buyers, and buyers Jupiter rates as real (organic). | [docs](https://memecoinapi.com/endpoints/traders/) |
| `memecoin.trades(mint)` | The coin's latest trades in its main pool: wallet, buy or sell, size in USD, time. | [docs](https://memecoinapi.com/endpoints/trades/) |
| `memecoin.dexPaid(mint)` | Whether the team paid DexScreener for a profile, ads or boosts, and when. | [docs](https://memecoinapi.com/endpoints/dex-paid/) |
| `memecoin.theme(mint)` | What the coin is about (dogs, AI, politics…), from the words in its name and description. | [docs](https://memecoinapi.com/endpoints/theme/) |
| `memecoin.copycats(mint)` | Other coins using the same ticker or name, oldest first, so you can tell the original. | [docs](https://memecoinapi.com/endpoints/copycats/) |
| `memecoin.tokens()` | Up to 50 coins in one call: price, market cap, liquidity, volume, holders and launchpad for each. | [docs](https://memecoinapi.com/endpoints/tokens/) |
| `memecoin.prices()` | The price of up to 50 coins in one call, in USD and SOL, with each one's 24-hour change. | [docs](https://memecoinapi.com/endpoints/prices/) |

### Memecoins: Market

| Function | What it returns | Docs |
| --- | --- | --- |
| `memecoin.trending()` | The memecoins trending right now: Jupiter's ranking on Solana, GeckoTerminal's on every other chain. | [docs](https://memecoinapi.com/endpoints/trending/) |
| `memecoin.topVolume()` | The memecoins with the most dollars traded in the window. | [docs](https://memecoinapi.com/endpoints/top-volume/) |
| `memecoin.organic()` | Memecoins with the most real (not bot) trading, by Jupiter's organic score. | [docs](https://memecoinapi.com/endpoints/organic/) |
| `memecoin.gainers()` | The memecoins up the most in the window, among those with real volume. | [docs](https://memecoinapi.com/endpoints/gainers/) |
| `memecoin.losers()` | The memecoins down the most in the window, among those with real volume. | [docs](https://memecoinapi.com/endpoints/losers/) |
| `memecoin.boosted()` | Coins whose teams paid DexScreener for boosts (promotion), biggest spend first. | [docs](https://memecoinapi.com/endpoints/boosted/) |
| `memecoin.profiles()` | Coins that just paid for a DexScreener profile (a sign the team is still active). | [docs](https://memecoinapi.com/endpoints/profiles/) |
| `memecoin.takeovers()` | Coins whose creator left and the community took over (a CTO), newest first. | [docs](https://memecoinapi.com/endpoints/takeovers/) |
| `memecoin.search()` | Find memecoins by name or ticker, most liquid first. | [docs](https://memecoinapi.com/endpoints/search/) |
| `memecoin.narratives()` | What people are launching coins about right now, from the names of the chain's newest coins. | [docs](https://memecoinapi.com/endpoints/narratives/) |
| `memecoin.chainStats()` | A chain's 24h DEX volume and change, top DEXes and launchpads by volume and fees, and pump.fun launch rates. | [docs](https://memecoinapi.com/endpoints/chain-stats/) |
| `memecoin.chainsVolume()` | 24h DEX volume and its change for the main memecoin chains, biggest first, with each chain's share. | [docs](https://memecoinapi.com/endpoints/chains-volume/) |

### Memecoins: Safety

| Function | What it returns | Docs |
| --- | --- | --- |
| `memecoin.audit(mint)` | The fast checks in one call: mint and freeze authority, top-10 share, creator share and history. | [docs](https://memecoinapi.com/endpoints/audit/) |
| `memecoin.authorities(mint)` | Who can print more of the coin or freeze holders, read from the mint itself, plus Token-2022 extras. | [docs](https://memecoinapi.com/endpoints/authorities/) |
| `memecoin.warnings(mint)` | The warnings Jupiter shows for this coin: unverified, brand new, low liquidity and the rest. | [docs](https://memecoinapi.com/endpoints/warnings/) |
| `memecoin.sellTest(mint)` | Whether you could sell right now: quotes a 0.1 SOL buy and selling it straight back. | [docs](https://memecoinapi.com/endpoints/sell-test/) |
| `memecoin.bubblemap(mint)` | Top holders as bubbles, which wallets share a funder or funded each other, and how much each cluster holds. | [docs](https://memecoinapi.com/endpoints/bubblemap/) |
| `memecoin.holdersTop(mint)` | The 20 largest holders with their % of supply, flagged when one is the curve, a pool or the dev. | [docs](https://memecoinapi.com/endpoints/holders-top/) |
| `memecoin.safety(mint)` | One 0-99 score for how likely you can sell this coin after buying it, with the plain facts behind it. | [docs](https://memecoinapi.com/endpoints/safety/) |
| `memecoin.holders(mint)` | Who holds this pump.fun coin: top wallets with their %, the creator, launch-block buyers, brand-new wallets. | [docs](https://memecoinapi.com/endpoints/holders/) |

### Memecoins: People

| Function | What it returns | Docs |
| --- | --- | --- |
| `memecoin.coinCreator(mint)` | Who made this coin and how many coins they made and graduated before. | [docs](https://memecoinapi.com/endpoints/coin-creator/) |
| `memecoin.creatorCoins(wallet)` | Every pump.fun coin a wallet created, newest first, with each one's stage and market cap. | [docs](https://memecoinapi.com/endpoints/creator-coins/) |
| `memecoin.creatorRewards(wallet)` | The SOL in fees pump.fun owes this creator that they have not claimed yet. | [docs](https://memecoinapi.com/endpoints/creator-rewards/) |
| `memecoin.creatorTrades(mint)` | Every buy and sell the coin's creator made of it: did the dev sell? | [docs](https://memecoinapi.com/endpoints/creator-trades/) |
| `memecoin.creator(wallet)` | Every pump.fun coin this wallet created: how many, how many graduated, how many went to zero. | [docs](https://memecoinapi.com/endpoints/creator/) |

### Memecoins: Wallet

| Function | What it returns | Docs |
| --- | --- | --- |
| `memecoin.walletHoldings(wallet)` | The memecoins a wallet holds right now, with what each is worth. | [docs](https://memecoinapi.com/endpoints/wallet-holdings/) |
| `memecoin.walletTrades(wallet)` | A wallet's latest memecoin buys and sells, from its own transactions. | [docs](https://memecoinapi.com/endpoints/wallet-trades/) |
| `memecoin.walletPnl(wallet)` | What a wallet spent and got back on one coin: realised profit, open position, in SOL and USD. | [docs](https://memecoinapi.com/endpoints/wallet-pnl/) |
| `memecoin.walletAge(wallet)` | When a wallet first appeared on chain, and whether it is brand new (under a day old). | [docs](https://memecoinapi.com/endpoints/wallet-age/) |

### Memecoins: Launchpads

| Function | What it returns | Docs |
| --- | --- | --- |
| `memecoin.pads()` | Every launchpad we recognise, its program, and whether its curve is decoded from chain or only detected. | [docs](https://memecoinapi.com/endpoints/pads/) |
| `memecoin.launchpad(mint)` | Which launchpad a coin was launched on, how we know, its curve account and its creator. | [docs](https://memecoinapi.com/endpoints/launchpad/) |
| `memecoin.padLaunches(pad)` | The newest coins seen on one launchpad, newest first, with creator, market cap and curve %. | [docs](https://memecoinapi.com/endpoints/pad-launches/) |
| `memecoin.padStats(pad)` | One launchpad's recent launches counted: how many, its share of all pads, how many graduated. | [docs](https://memecoinapi.com/endpoints/pad-stats/) |

## Built on this

Small single-purpose tools that use the same API:

- [pumpfun-new-tokens](https://github.com/blixtrade/pumpfun-new-tokens): pump.fun New Tokens
- [pumpfun-graduation-tracker](https://github.com/blixtrade/pumpfun-graduation-tracker): pump.fun Graduation Tracker
- [pumpfun-bonding-curve](https://github.com/blixtrade/pumpfun-bonding-curve): pump.fun Bonding Curve Progress
- [memecoin-bundle-checker](https://github.com/blixtrade/memecoin-bundle-checker): Memecoin Bundle Checker
- [pumpfun-sniper-checker](https://github.com/blixtrade/pumpfun-sniper-checker): pump.fun Sniper Checker
- [pumpfun-dev-checker](https://github.com/blixtrade/pumpfun-dev-checker): pump.fun Dev Checker
- [memecoin-holders](https://github.com/blixtrade/memecoin-holders): Memecoin Top Holders
- [memecoin-safety-score](https://github.com/blixtrade/memecoin-safety-score): Memecoin Safety Score
- [memecoin-honeypot-checker](https://github.com/blixtrade/memecoin-honeypot-checker): Memecoin Honeypot Checker
- [pumpfun-creator-fees](https://github.com/blixtrade/pumpfun-creator-fees): pump.fun Creator Fees Checker
- [memecoin-wallet-pnl](https://github.com/blixtrade/memecoin-wallet-pnl): Memecoin Wallet PnL
- [pumpfun-stream](https://github.com/blixtrade/pumpfun-stream): pump.fun Live Stream
- [memecoin-trending](https://github.com/blixtrade/memecoin-trending): Trending Memecoins
- [memecoin-price](https://github.com/blixtrade/memecoin-price): Memecoin Price API
- [memecoin-launchpad-tracker](https://github.com/blixtrade/memecoin-launchpad-tracker): Memecoin Launchpad Tracker
- [pumpfun-api](https://github.com/blixtrade/pumpfun-api): pump.fun API for JavaScript
- [memecoin-api-python](https://github.com/blixtrade/memecoin-api-python): Memecoin API for Python
- [memecoin-scanner](https://github.com/blixtrade/memecoin-scanner): Memecoin Scanner
- [smart-money-tracker](https://github.com/blixtrade/smart-money-tracker): Smart Money Tracker
- [pumpfun-sniper-alerts](https://github.com/blixtrade/pumpfun-sniper-alerts): pump.fun Sniper Alerts
- [memecoin-telegram-bot](https://github.com/blixtrade/memecoin-telegram-bot): Memecoin Telegram Bot
- [pumpfun-discord-alerts](https://github.com/blixtrade/pumpfun-discord-alerts): pump.fun Discord Alerts
- [memecoin-mcp-server](https://github.com/blixtrade/memecoin-mcp-server): Memecoin MCP Server
- [memecoin-portfolio-tracker](https://github.com/blixtrade/memecoin-portfolio-tracker): Memecoin Portfolio Tracker
- [memecoin-copycat-checker](https://github.com/blixtrade/memecoin-copycat-checker): Memecoin Copycat Checker


## FAQ

**Is there a free memecoin API?** Calls are paid per call from prepaid credit, and cached answers are free. See [pricing](https://memecoinapi.com/pricing).

**Does it cover pump.fun before graduation?** Yes. Bonding curves are read on chain, so a coin is visible from its first block, before any DEX pool exists.

**Which launchpads?** pump.fun, LetsBonk, Bags, Believe, Moonshot, Boop, Jup Studio, Meteora DBC, Raydium LaunchLab and more on Solana, plus Clanker, four.meme and others on EVM chains. Full list: `memecoin.pads()`.

**Can AI agents use it?** Yes, through the hosted [MCP server](https://memecoinapi.com/mcp/) or this SDK.

## Contributing

Zero runtime dependencies and a fast offline test suite (`npm test` — no API key required).

- Browse open **[good first issues](https://github.com/blixtrade/memecoin-api/labels/good%20first%20issue)** or **[all open Blix Trade issues](https://github.com/search?q=org%3Ablixtrade+is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22&type=issues)**.
- Comment on an issue to claim it, then open a PR (see [CONTRIBUTING.md](https://github.com/blixtrade/.github/blob/main/CONTRIBUTING.md)).
- Merged PR contributors are credited in release notes, listed on the [@blixtrade org profile](https://github.com/blixtrade), and invited as community org members.


## Multi-Chain Rug Checkers from Blix Trade

Free, zero-dependency, zero-API-key rug pull & honeypot scanners across major chains:

| Tool | Chains & Checks |
|---|---|
| [**multichain-rug-checker**](https://github.com/blixtrade/multichain-rug-checker) | Universal 15+ chain scanner (ETH, BNB, Base, Arbitrum, Optimism, Polygon, Avalanche, Robinhood Chain, Solana, Sui, TON) |
| [**bnb-rug-checker**](https://github.com/blixtrade/bnb-rug-checker) | BNB Smart Chain (BSC / BEP-20) & Four.meme honeypot simulation, buy/sell taxes, mint, proxy & LP lock |
| [**robinhood-rug-checker**](https://github.com/blixtrade/robinhood-rug-checker) | Robinhood Chain (Mainnet 4663 & Testnet 46630) direct RPC bytecode disassembly, EIP-1967 proxy & holders |
| [**solana-rug-checker**](https://github.com/blixtrade/solana-rug-checker) | Solana & pump.fun authorities, Token-2022 traps, holders, liquidity, `--batch-file` & `--csv` |
| [**base-rug-checker**](https://github.com/blixtrade/base-rug-checker) | Base (Chain ID 8453) Clanker, Virtuals, Aerodrome & Uniswap honeypot & rug scanner |
| [**eth-rug-checker**](https://github.com/blixtrade/eth-rug-checker) | Ethereum Mainnet (ERC-20) & Uniswap honeypot simulation, taxes & LP lock scanner |

## License

MIT. Not affiliated with pump.fun or any launchpad named here. Nothing here is financial advice.
