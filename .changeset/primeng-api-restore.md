---
'@wawjs/ngx-prime': patch
---

Accordion, Tabs, Listbox, Menu and Toolbar have the PrimeNG API and behavior again, so PrimeNG markup works unchanged. `<p-accordion-header>` no longer needs `[panel]`, `p-tab` and `p-tabpanel` take number values again, and `selectOnFocus` is back on Accordion and Tabs. Apps written for 22.0.0 to 22.0.8 keep compiling: `[panel]`, `[disabled]` on the header and `#ref="ngAccordionPanel"` still work and are deprecated. The Listbox change-detection loop is gone, and `p-step-item` without a `p-step-panel` no longer throws.

Accordion now emits `onOpen` and `onClose` when a header is toggled with Enter, Space or `selectOnFocus`, and no longer blocks arrow, Home and End keys typed in panel content. A readonly multiple Listbox ignores Ctrl+A.

A readonly or disabled Listbox also ignores Ctrl+A and Shift+Arrow range selection, and Enter or Space runs a Menu item whose custom template has no link.

Tabs keeps the first enabled tab reachable by keyboard when no tab is selected, and a popup Menu marks its first item active each time it opens, so Enter runs it.

A click on a Listbox option with `selectOnFocus` selects it once instead of selecting and clearing it, also after the pointer hovered it.

With `selectOnFocus`, Accordion focus only opens a header, and a mouse click on a collapsed header opens it once instead of opening and closing it.

Listbox sets `aria-multiselectable` from `multiple` instead of always `true`.
