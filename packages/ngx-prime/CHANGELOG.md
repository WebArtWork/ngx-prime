# @wawjs/ngx-prime

## 22.0.9

### Patch Changes

- [#4](https://github.com/WebArtWork/ngx-prime/pull/4) [`5070c19`](https://github.com/WebArtWork/ngx-prime/commit/5070c19de412b73e7fb6431bb8118cb774f7cdcb) Thanks [@CrackerakiUA](https://github.com/CrackerakiUA)! - The package homepage on npm now opens the documentation site, ngx-prime.webart.work.

- [#4](https://github.com/WebArtWork/ngx-prime/pull/4) [`856aac1`](https://github.com/WebArtWork/ngx-prime/commit/856aac1668ed975dacd20df89056b5400f36c178) Thanks [@CrackerakiUA](https://github.com/CrackerakiUA)! - Accordion, Tabs, Listbox, Menu and Toolbar have the PrimeNG API and behavior again, so PrimeNG markup works unchanged. `<p-accordion-header>` no longer needs `[panel]`, `p-tab` and `p-tabpanel` take number values again, and `selectOnFocus` is back on Accordion and Tabs. Apps written for 22.0.0 to 22.0.8 keep compiling: `[panel]`, `[disabled]` on the header and `#ref="ngAccordionPanel"` still work and are deprecated. The Listbox change-detection loop is gone, and `p-step-item` without a `p-step-panel` no longer throws.
  
  Accordion now emits `onOpen` and `onClose` when a header is toggled with Enter, Space or `selectOnFocus`, and no longer blocks arrow, Home and End keys typed in panel content. A readonly multiple Listbox ignores Ctrl+A.
  
  A readonly or disabled Listbox also ignores Ctrl+A and Shift+Arrow range selection, and Enter or Space runs a Menu item whose custom template has no link.
  
  Tabs keeps the first enabled tab reachable by keyboard when no tab is selected, and a popup Menu marks its first item active each time it opens, so Enter runs it.
  
  A click on a Listbox option with `selectOnFocus` selects it once instead of selecting and clearing it, also after the pointer hovered it.
  
  With `selectOnFocus`, Accordion focus only opens a header, and a mouse click on a collapsed header opens it once instead of opening and closing it.
  
  Listbox sets `aria-multiselectable` from `multiple` instead of always `true`.

## 22.0.8

### Patch Changes

- [#3](https://github.com/WebArtWork/ngx-prime/pull/3) [`b323036`](https://github.com/WebArtWork/ngx-prime/commit/b323036684247aa6145cbbb574e4e80ab49f5b09) Thanks [@CrackerakiUA](https://github.com/CrackerakiUA)! - The Angular peer ranges are now `^22.0.0` (were `>=22.0.0`), so Angular 23 is not accepted before the library supports it. The package now ships `AI.md` (notes for coding agents) and `BREAKING.md`.

- [#1](https://github.com/WebArtWork/ngx-prime/pull/1) [`5bca242`](https://github.com/WebArtWork/ngx-prime/commit/5bca2421452156a3490703a0b8ce843338592251) Thanks [@CrackerakiUA](https://github.com/CrackerakiUA)! - The package now ships its `CHANGELOG.md`, and every release links to the pull requests it contains. No change for apps.
