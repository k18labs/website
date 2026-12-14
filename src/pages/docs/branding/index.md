---
layout: ../../../layouts/DocsLayout.astro
title: K18Labs branding
project: branding
description: Consume, validate, and contribute K18Labs product and organization visual assets.
repository: https://github.com/k18labs/branding
---

## Choose the correct asset

Product files are grouped under `products/<slug>/`; organization marks are in `organization/`. The branding repository currently provides icon, banner, wordmark, and asset notes for atomik, k18, k18-arm, memguard, relay, seal, and vNET. nucleus is listed on the website but does not yet have a product asset directory in the branding repository. The token directory contains color and typography data for design and web integration.

Use product marks only when referring to the corresponding K18Labs project. Preserve the icon's proportions, `viewBox`, geometry, and intended colors. SVG assets are resolution independent; use `object-fit: contain` or intrinsic sizing. Master symbols are designed for dark neutral backgrounds, so preview any derived usage on both light and dark surfaces.

## Vendor assets in a site or app

For production, vendor the chosen file or pin a release tag/commit SHA. Do not hotlink to the moving `main` branch at runtime. Copy only the assets you need, keep the canonical filename and attribution/terms alongside them, and record the pinned revision in the consuming project. Follow [web integration](https://github.com/k18labs/branding/blob/main/guidelines/WEB.md) for accessibility, dimensions, and web-specific guidance.

## Rights and naming

The repository's Apache-2.0 license covers copyright in files under its terms; it does not grant unrestricted rights to K18Labs names, logos, or product marks. Read [TRADEMARKS.md](https://github.com/k18labs/branding/blob/main/TRADEMARKS.md) and [asset usage](https://github.com/k18labs/branding/blob/main/guidelines/USAGE.md). Do not imply endorsement, certification, customer relationships, or support commitments that have not been established.

## Validate and contribute

The validator uses the Python standard library:

```sh
python3 scripts/validate_assets.py
```

It checks SVG XML and viewBoxes, disallows embedded raster images and executable SVG content, checks required product assets, and verifies brand tokens and atomik geometry. A contribution should include editable SVG source, rendered previews on light/dark backgrounds, rationale, and related token or documentation changes. Keep master artwork unchanged unless the revision has been explicitly approved.

Read [brand foundations](https://github.com/k18labs/branding/blob/main/BRAND.md), [colors](https://github.com/k18labs/branding/blob/main/guidelines/COLORS.md), [typography](https://github.com/k18labs/branding/blob/main/guidelines/TYPOGRAPHY.md), [logo guidance](https://github.com/k18labs/branding/blob/main/guidelines/LOGOS.md), and [naming](https://github.com/k18labs/branding/blob/main/guidelines/NAMING.md) for the complete identity system.
