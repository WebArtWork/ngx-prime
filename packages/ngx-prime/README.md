# ngx-prime

`@wawjs/ngx-prime` is an Angular 22 UI component library: an independent, MIT-licensed continuation of
the [PrimeNG](https://github.com/primefaces/primeng) 21.1.9 codebase, maintained by
[Web Art Work](https://webart.work) and contributors. Styles and themes come from the `@wawjs/css-prime-*`
packages.

Documentation and live demos: https://ngx-prime.webart.work

## Install

```bash
npm install @wawjs/ngx-prime @wawjs/css-prime-themes
```

```ts
// app.config.ts
import { provideNgxPrime } from '@wawjs/ngx-prime/config';
import Aura from '@wawjs/css-prime-themes/aura';

export const appConfig = {
	providers: [provideNgxPrime({ theme: { preset: Aura } })]
};
```

Every component is a secondary entry point: `import { ButtonModule } from '@wawjs/ngx-prime/button'`.

## Moving from PrimeNG

ngx-prime keeps the PrimeNG component API, markup and design, so templates written for PrimeNG 21 work
as they are. Change the imports:

| PrimeNG | ngx-prime |
| --- | --- |
| `primeng/<component>` | `@wawjs/ngx-prime/<component>` |
| `primeng/config`: `providePrimeNG(...)` | `@wawjs/ngx-prime/config`: `provideNgxPrime(...)` |
| `@primeuix/themes/<preset>` | `@wawjs/css-prime-themes/<preset>` |

`@angular/aria` is an optional peer: install it only when you use the native `pSelectButton` directive.
Where ngx-prime adds something (Signal Forms support, directives on native elements), the PrimeNG way keeps
working next to it. See `BREAKING.md` for the few differences between majors.

## License

MIT. For the upstream history and attribution, see the
[PrimeNG repository](https://github.com/primefaces/primeng).
