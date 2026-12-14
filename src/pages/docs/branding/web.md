---
layout: ../../../layouts/DocsLayout.astro
title: Branding for Web Integration
project: branding
description: Vendor K18Labs visual assets safely and implement accessible, proportionate marks on websites and apps.
repository: https://github.com/k18labs/branding
---

## Pin assets

For a production site, vendor assets into the site repository or pin an immutable tag/commit. Do not request SVG files from a floating `main` URL at runtime. Record the source revision so updates are deliberate and reviewable.

## Preserve appearance

Use the SVG's intrinsic `viewBox` and aspect ratio. Set width and height together only when they preserve that ratio; `object-fit: contain` is appropriate when dimensions are constrained. Avoid cropping, skewing, mirroring, gradients, or custom recoloring of the master symbol. Select the supplied light/dark organization variant when available.

## Accessibility

If the mark is the only content of a link, provide accessible text naming the destination/organization. If nearby text already gives the same name and the image is decorative, use empty alt text. Don't rely on the icon alone to communicate product status or navigation meaning. Provide visible focus styles on links containing marks.

## Responsive and asset checks

Check the favicon, social preview, nav mark, and larger hero assets at actual display sizes. Ensure the vector remains crisp without forcing a huge intrinsic layout. Check contrast on every background and test at narrow viewport sizes. Don't use a tiny icon as a full-size banner or stretch a banner into a square.

See [web implementation guidance](https://github.com/k18labs/branding/blob/main/guidelines/WEB.md), [logo usage](https://github.com/k18labs/branding/blob/main/guidelines/LOGOS.md), and [typography](https://github.com/k18labs/branding/blob/main/guidelines/TYPOGRAPHY.md).
