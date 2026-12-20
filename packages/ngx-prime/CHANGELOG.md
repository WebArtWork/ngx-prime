# @wawjs/ngx-prime

## 22.0.10

### Patch Changes

- [#6](https://github.com/WebArtWork/ngx-prime/pull/6) [`922d4f8`](https://github.com/WebArtWork/ngx-prime/commit/922d4f81edecc8c85386541b2f2094a334fee908) Thanks [@CrackerakiUA](https://github.com/CrackerakiUA)! - BlockUI that starts blocked now makes its target usable again when it is unblocked; before, the target content stayed `inert`.

- [#6](https://github.com/WebArtWork/ngx-prime/pull/6) [`5b41830`](https://github.com/WebArtWork/ngx-prime/commit/5b41830c5a43f0c1dc5f5b6c529d4ab0d131d6a5) Thanks [@CrackerakiUA](https://github.com/CrackerakiUA)! - Tree and TreeTable parent rows say `aria-expanded="false"` when collapsed, and leaf rows have no `aria-expanded`. The Splitter separator reports its size (`aria-valuenow`) from the start, not only after it is moved. Carousel disables its previous and next buttons at the ends of a non-circular carousel again.

- [#6](https://github.com/WebArtWork/ngx-prime/pull/6) [`16c67f3`](https://github.com/WebArtWork/ngx-prime/commit/16c67f35b71130e61064e229b6c606bf9275f0a0) Thanks [@CrackerakiUA](https://github.com/CrackerakiUA)! - ScrollTop with an `icon` no longer throws when its button appears, and its button gets the translated `aria.scrollTop` label when `buttonAriaLabel` is not set. FocusTrap adds one pair of focus guards instead of two.

- [#6](https://github.com/WebArtWork/ngx-prime/pull/6) [`ad64bd8`](https://github.com/WebArtWork/ngx-prime/commit/ad64bd81731e4e37162634c7936b002d9c96a54d) Thanks [@CrackerakiUA](https://github.com/CrackerakiUA)! - Tag shows its `severity` color again, and `p-tag-rounded` is added only when `rounded` is set (it was on every tag). A removed Chip hides right away. Terminal shows a response that arrives later (from a request), and also takes Enter from `event.key`.

- [#6](https://github.com/WebArtWork/ngx-prime/pull/6) [`cd17985`](https://github.com/WebArtWork/ngx-prime/commit/cd179853a429d1c930e07ab800e09018522fda71) Thanks [@CrackerakiUA](https://github.com/CrackerakiUA)! - ContextMenu opens again on a right click of its `target` (the listener was never bound). Menubar submenus have `role="menu"` instead of `menubar`. PanelMenu headers say `aria-expanded="false"` when collapsed. The Paginator "First Page" button is disabled on the first page, like "Previous Page".

- [#6](https://github.com/WebArtWork/ngx-prime/pull/6) [`87c5b28`](https://github.com/WebArtWork/ngx-prime/commit/87c5b28a0e9b227f4f0917c034f4aa8b74e7f388) Thanks [@CrackerakiUA](https://github.com/CrackerakiUA)! - PickList labels its "Move Bottom" buttons "Move Bottom" for screen readers instead of "Move Down".

- [#8](https://github.com/WebArtWork/ngx-prime/pull/8) [`7eeccbe`](https://github.com/WebArtWork/ngx-prime/commit/7eeccbebd63bc4d497e1b384051e8fe12b74f5f4) Thanks [@CrackerakiUA](https://github.com/CrackerakiUA)! - Bug fixes from open PrimeNG pull requests (see `UPSTREAM-PRS.md`): keyboard navigation skips hidden items in Menubar, MegaMenu and ContextMenu; AutoComplete keeps Enter from submitting the form in `multiple` mode and shows the label of a value set through `optionValue`; Toast `clear()` no longer closes messages added after it; `overlayOptions.appendTo` is respected by every overlay component; Tree, OrganizationChart and other nested components pass their `pt` options down; Table, TreeTable, DatePicker, Tooltip, Tabs, InputOtp, TreeSelect, MultiSelect, Select, PanelMenu, Breadcrumb, BlockUI, ConfirmDialog, ConfirmPopup, Popover, FileUpload and Dialog fixes. No input, output or default look changes.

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
