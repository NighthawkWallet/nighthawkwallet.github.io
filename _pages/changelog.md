---
layout: page
title: Changelog
include_in_header: true
---

# Changelog

## **Version 3.5.00 (2026-12-30)**
- Android and iOS `3.5.00` (`30500800`), desktop `3.5.0`, Moonshine `3.5.0`. Blackhawk `0.4.14`. lightwalletd `0.3.28`.
- Adds UnifOMR v4 wallet sync across Android, iOS, desktop, Moonshine, Blackhawk, and `darkfi-lightwalletd` (proto `4.0.0`). Update your wallet and lightwalletd server together.
- Hardens DAO vote verification: fails closed if `darkfi-lightwalletd` does not advertise `dao_vote_commitments`, and rewinds before purging unverified DAO vote records on upgrade.
- Tightens transport and network safety: refuses uninitialized loopback proxy ports in desktop mining, preserves mainnet server preferences on recovery, and migrates desktop preferences to opt-in `unifOmrV4`.
- Strengthens Moonshine reorg anchor checks across v4 OMR snapshot heights and improves real-server sync reliability.
- Fixes iOS chat contact safety: prevents an unverified contact key from being overwritten by another key and clears a scanned wallet address when a contact key changes.
- Fixes Android chat and wallet reliability issues from the 2026-12-29 review pass.

## **Version 3.4.01 (2026-12-29)**
- Android and iOS `3.4.01` (`30400801`), desktop `3.4.1`, Moonshine `3.4.1`. Blackhawk `0.4.13`. lightwalletd `0.3.27`.
- **Android: update if you have `3.4.00`.** Its first sync started over every 20 seconds until it was connected, so a long sync never ended.
- The new APK installs over `3.4.00` and over the versions from `3.01.22` to `3.3.05`, and your wallet stays. Only on Android 8.1, `3.4.00` cannot be updated: write down your recovery phrase, uninstall it, install `3.4.01` and restore.
- lightwalletd `0.3.27` and the new wallets belong together. The DAO vote format changed. Update the wallet and that server together.
- iOS asks for the PIN when sending, if Face ID is not set up. DAO transactions, and issuing or freezing a token, ask for the PIN on iOS.
- A payment whose answer was lost is not offered again.
- A wallet restored from its phrase finds payments to its other addresses.
- On iOS, a restored wallet with an unknown birthday scans from the start. A ringing call no longer holds the lock off.
- A payment link that asks for a token other than DRK is refused. It was paid in DRK.
- On Android, a new PIN counts at once, DAO and token transactions ask for it, and long dialogs stay usable with large text.
- Moonshine `3.4.1` and lightwalletd `0.3.27` have ready-made files for Linux again.

## **Version 3.4.00 (2026-12-26)**
- Android and iOS `3.4.00` (`30400800`), desktop `3.4.0`, Moonshine `3.4.0`. Blackhawk `0.4.12`. lightwalletd `0.3.26`.
- Android and iOS reject dot-thousands inputs in comma-decimal locales so `1.000` is never read as `1`, and Android payment links reject 9th decimal places instead of truncating.
- iOS guards verified contacts against unsigned key replacement, clears queued outbox messages on key rotation, and displays UTC timestamps in the transaction list.
- Desktop hardens DM key rotation (clearing stale ML-KEM keys, requiring strictly greater epoch, rejecting conflicting NHID), rejects leading-zero grouped thousands (`01,000`), and pins CI to the release Blackhawk commit.
- Moonshine reserves broadcast inputs before sending, stops lower served tips from releasing active holds, and dates exact-spend/burn transactions on confirmation.
- Blackhawk preserves the earliest UnifOMR rewind height across multiple `rescan_from()` calls, writes circuit cache markers atomically, and updates `blackhawk-mcp` docs with localnet and Claude Haiku agent learnings.
- lightwalletd guards `SendTransaction` clue/metadata writes against non-original peers before storage and fails loudly if rollback cannot unload the old service.

## **Version 3.3.05 (2026-12-24)**
- Android and iOS `3.3.05` (`30300805`), desktop `3.3.6`, Moonshine `3.3.5`. Blackhawk `0.4.11`. lightwalletd `0.3.25`.
- If a payment never reached the network, the wallet says so and shows it as failed in history; coins from a stuck send come back after sync.
- Chat opens on a line that marks where you stopped reading.
- A restored wallet lists your own payments as sent, not their change as money received.
- New message, payment and call sounds on Android, iOS and desktop.
- Moonshine and the core wallet remember broadcasts through a lost answer or a reorg; lightwalletd no longer treats a darkfid broadcast failure as success.

