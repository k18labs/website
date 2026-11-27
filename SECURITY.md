# Website security

## Reporting

Please do not include exploit details in a public issue. Review the [security center](/security/) and follow its current private reporting guidance. The k18 repository's current policy points to public issues, and private vulnerability reporting has not been verified as enabled; this website cannot provide a private report channel on its own.

## Hosting headers

`public/_headers` contains a Cloudflare Pages-style example. A file in this repository does not prove that any deployed host serves these headers. Verify the live response after configuring a provider. The policy allows inline style attributes for build-time Shiki code markup; scripts remain restricted to same-origin files. No HSTS directive is included because HTTPS and domain coverage have not been verified.

## Dependencies

Use `pnpm audit` to review package advisories. CI runs the full dependency audit and pins each GitHub Action to a commit SHA.
