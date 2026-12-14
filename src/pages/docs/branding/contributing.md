---
layout: ../../../layouts/DocsLayout.astro
title: Branding Validation and Contribution
project: branding
description: Validate SVGs and tokens, prepare previews, and submit maintainable K18Labs brand asset changes.
repository: https://github.com/k18labs/branding
---

## Validate before review

The asset validator uses the Python standard library:

```sh
python3 scripts/validate_assets.py
```

It checks SVG parsing, viewBox shape, embedded raster images, executable content, required product files, token completeness, and the canonical atomik icon geometry. Fix the source asset and rerun validation; don't bypass checks by weakening the validator for a one-off asset.

## Contribution package

Submit editable SVG source, rendered previews on light and dark backgrounds, the intended size/context, a short rationale, and related token or documentation updates. Preserve aspect ratio and existing master artwork. For a changed product color, update both token source and derived references together.

## Review before release

Check that asset names and folders match canonical product slugs; rendered exports do not distort SVG text; organization and product marks are used in their intended contexts; and accompanying copy does not imply a capability or endorsement. Pin any consuming site to a commit/release rather than relying on `main`.

See [contributing notes](https://github.com/k18labs/branding/blob/main/README.md#contribution-workflow), the [validator](https://github.com/k18labs/branding/blob/main/scripts/validate_assets.py), and [brand foundations](https://github.com/k18labs/branding/blob/main/BRAND.md).
