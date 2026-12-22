---
layout: page
title: Disclosure Policy
include_in_header: false
---

## Disclosure Policy
Do not disclose any bug or vulnerability on public forums, message boards, mailing lists, etc. prior to responsibly disclosing to Nighthawk Apps and giving sufficient time for the issue to be fixed and deployed. Do not execute on or exploit any vulnerability.

### Reporting a Bug or Vulnerability
When reporting a bug or vulnerability, please provide the following to nighthawkwallet@protonmail.com

A short summary of the potential impact of the issue (if known).
Details explaining how to reproduce the issue or how an exploit may be formed.
Your name (optional). If provided, we will provide credit for disclosure. Otherwise, you will be treated anonymously and your privacy will be respected.
Your email or other means of contacting you.
A PGP key/fingerprint for us to provide encrypted responses to your disclosure. If this is not provided, we cannot guarantee that you will receive a response prior to a fix being made and deployed.

## Encrypting the Disclosure
We highly encourage all disclosures to be encrypted to prevent interception and exploitation by third-parties prior to a fix being developed and deployed.  Please encrypt using the PGP public key with fingerprint: `8c07e1261c5d9330287f4ec35aff0fd018b01972`

## Disclaimers
There are some known areas for improvement:

- The apps depend on other libraries. There may be bugs.
- Traffic analysis can still weaken your privacy. Nym and Tor make it harder, and a direct connection offers no protection against it.
- The wallet checks the chain of blocks it receives, but relies on its lightwalletd server to show it the newest blocks.
- The apps run on the DarkFi testnet and are a work in progress. Testnet coins have no value.
- The full security models are in the repositories: [Android](https://github.com/nighthawk-apps/nighthawk-android-wallet/blob/nighthawk-dark/docs/security-threat-model.md), [iOS](https://github.com/nighthawk-apps/nighthawk-ios-wallet/blob/nighthawk-dark/docs/security-threat-model.md), [desktop](https://github.com/nighthawk-apps/nighthawk-desktop/blob/main/docs/security-threat-model.md).
