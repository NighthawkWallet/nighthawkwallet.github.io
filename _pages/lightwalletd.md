---
layout: product
title: lightwalletd
heading: darkfi-lightwalletd
lead: The server that lets a phone use DarkFi without downloading all of it. It never holds a key.
description: darkfi-lightwalletd is the server behind the Nighthawk wallets. Use the public DarkFi testnet server, or run your own.
button: Get the server
button_link: /download/#lightwalletd
source: darkfi-lightwalletd
picture: bloom
---

A full DarkFi node is a lot to ask of a phone. So this server follows the network for you, trims every block down to what a wallet needs, and hands it over. When you pay someone, it passes your payment on.

<div class="things" markdown="1">
<div markdown="1">
### What it sees
Which stretch of blocks a wallet asks for, and the payments it passes on, which are encrypted. If you connect without Nym or Tor, it also sees your IP address.
</div>
<div markdown="1">
### What it never sees
Your 22 words, your keys, your balance, or which payments in those blocks are yours. Your own device works that out.
</div>
</div>

## Use ours

We run a public server for the DarkFi test network. Every Nighthawk wallet uses it from the start:

```
https://testnet.lightwalletd.com
```

It's a trial server for test coins, so it may restart or go offline while we work on it.

## Run your own

You need a Linux machine or a Mac, and a DarkFi node running beside it.

1. [Download it](/download/#lightwalletd) or [build it](https://github.com/nighthawk-apps/darkfi-lightwalletd#prerequisites--build).
2. Copy `lightwalletd.toml.example` to `lightwalletd.toml`, and set the network and the address of your node.
3. Start it:

```bash
darkfi-lightwalletd --config lightwalletd.toml
```

Then enter its address in your wallet under Settings. A server that others can reach needs a certificate, and it won't start without one.

[Running it day to day](https://github.com/nighthawk-apps/darkfi-lightwalletd/blob/main/docs/OPERATIONS.md) · [Hardening](https://github.com/nighthawk-apps/darkfi-lightwalletd/blob/main/docs/deploy-hardening.md) · [Certificates](https://github.com/nighthawk-apps/darkfi-lightwalletd/blob/main/docs/TLS_PINNING.md) · [What it defends against](https://github.com/nighthawk-apps/darkfi-lightwalletd/blob/main/docs/security-threat-model.md)

## Build on it

- It speaks gRPC, and the [protocol file](https://github.com/nighthawk-apps/darkfi-lightwalletd/blob/main/proto/lightwallet.proto) is in the repository.
- [Blackhawk](https://github.com/nighthawk-apps/blackhawk) is the wallet core that our apps share. Use it to put DarkFi in an app of your own.
- [An AI agent can use it too](https://github.com/nighthawk-apps/darkfi-lightwalletd/blob/main/docs/mcp-agents.md), through a small program on your own computer. It can only read unless you allow it to pay, and you set the limit.
- **UnifOMR** is an experiment that lets the server find your payments without learning which ones they are. It's off in the wallets by default, and it [misses some payments](https://github.com/nighthawk-apps/darkfi-lightwalletd/blob/main/docs/unifomr_mvp_limits.md).
