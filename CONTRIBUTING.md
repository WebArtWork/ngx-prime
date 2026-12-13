# Contributing

## Local setup

1. Fork and clone the repository.
2. Install the dependencies (Node.js 24):

   ```shell
   npm install
   ```

## Scripts

Run them from the repository root.

- `npm run dev`: the documentation site (`apps/docs`) on http://localhost:4210.
- `npm run build:packages`: build `@wawjs/ngx-prime` (into `packages/ngx-prime/dist`), the themes and
  `@wawjs/ngx-prime-mcp` (into `packages/mcp/dist`).
- `npm run build:docs`: build and prerender the documentation site.
- `npm run format:check` and `npm run security:check`: the checks CI runs.
- `npm run changeset`: add a changeset interactively.
- `npm run release:dry-run`: show what a release would publish (builds first; add `-- --skip-build` to
  use the last build).

## From pull request to release

Every change reaches npm the same way. Apps that use a package then find each change in the package's
`CHANGELOG.md` and in its GitHub release, with a link to the pull request that made it.

1. **Branch** from `master` (`fix/<topic>`, `feat/<topic>`, `docs/<topic>`, `chore/<topic>`).
2. **Change and test.** `npm run build:packages`, and `npm run build:docs` when the docs site changes.
   Check the change on the docs site (`npm run dev`), or in an app with the preview build (step 5).
3. **Add a changeset:** `npm run changeset`, pick the packages and the bump, write the summary (see below),
   and commit the file in `.changeset/` with the change. A pull request that touches package files but
   releases nothing gets `npx changeset --empty`. `README.md` ships inside each package, so a change to it
   releases a patch.
4. **Open the pull request** against `master` and fill in the template: what changes for apps, packages,
   migration, testing. The title is a conventional commit (`fix(select): ...`).
5. **CI** checks the format and the production dependencies, builds the packages and the docs site, checks
   that a changeset is there and shows it in the run summary. pkg.pr.new publishes preview packages an app
   can install before the release.
6. **Review and merge** (squash). The changesets wait on `master`.
7. **Release pull request.** The Release workflow opens or updates "chore(release): publish". It bumps the
   versions and writes each package's `CHANGELOG.md`, every entry with its pull request link and author.
8. **Release.** Merging the release pull request publishes the packages to npm (trusted publishing, with
   provenance), tags them (`@wawjs/ngx-prime@22.1.0`) and creates a GitHub release per package.

### Writing the summary

The summary is the changelog entry app developers read:

- Say what changes for the app in one or two sentences: `` `p-select` now closes on Escape when it is
  filtered. ``
- Name components, inputs, outputs and services in backticks, and say what apps must do, if anything.
- Leave out internal details (private members, refactors) unless they matter to apps.

The changelog adds the pull request link and the author by itself.

## Versions

The major version of each package is the Angular major it supports: `22.x.y` for Angular 22. When Angular
releases a new major, the packages are updated and released together as that major (`23.0.0` for Angular
23). Between Angular majors there are no breaking releases: changesets use `minor` (features) and `patch`
(fixes), and `major` only for the Angular upgrade. `minor` and `patch` numbers are per package.

The published packages are `@wawjs/ngx-prime` and `@wawjs/ngx-prime-mcp`. `@wawjs/ngx-prime-themes` and the
docs site are private workspaces and are not versioned. The version in the root `package.json` is not a
package version.

## Publishing

Only the release pull request publishes (`scripts/release.mjs`, run by `.github/workflows/release.yml`).
It publishes `./packages/ngx-prime/dist` (ng-packagr writes the publishable `package.json` there) and
`./packages/mcp` (its `files` list decides what ships). The `./` prefix matters: without it npm reads the
path as a GitHub shorthand.

If a release fails after the merge (for example npm was down), run the Release workflow again with
"Run workflow" on `master`: it only runs by itself when `.changeset/` changes.

A new package's first version is published by hand by the owner (npm only allows trusted publishing on a
package that exists). Its trusted publisher is then set to this repository and `release.yml`.
