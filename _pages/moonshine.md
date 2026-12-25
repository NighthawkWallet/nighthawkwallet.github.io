---
layout: product
title: Moonshine
heading: Moonshine
lead: The Nighthawk wallet for your terminal. Small, scriptable, and happy on a server with no screen.
description: Moonshine is a command-line light wallet for DarkFi. Send, receive, issue tokens, run DAOs and deploy contracts from the terminal, over Tor.
button: Get Moonshine
button_link: /download/#moonshine
source: moonshine
picture: moon
---

```bash
export MOONSHINE_WALLET_PASS='your-strong-passphrase'

moonshine wallet create main
moonshine address default
moonshine sync
moonshine balance
moonshine tx send --to <address> --amount 1.5 --token DRK
```

That's a wallet, an address and a payment. It talks to our public test server over Tor unless you tell it otherwise.

<div class="things" markdown="1">
<div markdown="1">
### Everyday money
Send, receive, make a payment request, and look back through your history. Notes are encrypted to the person you pay.
</div>
<div markdown="1">
### Tokens
Create one, mint more of it, or freeze the supply for good.
</div>
<div markdown="1">
### DAOs
Create, fund, propose, vote and pay out, all from the command line.
</div>
<div markdown="1">
### Contracts
Deploy your own WASM contract to DarkFi, and lock it when it's done.
</div>
</div>

## Safe by default

- **Tor is on.** Connections to a server on another machine go through Tor, and only to a server whose certificate it knows.
- **Encrypted on disk.** The wallet database opens only with your passphrase, which is never written down for you. Lose it, and you need your 22 words.
- **It checks before it cheers.** A payment counts as sent only once the network has it.
- **Post-quantum handshake.** It offers the server a key exchange that's built to resist quantum computers, and falls back to the usual one if the server can't do it.

## Good to know

- There's a ready-made file for 64-bit Linux, such as Ubuntu 24.04 or Debian 13. On a Mac, or for the newest version, you build it yourself.
- Your change from a payment is ready to spend after the next sync.
- It runs on DarkFi's test network, where coins have no value.

[All commands](https://github.com/nighthawk-apps/moonshine/blob/master/docs/readme-extended.md) · [Create a token and a DAO, step by step](https://github.com/nighthawk-apps/moonshine/blob/master/docs/deploy-a-dao.md)
