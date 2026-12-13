## What changes for apps

<!--
Written for the developers of apps that use the package: what they get, what they need to do.
The changesets of this pull request repeat it in one or two sentences; that text goes into CHANGELOG.md and the
GitHub release, with a link back to this pull request.
-->

## Packages

<!-- `@wawjs/ngx-prime`, `@wawjs/ngx-prime-mcp`, or "None" (docs site, CI). -->

## Migration

<!-- Steps apps must take, or "None". A breaking change waits for the next Angular major. -->

None.

## How it was tested

<!-- Builds, the docs site page, the pkg.pr.new preview build installed in an app, browser and SSR checks. -->

## Checklist

- [ ] A changeset describes the change for apps (`.changeset/<topic>.md`), or this pull request releases
      nothing (`npx changeset --empty`, or no package files changed).
- [ ] `npm run build:packages` passes, and `npm run build:docs` when the docs site changed.
- [ ] The package `README.md` and the docs site are updated where the API or the setup changed.
