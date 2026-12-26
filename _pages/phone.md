---
layout: product
title: Android and iPhone
heading: Nighthawk on your phone
lead: Your wallet, your chat and your crew's shared pot, in one app that only you can open.
description: Nighthawk for Android and iPhone is a private DarkFi wallet with built-in chat, DAOs and experimental calls. It runs on the test network.
button: Get it for Android
button_link: /download/#android
source: nighthawk-android-wallet
picture: wing
---

<div class="things" markdown="1">
<div markdown="1">
### Money
Send DRK or a token of your own to a contact, a QR code or an address. You see the fee before you send. Add a note, and only the other person can read it.
</div>
<div markdown="1">
### Chat
It's built in, and there's no phone number or email to hand over. Join a public channel, or write to one person in private. Ask for money and pay it without leaving the conversation.
</div>
<div markdown="1">
### DAOs and tokens
Start a shared treasury, propose a payment, vote and pay out. Each DAO gets its own star sign, so you never mix up two with the same name.
</div>
<div markdown="1">
### Nighthawk ID
A name you can hand out. It comes from your 22 words, and it shows neither your address nor your balance. You can also use it for encrypted peer-to-peer (P2P) voice and video calls. Whoever has it can recognize you, so share it with care.
</div>
</div>

## Safe by default

- **Nym from the first start.** Wallet, chat and price traffic goes through the Nym mixnet. You can switch to Tor, or rule out direct connections altogether.
- **A PIN with a temper.** Five wrong tries lock the app, and every lockout after that takes longer. Fingerprint, Face ID and Touch ID work too.
- **Nothing to leak.** No analytics, no crash reports, no account.
- **Quiet about secrets.** Your 22 words are hidden from screenshots and screen recordings, and what you copy is cleared from the clipboard.

## Still experimental

- **Voice and video calls.** One to one, between Android and iPhone, from version 3.3.04. You need to enter a call relay of your own, because none is built in. Compare the code on both screens to be sure who you're talking to.
- **Nearby mesh.** Phones close to each other can pass chat along over Bluetooth, for when the network is slow or gone. Android needs version 12 or newer.

## Good to know

<div class="table" markdown="1">

| | Android | iPhone |
|---|---|---|
| Works on | Android 8.1 or newer, 64-bit | iOS 17 or newer |
| Where it is | An APK on GitHub | [Testing on TestFlight]({{ site.testflight_link }}) |
| In the background | Syncs about once a day | Stops when you close the app, so messages wait until you open it |

</div>

- The app holds one wallet at a time.
- The DEX tab is a placeholder. There's nothing to trade on yet.
- It all runs on DarkFi's test network, where coins have no value.

[Everything the Android app does](https://github.com/nighthawk-apps/nighthawk-android-wallet/blob/nighthawk-dark/docs/app-features.md) · [Everything the iPhone app does](https://github.com/nighthawk-apps/nighthawk-ios-wallet/blob/nighthawk-dark/docs/app-features.md)

{% include zcash.html %}
