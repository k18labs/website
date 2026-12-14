---
layout: ../../../layouts/DocsLayout.astro
title: Branding Asset Catalog
project: branding
description: Locate organization and product icons, wordmarks, banners, and design tokens in the K18Labs brand repository.
repository: https://github.com/k18labs/branding
---

## Repository map

- `organization/` contains the organization symbol, light/dark logo variants, wordmarks, banner, and favicon.
- `products/<slug>/` contains icon, wordmark, banner, and an asset note for atomik, k18, k18-arm, memguard, nucleus, relay, seal, and vNET.
- `tokens/` contains machine-readable color and typography tokens plus CSS variables.
- `guidelines/` contains color, typography, logo, web, naming, and general usage rules.
- `templates/` contains GitHub, social, and presentation starter material.

The website vendors these assets from a pinned repository revision recorded in [`/branding/ASSET-SOURCE.txt`](/branding/ASSET-SOURCE.txt). Update the record when refreshing the files. For each project, the site also provides `icon-light.svg` and `icon-dark.svg` derivatives so the official geometry remains legible on both light and dark sections. The original `icon.svg` remains the source mark.

## Select a mark

Use a product mark only when naming that product; use the organization wordmark when representing K18Labs as a whole. Choose the wordmark when the canonical product name needs to be visible. The icon is a symbol, not a typographic substitute. Product icons are designed with a particular geometry and background context; don't apply a forced width/height ratio or filters that distort them.

## Product inheritance

k18-arm shares the k18 visual identity. Keep that relationship explicit in presentation; don't imply that the two repositories have the same implementation or support status. Project logos are not evidence that a project is released, supported, or certified.

## Tokens and rendering

Consume `tokens/colors.json` or the CSS token file rather than copying guessed hex values. Preserve SVG `viewBox`, use intrinsic sizing or `object-fit: contain`, and render at the intended size. Verify exports for font fallback behavior where SVG wordmarks include text. Use the light icon derivative on light surfaces and the dark icon derivative on dark surfaces; both preserve each official mark's geometry and project accent color.

See the repository [asset notes](https://github.com/k18labs/branding/tree/main/products) and [token directory](https://github.com/k18labs/branding/tree/main/tokens) for exact files.