## **Desktop 3.3.5 (2026-12-23)**
- Desktop `3.3.5` only, with Blackhawk `0.4.10`. Android and iOS stay at `3.3.04`. **Update if you use desktop 3.3.4 or older on macOS or Linux.**
- macOS: actions that ask for a confirmation work again. Before, sending DRK, showing the recovery phrase in Settings, removing a wallet and freezing a token silently did nothing.
- Linux: the wallet still opens after a restart. If an older version already lost its key, your 22 recovery words open the wallet that is on the computer.
- "Send everything" works for any mix of coins. It could fail because the network fee was not counted.
- New DAO screens show how a vote stands, how much time is left and what is waiting for you. Every DAO has its own star sign, so two DAOs with the same name can be told apart.
- A new token can no longer take the name "DRK" or the name of another token.

## **Version 3.3.04 (2026-12-22)**
- Android and iOS `3.3.04` (`30300804`), desktop and Moonshine `3.3.4`. Blackhawk `0.4.9`. lightwalletd `0.3.24`.
- Calls on Android and iOS are rebuilt on one shared call engine: steadier audio when packets are lost, and video that adapts to your connection. **Both people need this version to call each other**; 3.3.03 and older cannot call it.
- The six-digit call safety code now also catches someone relaying the call with stolen contact keys, and a call becomes active only once it has its code.
- Wallet connections over Tor no longer stall, and a Nym tunnel that stops forwarding is replaced within seconds.
- If a wallet database cannot be opened, Android keeps it instead of starting a new one, and creating a wallet cannot replace a restored one.
- Queued chat messages are no longer sent twice or lost on Android and iOS. Desktop no longer switches to a direct connection silently.
- Moonshine checks the Merkle tree before trusting it and continues an interrupted sync instead of starting over.
- Blackhawk adds `blackhawk-mcp`, a server that lets an AI agent query the network and, only if you allow it, use a wallet. Trial decryption is the standard sync method everywhere; UnifOMR stays experimental.

## **Version 3.3.03 (2026-12-21)**
- Android and iOS `3.3.03` (`30300803`), desktop and Moonshine `3.3.3`. Blackhawk `0.4.8`. lightwalletd `0.3.23`.
- Ships the post-3.3.02 audit pass: mesh and chat hardening on Android and iOS, call relay and RTC fixes, Moonshine wallet DB and sync improvements, and desktop chat relay tests.
- Blackhawk adds `docs/agent-transact.md` for agents transacting on testnet via public lightwalletd. `blackhawk-scan` moves to zakura-pasta-curves 7.x.

## **Version 3.3.02 (2026-12-17)**
- Android and iOS `3.3.02` (`30300802`), desktop and Moonshine `3.3.2`. Blackhawk `0.4.7`. lightwalletd `0.3.22`.
- With UnifOMR on, Android, iOS and desktop sync refuse a server digest that lacks the hash used to catch a chain reorg between its two rounds. Moonshine already did.
- Android: an unsigned contact link saves only the direct-message key and a suggested nickname. It cannot claim a Nighthawk ID, message epoch or capabilities, and a new key saved under an existing name drops that contact's ID, so a forged link cannot show another person's safety number. iOS already did both. Starting a private chat from a signed card posted in chat keeps that card and its post-quantum key.
- Android: sending messages in the background no longer stops chat that the app, a call or the keep-alive service is using. The symptom was a missed incoming call shortly after sending a message.
- iOS refuses messages and calls when a saved contact's stored post-quantum key is damaged, instead of treating that contact as having no post-quantum key.
- Desktop macOS installers are ad-hoc signed. Developer ID signing runs only when that release is configured for it.

## **Version 3.3.01 (2026-12-16)**
- Android and iOS `3.3.01` (`30300801`), desktop and Moonshine `3.3.1`. Pick Wallet or Chat as the tab the app opens on; desktop opens on Wallet and remembers your last tab.
- With an app PIN set, a call can no longer be answered from the notification before you unlock.
- Calls set to go through Tor or Nym never fall back to a direct connection, and now log in to the built-in Tor or Nym proxy when they relay.
- Contact cards are signed and post-quantum on Android, iOS and desktop, and a card with a damaged post-quantum key is refused. Desktop accepts a signed card or a pasted DM key and refuses unsigned links.
- Strict UnifOMR sync no longer stalls on some payments, and older DM sessions no longer get stuck. One failed message no longer holds up the rest on desktop.
- Blackhawk `0.4.6`. lightwalletd `0.3.22` hardens the UnifOMR server against abuse.

