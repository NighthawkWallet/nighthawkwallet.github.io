---
layout: page
title: Privacy Policy
description: What Nighthawk keeps on your device, what our public server and this website can see, and who else is involved.
include_in_header: false
---

**Last updated: 26 December 2026**

Nighthawk has no accounts, no ads, no analytics and no trackers. We don't sell data. We never receive your keys or your balance, and we can't read your private messages.

This policy covers Nighthawk for Android, iPhone and iPad, Nighthawk Desktop, Moonshine, our public test server and this website. They are made by Nighthawk Apps ("we"). The code is open, so you can [check what we say here](https://github.com/nighthawk-apps).

## What stays on your device

- **Your wallet:** the 22 recovery words, your keys, your payments and your balance.
- **Your chats:** contacts, private messages and messages waiting to be sent.
- **Your settings:** your PIN or passphrase, your theme, and the server and network you chose.

The words and keys are stored encrypted. We have no copy, so we can't recover them, and we can't hand them to anyone.

To remove them from a phone, open Settings, Advanced and choose **Delete Wallet** on Android or **Nuke wallet** on iPhone, before you delete the app. Write down your 22 words first.

## What our public server sees

The apps use our server for the DarkFi test network, `testnet.lightwalletd.com`, until you choose another. It sees:

- which stretch of blocks your wallet asks for,
- the encrypted payments it passes on to the network,
- the IP address the connection comes from.

With Nym or Tor on, that address belongs to the Nym or Tor network and not to you. The phone apps start with Nym. The desktop app and Moonshine start with Tor. If you choose a direct connection, the server sees your own IP address.

What the server keeps:

- **Payments it passed on:** which IP address sent them, in memory for up to 24 hours. This prevents abuse.
- **UnifOMR, if you turn on this experiment:** the key that looks for your payments, in memory for up to 24 hours. A public entry stays on the server so that others can pay you this way.

Since 26 December 2026 the server keeps no log of visitors or of connections that break off. An older error log from before that day still exists. It has the time, the IP address, its country and the kind of request, and no fixed deletion date yet.

Cloudflare carries the traffic between you and our server, so it can see the same things. [Cloudflare's privacy policy](https://www.cloudflare.com/privacypolicy/) covers what it does with them.

You can also run [a server of your own](/lightwalletd/) and enter it in the settings.

## What others can see

- **The DarkFi network** receives your payments. They hide the sender, the recipient and the amount.
- **Chat** runs on DarkIRC, a public network that we don't control. Everyone can read public channels, and anyone may keep what's written there. Private messages are encrypted for the person you write to, but others can see that an encrypted message exists. We can't delete messages from the network.
- **Nym and Tor** carry your traffic. They're run by many independent operators.
- **Prices in your own currency** are off until you pick one, and exist only on the phone. The app then asks CoinGecko for the price of DRK, through the network you chose. [CoinGecko's privacy policy](https://www.coingecko.com/en/privacy) applies.
- **Calls** go through a relay that you enter yourself. It sees both IP addresses and the size and timing of the traffic, but not what's said or shown. If you allow direct calls, the other person sees your IP address.
- **The block explorer** opens in your browser, outside Nym and Tor. That site sees your IP address and which payment you look at.

## What the apps may ask for

Each permission belongs to a feature, and you can say no.

- **Camera:** to scan QR codes and for video calls.
- **Microphone:** for calls.
- **Bluetooth and nearby devices:** for the nearby mesh, which is off until you start it.
- **Notifications:** for messages, calls and sync, while the app is running.
- **Fingerprint or face:** to unlock. Your phone does the check, and the app only learns whether it worked.

## Where you get the apps

Apple, Google, F-Droid and GitHub have their own privacy policies and may tell us how often an app was downloaded. If you test the iPhone app through TestFlight, Apple also gives us crash reports, how often you use the app and any feedback you send. If we invited you by email, that comes with your name and address.

## This website

This site uses no cookies and loads nothing from other companies. If you switch between light and dark, your browser remembers that on your device.

GitHub hosts the site and logs visitors' IP addresses for security, as [GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) explains. We don't get those logs.

## When you write to us

If you send us an email or open an issue on GitHub, we see what you send and use it to answer you. Issues on GitHub are public, so never put your 22 words or a payment you want to keep private there. We will never ask for your words.

## Your rights

You can ask what we have about you, and ask us to correct or delete it. For the older error log, tell us the IP address and roughly when you connected, because we have nothing else to find you by.

## Children

Nighthawk isn't made for children under 13, and we don't knowingly collect anything about them.

## The earlier Zcash app

Nighthawk for Zcash is no longer supported. The policy it was published with, from 2021, is kept [on GitHub](https://github.com/NighthawkWallet/nighthawkwallet.github.io/blob/5fcd0157dbca77c99e77e7ff051a7da9c880504f/_pages/privacypolicy.md).

## Changes

Nighthawk runs on a test network today. We plan to support DarkFi's main network once it's live and we have tested the wallet with it, and we'll update this page before we do. The date at the top changes with every update, and [all earlier versions](https://github.com/NighthawkWallet/nighthawkwallet.github.io/commits/master/_pages/privacypolicy.md) stay public.

## Contact

Nighthawk Apps, [{{ site.email_address }}](mailto:{{ site.email_address }})
