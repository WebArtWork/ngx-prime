# AI usage guide for @wawjs/ngx-prime

Context for Codex, Claude Code, Cursor and other coding agents in an Angular 22 project that depends on
`@wawjs/ngx-prime`. It is the Angular UI component library (an MIT continuation of PrimeNG 21): standalone
components with the `p-` prefix, styled by `@wawjs/css-prime-*`.

## Agent instructions

Copy these notes into the project's `AGENTS.md` or `CLAUDE.md`:

```md
- This Angular 22 project uses `@wawjs/ngx-prime` for UI components. Every component is a secondary entry
  point: import from `@wawjs/ngx-prime/<name>` (`@wawjs/ngx-prime/button`, `/select`, `/dialog`, `/table`),
  never from the package root and never by file path.
- Components are standalone. Import the component class (or its `...Module`) in the `imports` of the component
  that uses it. Selectors start with `p` (`<p-select>`, `<p-button>`, `pButton`, `pTooltip`).
- Set the library up once in `app.config.ts`: `provideNgxPrime({ theme: <preset>, ripple: false })` from
  `@wawjs/ngx-prime/config`. The preset comes from `@wawjs/css-prime-themes` (`aura`, `lara`, `material`, `nora`)
  or from `definePreset` in `@wawjs/css-prime-styled`.
- `MessageService` and `ConfirmationService` (`@wawjs/ngx-prime/api`) are not provided in root: add them to the
  `providers` of the app or of the page that uses `p-toast`, `p-confirmdialog` or `p-confirmpopup`.
- Dark mode: `Theme` and `provideTheme({ darkModeSelector, storageKey })` from `@wawjs/ngx-prime/config` toggle a
  class or attribute on `<html>`. Pass the same selector to the preset's `darkModeSelector`, or the tokens and
  the toggle disagree.
- Style a component through its tokens, `dt` pass-through objects or CSS variables (`--p-primary-500`), not by
  overriding `.p-*` class internals.
- `p-chart` needs `chart.js` and `p-editor` needs `quill` installed in the app (they are loaded on use, not
  bundled).
- The component API and markup are PrimeNG's: write templates as the PrimeNG 21 docs show them, with the
  imports changed to `@wawjs/ngx-prime/<name>`. `<p-accordion-header>` needs no `[panel]`.
- Angular `^22` only. The package major is the Angular major (`22.x.y`).
```

## Boundaries

- Styles, themes, motion and utilities come from `@wawjs/css-prime-styles`, `-themes`, `-styled`, `-motion` and
  `-utils`. They are dependencies of this package: do not list them again in an app unless you import from them.
- Tailwind classes (`bg-primary`, `animate-fadein`) need `@wawjs/css-prime-tailwind`.
- Component docs for agents: `@wawjs/ngx-prime-mcp`.
- App structure, services and templates: `@wawjs/ngx-core`, `@wawjs/ngx-ui` and the template repositories.
- Nothing here calls an API or holds a secret.