## **Version 3.3.00 (2026-12-13)**
- Android and iOS `3.3.00` (`30300800`), desktop `3.3.0`. New original wallpaper.
- Every screen is translated into all supported languages; the desktop app gains 29 languages, with right-to-left for Hebrew, Urdu and Uyghur.
- The receive screen reads "DarkFi address to receive funds". Share key moves into the chat + menu as Public Key.
- The sync timeline flows with network activity and pauses when idle. The Nym prompt is centered and the chat tabs no longer cover the wordmark.
- Android: fixes a crash when opening View Licenses. F-Droid now builds and signs the app itself.

## **Version 3.2.10 (2026-12-11)**
- Android and iOS `3.2.10` (`30200810`). Chats between Nighthawk users are post-quantum and resent until delivered; share your card again with existing contacts.
- Calls can relay through Nym or Tor. Call messages posted in public channels are ignored.
- Chat restarts cleanly after a network change, and Nym stays connected when you return to the app.
- With an app PIN, notifications hide messages. Settings are regrouped. Sync shows a scrolling activity timeline.
- DAO voting works after a restore. Experimental UnifOMR reveals less to the server (light-wallet protocol `3.0.0`).
- Wallet sync decrypts incoming notes more than twice as fast. With no theme chosen, the app follows your system, and iOS no longer crashes at launch after choosing the Paper theme.
- Tor runs on Arti 0.49. Desktop and Moonshine `3.2.10` default to Tor. Blackhawk `0.4.5`. lightwalletd `0.3.21`.

## **Version 3.2.09 (2026-12-07)**
- Android and iOS `3.2.09` (`30200809`). A new wallet reads the lightwalletd tip and stores the last 1000-block checkpoint behind it, so a restore does not scan from genesis.
- Two-phone audio and video calls link on a direct path, including after Home. Call notifications do not show the contact name. The default call path still needs a relay server before it can connect.
- Desktop and Moonshine `3.2.9`. Blackhawk `0.4.4`. lightwalletd `0.3.20` keeps a payment clue when a broadcast reply is lost.

## **Version 3.2.07 (2026-12-05)**
- Android and iOS `3.2.07` (`30200807`). Trial decryption stays the default and does not write the Money tree.
- A spend rebuilds that tree from genesis and checks the root against lightwalletd before sending.
- UnifOMR stays opt-in. Desktop and Moonshine stay `3.2.6`. lightwalletd stays `0.3.18`. Blackhawk stays `0.4.3`.

## **Version 3.2.06 (2026-12-02)**
- Wide windows use a left rail. iPad is a native layout. The selection bar stays on the rail's left edge.
- Chat text uses IBM Plex. Kenney sounds play for chat, connect, send, and receive.
- New recovery phrases use 22 distinct words. Older phrases that repeat a word still restore.
- Testnet sync defaults to the TLS host. Clients send a gRPC content type Cloudflare will proxy.
- Lockstep: Android and iOS 3.2.06 (`30200806`), desktop and Moonshine 3.2.6, lightwalletd 0.3.18. Blackhawk stays 0.4.2.

## **Version 3.2.05 (2026-12-01)**
- Android receive stays blank when the wallet cannot read an address (including when native FFI falls back to the stub) and migrates a saved retired ngrok endpoint to `testnet.lightwalletd.com`.
- iOS stays locked when the PIN Keychain read fails or cannot be decoded, and migrates a saved retired ngrok endpoint to `testnet.lightwalletd.com`.
- Desktop and Moonshine rewrite a saved ngrok Studio URL (including `:443`) to `https://testnet.lightwalletd.com` and the current pin.
- lightwalletd `0.3.17` keeps pre-broadcast payment clues/metadata when confirm fails with a transport or non-connection RPC error instead of proving the transaction is absent.
- Lockstep: Android and iOS `3.2.05` (`30200805`), desktop and Moonshine `3.2.5`, lightwalletd `0.3.17`. Blackhawk stays `0.4.2`.

## **Version 3.2.04 (2026-12-01)**
- Default testnet lightwalletd stays `https://testnet.lightwalletd.com` with the Cloudflare leaf pin on Android, iOS, desktop, and Moonshine.
- Moonshine rewrites a saved ngrok Studio URL to that endpoint.
- Opt-in UnifOMR copy names the `unifomr` lightwalletd build.
- Lockstep: Android and iOS `3.2.04` (`30200804`), desktop and Moonshine `3.2.4`, Blackhawk `0.4.2`, lightwalletd `0.3.16`.

## **Version 3.2.03 (2026-12-01)**
- Android only. Default testnet lightwalletd is `https://testnet.lightwalletd.com` (Cloudflare Tunnel) with the updated TLS pin.
- Retires the legacy ngrok Studio preset. Loopback and custom servers remain in Settings.

