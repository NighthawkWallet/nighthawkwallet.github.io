# nighthawkwallet.com

The website of Nighthawk Wallet. GitHub Pages builds it with [Jekyll](https://jekyllrb.com) from the `master` branch and serves it at the domain in `CNAME`. A push to `master` is live a minute later.

## What to edit

| Change | File |
|---|---|
| App description, features, links, colours | `_config.yml` |
| Release notes | `_pages/changelog.md`, newest first |
| Privacy policy, terms, disclosure, credits | `_pages/` |
| Where to report security problems | `.well-known/security.txt` and `_pages/disclosure.md` |
| Images, icons, press kit | `assets/` |
| Page structure | `index.html`, `_layouts/`, `_includes/`, `_sass/` |

When a feature appears or goes, compare the feature list in `_config.yml` with the apps: [Android](https://github.com/nighthawk-apps/nighthawk-android-wallet/blob/nighthawk-dark/docs/app-features.md), [iOS](https://github.com/nighthawk-apps/nighthawk-ios-wallet/blob/nighthawk-dark/docs/app-features.md), [desktop](https://github.com/nighthawk-apps/nighthawk-desktop/blob/main/docs/app-features.md).

A release adds one block at the top of the changelog, under `# Changelog`:

```markdown
## **Version 3.3.04 (2026-12-22)**
- The same facts as the release notes on GitHub, as short bullets.
```

Older entries stay as they were.

## Preview

```bash
bundle install
bundle exec jekyll serve
```

## Credits

Based on [Automatic App Landing Page](https://github.com/emilbaehr/automatic-app-landing-page) by Emil Baehr, under the [MIT License](LICENSE).
