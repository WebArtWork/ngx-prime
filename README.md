# ngx-prime

**An MIT-licensed Angular UI component library continuing from the ngx-prime v21 codebase.**

### About ngx-prime

ngx-prime is an independent, free and open-source Angular UI library maintained by Web Art Work and contributors.

The project continues development from the MIT-licensed ngx-prime v21.1.9 codebase and will remain MIT licensed.

### Why this project exists

We love and greatly appreciate the work created by the ngx-prime team and community over the years.

**We hoped to see ngx-prime v22+ continue as an open-source MIT-licensed project. When that direction changed, we decided to continue the final MIT-licensed v21 codebase independently through ngx-prime on Angular v22+.**

Our goal is to preserve and build upon the substantial work already contributed by the ngx-prime team and community instead of starting another Angular UI library from zero.

ngx-prime continues exclusively from the MIT-licensed ngx-prime v21 codebase and does not use ngx-prime v22 or later source code.

### Project direction

Our initial goals are to:

* Bring the ngx-prime v21.1.9 codebase forward to Angular 22 through ngx-prime v22.
* Maintain compatibility with future Angular releases.
* Fix bugs and improve existing components.
* Continue developing the component library and its documentation.
* Keep the project free and open source under the MIT license.
* Welcome community contributions.

Our intended versioning follows Angular releases:

* ngx-prime v22 â†’ Angular 22
* ngx-prime v23 â†’ Angular 23
* and so on.

### Current status

ngx-prime v22 supports Angular 22 as a continuation of the final
MIT-licensed ngx-prime v21 codebase.

### Installation

```bash
npm install @wawjs/ngx-prime @wawjs/css-prime-themes
```

```ts
import { Button } from '@wawjs/ngx-prime/button';
```

Documentation: https://ngx-prime.webart.work

### Development

This repository uses npm workspaces and Node.js 24:

```bash
npm install
npm run dev            # documentation site (apps/docs) on http://localhost:4210
```

Useful commands:

* `npm run build:lib`: build the library
* `npm run build:docs`: build and prerender the documentation site
* `npm run build:docs:data`: regenerate the API docs, demo code and LLM docs the site loads
* `npm run format:check`

The documentation site deploys to GitHub Pages from `master`.

### Releases

Every change ships through a pull request with a changeset. Merging the "chore(release): publish" pull
request that Changesets opens publishes the packages to npm with provenance, tags them and creates a GitHub
release per package. See [CONTRIBUTING.md](CONTRIBUTING.md).

### Origin & attribution

* Based on [ngx-prime v21.1.9](https://github.com/primefaces/ngx-prime).
* Original ngx-prime work remains attributed to its original authors and contributors.
* ngx-prime modifications and ongoing development are maintained by Web Art Work and contributors.
* All legally required original copyright and license notices are retained.

We are grateful to everyone who contributed to ngx-prime over the years. ngx-prime would not exist without that work.

### License

**MIT License**

ngx-prime continues from the MIT-licensed ngx-prime v21 codebase and retains all required original copyright and license notices.

See [LICENSE.md](LICENSE.md).

### Trademark notice

ngx-prime, PrimeTek, and related names and trademarks belong to their respective owners.

ngx-prime is an independent project and is not affiliated with, sponsored by, or endorsed by PrimeTek.