## **Version 3.2.02 (2026-11-28)**
- Android upgrades opt-in UnifOMR to v2 (Param2 RLWE and a raw-NTT detection key) with streaming Batch PIR, two RPCs per matched window.
- Default compact-block sync omits unused OMR clues and aligns 1024-block trial windows.
- Streaming Batch PIR is blocked on the BLE mesh allowlist, and Review & Send shows the active sync method.
- Proto 2.2.0 lockstep with lightwalletd 0.3.16, blackhawk 0.4.0, Moonshine 3.2.2, and Desktop 3.2.2.

## **Version 3.2.01 (2026-11-28)**
- Extracts the shared DarkFi UniFFI and UnifOMR core into standalone MIT [`blackhawk`](https://github.com/nighthawk-apps/blackhawk) (`0.3.1`) + crates.io-ready `blackhawk-unifomr`.
- Adds optional wallet-level Double Ratchet forward secrecy (`NHDR1:` / `&dr=1` contact cards) for Nighthawk DarkIRC direct messages while maintaining full backward compatibility with upstream DarkIRC peers.
- Adds a persistent Disable Direct Connections toggle under Settings -> Advanced and a lightweight `flow`-inspired mirrored sync waveform indicator across Android and Desktop (plus iOS Swift updates pending macOS TestFlight archive).
- Eliminates production `.unwrap()` calls and enforces `warnings = "deny"` across `blackhawk`, `darkfi-lightwalletd`, `moonshine`, and `nighthawk-desktop`.
- Lockstep release: Android `3.2.01` (`30200801`), Desktop `3.2.1`, Moonshine `3.2.1`, Blackhawk `0.3.1`, lightwalletd `0.3.15` (iOS pending macOS verification and TestFlight push).

## **Version 3.01.24 (2026-11-26)**
- iOS DarkIRC starts again after a disconnect. The previous session no longer keeps the datastore locked.
- iOS release builds no longer write wallet diagnostics to the unified log.
- Android stays 3.01.23. Desktop and Moonshine stay 3.1.23. lightwalletd stays 0.3.15.

## **Version 3.01.23 (2026-11-26)**
- Sync stays trial decryption unless you turn on experimental UnifOMR.
- Mesh sessions are capped. The handshake is opportunistic encryption, not Noise-XX.
- iOS keeps the existing chat key when the Keychain read fails, and locks the PIN after repeated failures.
- Moonshine pays the fee from the shuffled change output and caps a transfer at 8 inputs.
- Desktop accepts a codesigned xmrig sidecar and migrates old vaults onto the keychain.
- lightwalletd 0.3.15 keeps a payment clue if confirmation drops after a successful broadcast.
- Lockstep with iOS 3.01.23, desktop 3.1.23, Moonshine 3.1.23, and lightwalletd 0.3.15.

## **Version 3.01.22 (2026-11-26)**
- Android store text now says trial decryption is the default sync. Experimental UnifOMR stays off unless you turn it on.
- Same Android wallet as 3.01.21: DarkFi pin `b87318e80`, Nym on by default, Noise-XX mesh.
- iOS stays 3.01.21. Desktop and Moonshine stay 3.1.21. lightwalletd stays 0.3.14.

## **Version 3.01.21 (2026-11-26)**
- Advances DarkFi SDK pin to `b87318e80` with upstream P2P stop/reconnect, TLS dialer timeout, resolved `SocketAddr` iteration, checkpoint header, and RFC 1929 SOCKS5 auth fixes.
- Upgrades Nighthawk BLE Mesh to a forward-secret Noise-XX (`HS_VERSION=2`) handshake with `XChaCha20Poly1305` AEAD associated data and a 64-packet sliding replay window, and brings iOS to 22/22 C ABI parity.
- Refreshes Android CoinGecko certificate pinning with Google Trust Services backup pins and hardens DarkIRC chat reconnect handling.
- Completes iOS App Store Privacy Manifest coverage (`35F9.1` system boot time via `nm` audit), resolves all compiler/SwiftLint warnings and concurrency locks, and extracts 196 new UI strings across 18 maintained locales.
- Completes Android 17-locale translations (921 base strings) and Desktop 8-locale translations (341 UI keys), plus multi-platform release automation.
- Adds multi-input `TransferV1`, `drk`-compatible DAO `propose` / `vote` / `exec`, UnifOMR fee/change clues, and salted Argon2id / `XChaCha20Poly1305` wrapping in Moonshine CLI, plus HTTP/2 `X-Forwarded-For` proxy hardening and metrics logging in `darkfi-lightwalletd`.
- Lockstep with iOS 3.01.21, desktop 3.1.21, Moonshine 3.1.21, and lightwalletd 0.3.14.

## **Version 3.01.20 (2026-11-25)**
- Rotates the Mac Studio testnet lightwalletd TLS leaf certificate pin (valid through Feb 2027).
- Fixes DAO governance Merkle trees, proposal snapshots, and DAO treasury deposit discovery across lightwalletd-only wallets.
- Aligns transfer fee estimates with the DarkFi fee schedule and decodes actual `FeeV1` amounts in transaction history.
- Records received transactions and transitions confirmed broadcasts out of pending state.
- Hardens Android security with `FLAG_SECURE` on Restore and Send PIN screens, non-saved restore seed state, API 27/29+ sensitive clipboard clearing, monotonic PIN lockout, and custom TLS server support.
- Brings iOS feature parity with Android (TLS pinning & presets, Theme & UnifOMR toggles, 3-word seed backup quiz, 6-digit PIN lock, CryptoKit-encrypted chat storage, Token portfolio, honest sync staleness banner, real rescan, DAO tab navigation, and full unit test suite).
- Lockstep with iOS 3.01.20, desktop 3.1.20, Moonshine 3.1.20, and lightwalletd 0.3.13.

## **Version 3.01.19 (2026-11-23)**
- Birthday restore no longer skips the birthday block when a snapshot lands on that height.
- Unused seed-list and nick aliases are removed.
- Experimental UnifOMR stays off unless explicitly enabled.
- Lockstep with iOS 3.01.19, desktop 3.1.19, Moonshine 3.1.19, and lightwalletd 0.3.12.

## **Version 3.01.18 (2026-11-23)**
- Experimental UnifOMR stays off unless you enable it.
- A server without FHE now reports that clearly instead of a generic sync error.
- Detection-key upload no longer keeps a second copy of the key.
- Lockstep with iOS 3.01.18, desktop 3.1.18, and Moonshine 3.1.18.

## **Version 3.01.16 (2026-11-23)**
- DM nicks cannot collide with `#channels`.
- Merkle leaf positions are marked across checkpoint suffixes.
- Nighthawk Mesh advertise is serialized, and the live send test fails closed when it never sees the testnet chain tip.
- Lockstep with iOS 3.01.16, desktop 3.1.14, Moonshine 3.1.13, and lightwalletd 0.3.10.

## **Version 3.01.15 (2026-11-22)**
- DarkIRC DM keys stay in memory and the old plaintext bundle is removed.
- Chat sends wait until the daemon connects, and custom-token sends verify both token balance and DRK fee.
- Sync rewind follows forks cleanly, Nym checks DNS replies, the local proxy uses SOCKS auth, and Mesh can wake DarkIRC.
- Lockstep with iOS 3.01.15, desktop 3.1.13, Moonshine 3.1.12, and lightwalletd 0.3.9.

## **Version 3.01.14 (2026-11-19)**
- Shared `darkfi-mobile-ffi` (`DarkFi 9d7ceaf77`, `Nym 5f0dba82`) with unified `TransportManager`, chat+wallet contacts/outbox, and trial-decrypt default.
- Lockstep with iOS 3.01.14, desktop 3.1.12, Moonshine 3.1.11, and lightwalletd 0.3.8.

## **Version 3.01.13 (2026-11-19)**
- Dependency updates (Gradle 9.9.1, Rust crates).
- Japanese, Chinese, Korean, Indonesian, Spanish, Portuguese, and Arabic UI strings refreshed.
- Chat remains the opening tab.

## **Version 3.01.12 (2026-11-11)**
- F-Droid native library is built without thin LTO so a rebuild matches the published APK.
- Chat remains the opening tab.

## **Version 3.01.11 (2026-11-10)**
- Native build strips machine paths so F-Droid can reproduce the APK.
- Chat remains the opening tab.

## **Version 3.01.10 (2026-11-10)**
- Chat is the tab selected when you open the app.
- Lockstep with iOS 3.01.10 and desktop 3.1.10.

## **Version 3.01.09 (2026-11-10)**
- Default sync trial-decrypts notes in parallel on several cores.
- A synced wallet says when lightwalletd has not reached darkfid recently.
- Experimental UnifOMR stays off unless you turn it on.

## **Version 3.01.08 (2026-11-09)**
- Sync progress no longer races the wallet database.
- Fees prefer change inside the same transaction.
- DarkFi pin 44ec78b6e.

## **Version 3.01.07 (2026-11-07)**
- Bottom nav is Chat, Wallet, Dex, DAO, Settings.
- Wallet actions are Request, Receive, then Send.

## **Version 3.01.06 (2026-11-07)**
- DAO hub is its own tab between Dex and Settings.
- Receive QR sits above Scan at the standard screen margin.

## **Version 3.01.05 (2026-11-07)**
- Production sync reads Money, DAO, and auth-token events from lightwalletd compact blocks.
- The compact-block cache is encrypted and drops heights after they are scanned.

## **Version 3.01.04 (2026-11-05)**
- DAO views work for a lightwalletd-only wallet.

## **Version 3.01.03 (2026-11-05)**
- Request, receive, send, PIN, top-up, and transaction detail drop the extra Nighthawk logo.

## **Version 3.01.02 (2026-11-05)**
- Seed backup blocks screenshots.
- Tor Retry restarts Arti cleanly.
- Nym stays the default network. Continue without Nym is still on the splash.

## **Version 3.01.01 (2026-11-05)**
- #nighthawk is the default public chat channel.
- Folded layouts open Wallet and Settings in a second pane.
- Chat Request and Pay are top-bar icons.

## **Version 3.01.00 (2026-11-05)**
- Default sync is padded trial decryption. Money notes, token mints, and DAO calls are found without a UnifOMR clue.
- Experimental UnifOMR stays under Advanced settings.
- Embedded Tor is Arti 0.48.

## **Version 3.00.027 (2026-11-03)**
- Cyberpunk is the default theme in light and dark mode.
- Body text uses DejaVu Sans Mono.
- Nym keeps the tunnel up when one peer lookup fails.

## **Version 3.00.026 (2026-10-30)**
- Light and Paper use graphite instead of teal.
- A send can pay the fee from change inside the transaction.

## **Version 3.00.025 (2026-10-27)**
- The wallet opens before Nym or Tor finishes connecting.
- The sync light is green only while lightwalletd is connected.
- DarkIRC shows messages already stored on the device before peers connect.

## **Version 3.00.022 (2026-10-22)**
- Trial sync still finds your own change when a payment has no clue.

## **Version 3.00.021 (2026-10-21)**
- Nym is the default network for the wallet, chat, and the embedded node.

## **Version 3.00.020 (2026-10-20)**
- Private block fetch returns the real blocks.
- A partial digest no longer stalls sync, and a reorg rewinds the scan.

## **Version 3.00.019 (2026-10-19)**
- Paper is the theme when the phone is in light mode. Stealth remains the dark-mode theme.
- An explicit theme choice in Advanced still wins.

## **Version 3.0.0 (2026-05-29)**
- Let there be dark.  

## **Version 2.3.2 (2025-09-29)**
- Notify users of the end of support for sending ZEC in Nighthawk.  

## **Version 2.3.2 (2025-08-11)**
- Update support for Android API 35.

## **Version 2.3.2 (2024-04-25)**
- Minor fixes and improvements

## **Version 2.3.1 (2024-12-28)**
- Update to the new & improved Flexa SDK

## **Version 2.3.0 (2024-12-18)**
- Flexa Spend is here!

## **Version 2.2.16 (2024-11-24)**
- NU6 Support

## **Version 2.2.15 (2024-09-17)**
- Update ZcashClientKit and prepare for Flexa integration
- TCA Upgrade: update addresses view to match design using iOS 17 ScrollView API
- Remove SideShift integration as they dropped ZEC support
- Fix Memo logic when sending funds to transparent addresses

## **Version 2.2.14 (2024-05-30)**
- Switch main-net block explorer to 3xpl.com and test-net to blockexplorer.one

## **Version 2.2.13 (2024-05-29)**
- Update Zcash SDK to v2.1.1
- Change server to zec.rocks after lightwalletd.com for Zcash was decommissioned

## **Version 2.2.12 (2023-12-09)**
- Fix translations regression issue

## **Version 2.2.11 (2023-12-02)**
- Fix translations integration

## **Version 2.2.10 (2023-12-01)**
- Adopt SDK v2.0.3
- Improve regional currency handling
- Update crowd sourced translations
- Update app logo
- Fix issues identified in audit, thanks Taylor Hornby!

## **Version 2.2.09 (2023-10-23)**
- Adopt SDK v2.0.2

## **Version 2.2.08 (2023-10-21)**
- Remove Crashlytics Dependencies
- Switch Lightwalletd Server Regions
- Fast Syncing Wallet: Leveraging the 'Spend Before Sync' feature from the recently launched Zcash Mobile SDK 2.0.1 by ECC
- Future-Proofed: Strategic UX design decisions and enhancements ensure our code bases are future-proofed for security and compliance

## **Version 2.2.07 (2023-10-19)**
- Android version is live on Google Play Store!
- F-Droid version is under review.

## **Version 2.0.0 Build 8 (2023-10)**
- iOS Version is live with TestFlight.

---

## **Version 2.0.05 BETA (2022-10-24)**
- Transition Unstoppable Domain Name Service endpoint from Alchemy to a self-hosted.
- Upgrade SDK & dependencies.

## **Version 2.0.04 Beta (2022-08-31)**
- Add translations for Korean, Spanish & Ukrainian!
- Upgrade SDK & dependencies.
- Minor UI fixes.
- Fix bug when changing server.

## **Version 2.0.03 Beta (2022-08-01)**
- Integrate Unstoppable Domain Service.
- Add language translations for Arabic, Spanish, Russian & Ukrainian!
- Switch to using AboutLibraries for OSS License list.
- Adopt type-safe models Zatoshi & WalletBalance.
- Upgrade SDK & dependencies.

## **Version 2.0.02 Beta (2022-06-29)**
- Bugfixes.
- Upgrade SDK & dependencies.

## **Version 2.0.01 Beta (2022-06-17)**
- Bugfixes.
- Help us test and provide feedback via email or Twitter DM.

## **Version 2.0.0 Beta (2022-06-12)**
- We've updated the Nighthawk Wallet Design!

---

## **Version 1.0.38 (2022-06-08)**
- Fix checkpoint format and resolve new wallet syncing issues.

## **Version 1.0.37 (2022-05-27)**
- NU5 support!
- Update checkpoints & dependencies.
- Reduce Auto-shielding trigger to 0.01 ZEC

## **Version 1.0.36 (2022-04-24)**
- Update checkpoints & dependencies.
- Perform rescan on retry when block processor fails.

## **Version 1.0.35 (2022-04-02)**
- Update checkpoints & dependencies.
- Migrate to PdfBox lib.

## **Version 1.0.34 (2022-02-22)**
- Update checkpoint, dependencies & Zcash SDK.

## **Version 1.0.33 (2022-02-02)**
- Remove affiliate links.
- Update checkpoints & dependencies.

## **Version 1.0.32 (2021-12-04)**
- Fix tx confirmation count.
- Update checkpoints, Zcash SDK & dependencies.

## **Version 1.0.31 (2021-11-21)**
- Add support to swap coins via StealthEx.io
- Upgrade dependencies and PDF export support library.

## **Version 1.0.30 (2021-11-08)**
- Long tap on transaction under Wallet History now copies tx. id to clipboard.
- Fix char count when typing memo.
- Upgrade dependencies.

## **Version 1.0.29 (2021-10-27)**
- Add support to Buy ZEC via MoonPay.
- Auto Shielding fixes.
- Upgrade dependencies.

## **Version 1.0.28 (2021-09-19)**
- Improve Auto-Shielding.
- Decode memo field when scanning URIs.
- Upgrade dependencies.

## **Version 1.0.27 (2021-09-05)**
- Improve Auto-Shielding.
- Fix test-net build variants.
- Upgrade dependencies to target Android 12.

## **Version 1.0.26 (2021-08-21)**
- NEW: Scan QR codes support on ZecPages.com
- NEW: Deep Link integration with Zcash URI for Payments & Memos.
- Add support for ZIP-321 with single output Zcash URI.
- Minor UI fixes & cleanup.
- Upgrade Gradle and Android dependencies.

## **Version 1.0.25 (2021-08-10)**
- Fix error messaging when sending funds.
- Upgrade Zcash SDK & dependencies.

## **Version 1.0.24 (2021-08-08)**
- NEW: Set up Pin code and Face/Touch ID to access the wallet.

## **Version 1.0.23 (2021-08-07)**
- Fix scan error.
- Fix fastlane setup.

## **Version 1.0.22 (2021-08-06)**
- Upgrade SDK & dependencies.
- Auto-Shielding improvements & UI fixes.
- Add fastlane setup.

## **Version 1.0.21 (2021-07-25)**
- New: Export Wallet Seed Words to a Password Protected PDF.
- New: Default to ZcashBlockExplorer.com for tx details.
- Upgrade dependencies.

## **Version 1.0.20 (2021-07-12)**
- New: Added workflow for automatically shielding funds.
- New: Automatically recover from more network failure states.
- New: Link to play store from the build number.
- New: Hide available/total toggle when there are no pending funds.
- New: Updated checkpoints for mainnet and testnet.
- New: Address tabs with t-address support [Credit @herou].
- New: Balance details screen [Credit @herou].
- New: Better balance information around unmined transactions.
- New: Add toggle to show available vs. total funds.
- New: Auto-shielding via balance details screen.
- Fix: Expand tappable area for showing the balance details.
- Fix: Off by one error when calculating confirmations.
- Fix: Do not show time in transaction details for pending transactions.
- Fix: Repaired QR scanning on older devices (below API 24).
- Fix: Several of the most frequent crashes reported in bugsnag.
- Fix: Corrected over-sized icon in history.
- Fix: History no longer displays negative balance during initial sync.
- Fix: Errors that prevented sync from working in some situations.
- Fix: Improved support for smaller screens and older devices. 
- Update ECC & Android dependencies.

## **Version 1.0.19 (2021-05-13)**
- Hotfix: Remove un-used flags during wallet creation. 

## **Version 1.0.18 (2021-05-08)**
- Add the ability to rescan or wipe the wallet for troubleshooting.
- Fix issue when syncing transactions after sending MAX balance out of wallet.
- Update ECC dependencies.

## **Version 1.0.17 (2021-03-31)**
- Switch price endpoint to api.lightwalletd.com

## **Version 1.0.16 (2021-03-24)**
- Better handling around unsatisfied link errors.

## **Version 1.0.15 (2021-03-21)**
- Fix block rescan error.

## **Version 1.0.14 (2021-03-17)**
- Connect to lightwalletd.com service funded by ZOMG.
- Remove Google Services dependency.
- Support QR code scan on ZecPages.

## **Version 1.0.13 (2021-01-24)**
- Fix crash in magicsnakeloader.
- Handle NumberFormatException.
- Add donation address under Settings.

## **Version 1.0.12 (2021-01-20)**
- Fix crash when restoring wallet.

## **Version 1.0.11 (2021-01-18)**
- Add price query via Nighthawk Server Cached Proxy.
- Update dependencies & Zcash-SDK.

## **Version 1.0.10 (2021-01-01)**
- Fix: Use LockBox Server Settings.
- Update dependencies for material and lottie libs.

## **Version 1.0.9 (2020-12-20)**
- New: Upgrade to the latest Zcash SDK.
- New: Implement ZIP-313, reducing the default fee from 10,000 to 1,000 zats.
- New: Adds authentication prior to viewing backup seed words.
- Fix: Repaired the upgrade flow, which could not reorg because of missing birthday height
- Fix: Repaired create wallet flow which was being covered by the loading screen
- Fix: Authentication bugs on older devices that were preventing sends and mishandling cancels.
- Fix: Users can now upgrade from seed-only prior versions without crashing or needing to restore.
- Fix: Improved internal metrics for troubleshooting issues.
- Fix: Correct race condition when launching the app
- Fix: Display loading screen while waiting for app to initialize
- Add translations for Spanish, Italian, Korea, Russian and Chinese

## **Version 1.0.8 (2020-11-15)**
- Enable deshielding ZEC transaction z -> t
- Update dependencies and gradle build setup
- Simplify Send transaction flow
- Fix importing of wallets with birthday heights after 1,000,000 blocks
- Minor UI Niceties

## **Version 1.0.7 (2020-08-29)**
- Switch default lightwalletd server to Nighthawk's own no-Logs, non-US based server
- Theming & copy updates
- Update dependencies
- Fix MaterialButton styling

## **Version 1.0.6 (2020-08-24)**
- Update to latest librustzcash SDK lib & android dependencies
- Fix New Wallet creation
- Fix SideShift affiliate url
- Fix Donate to Nighthawk copy address
- Add Biometric support
- Add shortcut for auto-fill amount for memo
- Improve compatibility with memo reply-to formats
- Support precise birthday heights for faster restore
- Switch to Reply-To standard for memos

## **Version 1.0.5 (2020-08-01)**
- Revamp Wallet UI, add Zash info link
- Update donation address, add SideShift.ai integration
- Default to ZecWallet server, Thanks @adityapk!
- Upgrade NDK version, Strigify resources and optimize layouts.

## **Version 1.0.4 (2020-07-22)**
- Fix a bug in resolving transaction history

## **Version 1.0.3 (2020-07-20)**
- New Settings screen with the ability to point to a lighthttpd server of user's choice.
- Switch to "Reply-To" from "sent-from" because the former underscores the idea that the given address is not necessarily the address that originated the transaction.
- Update dependencies and secure the lighthttpd setting via EncryptedSharedPreferences
- Add Donation address

## **Version 1.0.2 (2020-07-09)**
- Remove Feedback Module, Crashlytics & Mixpanel libs
- Fix SSL handshake failure
- Fix for bad QR scan & Navigation after sending ZEC.

## **Version 1.0.1 (2020-07-01)**
- Resolved a critical bug where an EU locale or alternative keyboards defaults to , for decimal on the Send screen and the mobile SDK ignores the denominator on the input screen
- Added further instances of Nighthawk branding (h/t @imichaelmiers)
- Fixes the cursor position resetting to 0 when there's a space on either side of the address field (h/t @CrystalPony)
- Updates dependencies

## **Version 1.0.0 (2020-06-16)**
- Repackage to Nighthawk Wallet
- Removed Analytics Reporting
- Changed package naming & logo
- Removed Send Feedback
- Block sending tx to t addr
