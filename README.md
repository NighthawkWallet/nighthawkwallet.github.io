# nighthawkwallet.com

The website of Nighthawk Wallet. GitHub Pages builds it with [Jekyll](https://jekyllrb.com) from the `master` branch and serves it at the domain in `CNAME`. A push to `master` is live a minute later.

**Current status (2026-12-29):** changelog lists Android/iOS `3.4.01`, desktop `3.4.1`, Moonshine `3.4.1`, and lightwalletd `0.3.27`. `_data/downloads.yml` lists Android `3.4.01`, desktop `3.4.1`, Moonshine `3.4.1`, and lightwalletd `0.3.27`. The public TestFlight join link is `testflight_link` in `_config.yml`.

## What to edit

| Change | File |
|---|---|
| Versions, download files and their sizes | `_data/downloads.yml` |
| The TestFlight link, social links, email | `_config.yml` |
| Menu | `_data/nav.yml` |
| Start page | `index.html` |
| Phone, desktop, Moonshine, lightwalletd, how it works, downloads | `_pages/` |
| The note about the older Zcash wallet | `_includes/zcash.html` |
| Release notes | `_pages/changelog.md`, newest first |
| Privacy policy, terms, disclosure | `_pages/` |
| Where to report security problems | `.well-known/security.txt` and `_pages/disclosure.md` |
| Colors, type and layout | `main.css` |
| Drawings and textures | `assets/art/` |
| App screens on the start page | `assets/screens/`, each as `-chalk` (Cyberpunk theme) and `-pencil` (Paper theme) |
| Icons, press kit | `assets/`. The versions in the press kit are in its `About Nighthawk.txt` |

### After a release

1. Add one block at the top of the changelog, under `# Changelog`:

   ```markdown
   ## **Version 3.3.04 (2026-12-22)**
   - The same facts as the release notes on GitHub, as short bullets.
   ```

   Older entries stay as they were.

2. Change the version, sizes and date in `_data/downloads.yml`, and open every link once. When Moonshine or darkfi-lightwalletd has a newer version without a binary, put it in `source_version`. Otherwise take that line out.
3. When a feature appears or goes, compare the pages with the apps: [Android](https://github.com/nighthawk-apps/nighthawk-android-wallet/blob/nighthawk-dark/docs/app-features.md), [iOS](https://github.com/nighthawk-apps/nighthawk-ios-wallet/blob/nighthawk-dark/docs/app-features.md), [desktop](https://github.com/nighthawk-apps/nighthawk-desktop/blob/main/docs/app-features.md).

The public TestFlight link is `testflight_link:` in `_config.yml`. The start page and the download page use it.

## How the look works

- **Two themes.** Dark is chalk on a blackboard, light is pencil on paper. The page follows the system, and the switch in the header overrides it. All colors and drawings are variables at the top of `main.css`. The light list stands there twice, once for the system setting and once for the switch, so change both.
- **Drawings.** Every drawing has a `-chalk` and a `-pencil` file. The ones that end in `-s` are smaller, for phones.
- **Both sets at hand.** `assets/theme.js` loads the other theme's drawings once a page has been open for 15 seconds, or when someone reaches for the switch. So none is missing when the theme changes later without a connection. A new element with a drawing goes in the list of selectors there. Paths to drawings in `main.css` start with `/`, because older Safari versions look for relative ones in the wrong folder.
- **The flight.** `assets/flight.js` only measures how far the page has scrolled and sets `--p` and `--y`. `main.css` turns those into movement. With reduced motion or without JavaScript, the scene stands still and every step shows its own picture.
- **Nothing from other sites.** No trackers, no outside fonts or scripts. The Content-Security-Policy line in `_includes/head.html` enforces that, so a new outside file won't load until it's allowed there.

## Preview

```bash
bundle install
bundle exec jekyll serve
```

## Credits

The first version was based on [Automatic App Landing Page](https://github.com/emilbaehr/automatic-app-landing-page) by Emil Baehr, under the [MIT License](LICENSE). The headings are set in [Outfit](https://github.com/Outfitio/Outfit-Fonts), under the [SIL Open Font License](assets/fonts/OFL.txt).
