---
layout: product
title: How it works
lead: What happens when you press Send, who can see it, and where the protection ends.
description: How Nighthawk keeps payments and messages private, from the 22 words on your device to the DarkFi network, and what it can't protect.
picture: key
---

## Your 22 words

When you create a wallet, your device makes up 22 words. Every key comes from them. Nighthawk has no copy, so nobody can lock you out, and nobody can let you back in if you lose them. Write them down on paper.

The same words open the same wallet on your phone, your computer and in Moonshine. On the phone they also bring back your Nighthawk ID.

## Paying someone

On DarkFi, every payment is shielded. There's no public kind to choose by mistake. Your device writes a zero-knowledge proof, which shows the network that the coins are real, yours and unspent, without showing which coins, how much, or who gets them.

Tokens you create and votes in a DAO are shielded the same way.

## Getting it out

Before anything leaves your device, it goes through one of two networks that hide where you are:

- **Nym**. It passes your traffic through five stops and mixes in fake traffic, so that timing gives less away.
- **Tor**. Moonshine uses only this one, and you can turn it off there.

Nym is the default on the phone, Tor on the desktop, and you can switch between them in both. You can also turn direct connections off there, and then nothing goes out without that cover.

## Finding what's yours

Nobody can tell your wallet "this payment is for you", because nobody else knows. So the wallet downloads small versions of the blocks and tries each payment with your key, on your device. It asks for them in fixed, even-sized stretches, so the server doesn't learn exactly where you left off.

The sync light is green only while the server is keeping up with the network. If the server falls behind, the wallet says so.

That server is called lightwalletd. [See what it does, or run your own](/lightwalletd/)

## Writing to someone

Chat runs on DarkIRC, a network with no central server. Every message goes to every peer, so what protects a private message is its encryption.

- **Between two Nighthawk contacts**, the first secret is made in two ways at once, one of them built to resist quantum computers. Later keys keep changing, so one stolen key doesn't open old messages.
- **With someone on another DarkIRC app**, messages are encrypted in DarkIRC's own way, without those extras.
- **In a public channel**, everyone can read along.

## Where it ends

- **It's a test network.** The coins have no value, and the network can stall or be reset.
- **A broken phone can't keep secrets.** If someone controls your device, they see what you see.
- **The server can hold things back.** It can't take or fake your money, but it could show you an old state of the network. The wallet checks that blocks follow each other, and it relies on the server for the newest ones.
- **A direct connection shows your IP address.** So does a call relay, which sees both sides of a call, though not what's said.
- **Quantum computers.** The first secret between Nighthawk contacts is made to resist them. The signatures on contact cards aren't yet, and we make no such claim for the DarkFi network itself.
- **It's young software.** There may be bugs. [Tell us about a security problem in private](/disclosure/).

## For the curious

<details markdown="1">
<summary>The parts, by name</summary>

[Blackhawk](https://github.com/nighthawk-apps/blackhawk) is the shared core of the Android, iPhone and desktop apps, written in Rust: wallet, sync, Nym, Tor and chat. [darkfi-lightwalletd](https://github.com/nighthawk-apps/darkfi-lightwalletd) serves compact blocks over gRPC. Payments use DarkFi's Halo 2 proofs.

</details>

<details markdown="1">
<summary>The encryption between contacts</summary>

Sessions start from a hybrid ML-KEM-768 and X25519 secret and continue with a Double Ratchet, inside DarkIRC's own encryption. The ratchet's later steps use X25519 only. [The details](https://github.com/nighthawk-apps/blackhawk/blob/main/docs/readme-extended.md#post-quantum-dms).

</details>

<details markdown="1">
<summary>UnifOMR, the private way to find payments</summary>

An experiment that you can turn on under Settings, Advanced. The server finds your payments without learning which ones they are. It only finds payments from people who use it on the same server, so it's off by default. [The limits](https://github.com/nighthawk-apps/darkfi-lightwalletd/blob/main/docs/unifomr_mvp_limits.md).

</details>

<details markdown="1">
<summary>The security models</summary>

[Android](https://github.com/nighthawk-apps/nighthawk-android-wallet/blob/nighthawk-dark/docs/security-threat-model.md) · [iPhone](https://github.com/nighthawk-apps/nighthawk-ios-wallet/blob/nighthawk-dark/docs/security-threat-model.md) · [Desktop](https://github.com/nighthawk-apps/nighthawk-desktop/blob/main/docs/security-threat-model.md) · [Moonshine](https://github.com/nighthawk-apps/moonshine/blob/master/docs/security-threat-model.md) · [lightwalletd](https://github.com/nighthawk-apps/darkfi-lightwalletd/blob/main/docs/security-threat-model.md)

</details>
