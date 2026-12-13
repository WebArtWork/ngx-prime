# Changesets

Every pull request that changes a published package adds one file here (see `CONTRIBUTING.md`): the
packages it changes, the bump (`minor` or `patch`; `major` only for a new Angular major) and one or two
sentences for the changelog. On `master`, the release workflow collects them into the
"chore(release): publish" pull request. See [changesets](https://github.com/changesets/changesets).

The private workspaces (`@wawjs/ngx-prime-themes` and the docs site) are not versioned.
