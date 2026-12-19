# PrimeNG pull requests reviewed for ngx-prime

On 2026-12-20 we reviewed the open pull requests of [primefaces/primeng](https://github.com/primefaces/primeng/pulls) (master 21.1.10, our base).
246 were open. 86 that fix bugs were read against our code; the rest are features, docs, dependency bumps or target the v17 to v20 branches.
Ports keep the PrimeNG API and look. Several differ from the upstream pull request where it was wrong or incomplete; the reason is in the table.

## Ported

| PR | Component | Fix |
| --- | --- | --- |
| [#18249](https://github.com/primefaces/primeng/pull/18249) | tooltip | `appendChild(this.container, this.el.nativeElement)` moves the host into the tooltip; `@wawjs/css-prime-utils` signature is `appendChild(element, child)`, and our hide path removes the container from the host. |
| [#18387](https://github.com/primefaces/primeng/pull/18387) | table | Fork `onDestroy()` never clears `filterTimeout`, so a pending `_filter()` can run after destroy and emit `onFilter`. |
| [#18565](https://github.com/primefaces/primeng/pull/18565) | popover | Fork `align()` only adds the flipped class and attribute, never removes them, so after a re-align that is no longer flipped the arrow stays on the wrong side. |
| [#18896](https://github.com/primefaces/primeng/pull/18896) | autocomplete | Fork returns before `preventDefault()` when the overlay is closed, so Enter in `multiple` mode adds a chip and submits the form. Port a minimal version, not the PR's reordering. |
| [#18911](https://github.com/primefaces/primeng/pull/18911) | confirmdialog | We have `footer = contentChild(Footer)` but the template never checks it, so `<p-footer>` content is dropped. Note: must be `this.footer()` because `#footer` template ref shadows the member (the PR's `footer` is always truthy). |
| [#18929](https://github.com/primefaces/primeng/pull/18929) | panelmenu | Sub-list badges never render: `processedItem.badge` is never set (processed items have no `badge`) and the url-link branch has no badge at all. |
| [#18945](https://github.com/primefaces/primeng/pull/18945) | panelmenu | Fork header still renders the routerLink `<a>` outside the `!itemTemplate` guard, so items with `routerLink` render both the custom template and the default link. |
| [#19044](https://github.com/primefaces/primeng/pull/19044) | dom (DomHandler) | Fork caches the height into `calculatedScrollbarWidth` (wrong field): the height is never cached and a later `calculateScrollbarWidth()` returns the height. Port only the variable fix; keep the `p-scrollbar-measure` class (the inline-style part is not needed). |
| [#19073](https://github.com/primefaces/primeng/pull/19073) | inputotp | Fork `onKeyDown` default branch calls `preventDefault()` for Tab when `integerOnly` is on (Tab is not a digit) or the value is full, so users cannot tab out. |
| [#19140](https://github.com/primefaces/primeng/pull/19140) | panelmenu | Headers of panels without items still point `aria-controls` at a content region; trivial a11y fix, `isItemGroup` exists in PanelMenu. |
| [#19184](https://github.com/primefaces/primeng/pull/19184) | autocomplete | Bug exists: with `optionValue`, a written primitive (`'CA'`) is compared against whole option objects, so the label is never found and the raw value shows. PR's full rework (drops `updateInputValue`, `[attr.value]` to `[value]`) is too broad for our zoneless fork; port only the lookup and the getter. |
| [#19216](https://github.com/primefaces/primeng/pull/19216) | contextmenu, megamenu, menubar | Root `isValidItem` in all three still ignores `visible: false`, so arrow keys, Home/End and type-ahead land on hidden items. |
| [#19257](https://github.com/primefaces/primeng/pull/19257) | dialog | Same `innerHTML` sink in our `createStyle()`; `textContent` is equivalent for CSS and works under Trusted Types CSP. Same pattern also in confirmdialog, dynamicdialog, orderlist, picklist, table (2x), toast: worth doing all in one go. |
| [#19264](https://github.com/primefaces/primeng/pull/19264) | treeselect | Bug present (blur fires when focus moves into the open tree). The PR drops touched-on-blur entirely (tabbing past never marks touched); port uses Select's pattern instead. |
| [#19335](https://github.com/primefaces/primeng/pull/19335) | table | Bug present in `restoreState`; port with `!= null` checks instead of the PR's truthy checks (truthy would skip a saved `first: 0`). |
| [#19341](https://github.com/primefaces/primeng/pull/19341) | multiselect | `filterFields` input exists but our `searchFields()` ignores it; Select already does it right. |
| [#19370](https://github.com/primefaces/primeng/pull/19370) | table (ColumnFilter) | With global `overlayAppendTo: 'body'`, the operator/constraint `p-select` overlay (root gets `data-pc-name="pcoverlay"` from `ptm('pcOverlay')`) is a body sibling; clicking an option closes the filter menu. Same pattern as the existing `popover` check. |
| [#19375](https://github.com/primefaces/primeng/pull/19375) | tree | `p-tree-node` passes the `pt` signal object to its children; `resolve()` unwraps one level only, so pt is lost from the grandchild level down. |
| [#19379](https://github.com/primefaces/primeng/pull/19379) | datepicker | `formatDateKey` uses zero-based `getMonth()`; all readers go through the same helper, so the change is safe and the attribute becomes a real date. |
| [#19385](https://github.com/primefaces/primeng/pull/19385) | datepicker | `constrainTime` still hardcodes `returnTimeTriple[0] = 11` in two branches; clamping to `minDate.getHours()` via `setCurrentHourPM` matches the other branches. |
| [#19388](https://github.com/primefaces/primeng/pull/19388) | overlay, select, multiselect | `OverlayOptions.appendTo` is documented but every `$appendTo` ignores it. Apply to Overlay and to all 7 components that pass `[options]="overlayOptions()"`. |
| [#19394](https://github.com/primefaces/primeng/pull/19394) | fileupload | Basic mode icon template hardcodes `p-button-icon-left`; use the `class` context from `p-button`. Default look unchanged (keep `pi`); default plus svg left as is. |
| [#19410](https://github.com/primefaces/primeng/pull/19410) | select, multiselect | Our Select clear/dropdown icons still lack `aria-hidden` (MultiSelect already has them); toggle-all checkbox stays enabled with zero filtered results. |
| [#19413](https://github.com/primefaces/primeng/pull/19413) | toast | `clearAll` effect only sets `visible(false)`: the life timeout stays and `isClosing` stays false, so a later mouseleave restarts the timer and the toast shows again. |
| [#19416](https://github.com/primefaces/primeng/pull/19416) | menubar | Fork is OnPush and zoneless; the document click and window resize listeners set the plain field `mobileActive = false` without `markForCheck()`, so the mobile menu never closes visually. Port only `markForCheck()`; skip the PR's signal conversion (public field type change) and `stopPropagation()` (would stop the toggle click reaching other document listeners). |
| [#19417](https://github.com/primefaces/primeng/pull/19417) | datepicker | Same code in our fork; `value[0]` undefined (range or form value `[]`) throws `getFullYear` of undefined in year view. |
| [#19439](https://github.com/primefaces/primeng/pull/19439) | blockui | Host has no initial `display: none`; projected content (icons) shows when `blocked` starts false. Only `destroyModal` hides it. |
| [#19465](https://github.com/primefaces/primeng/pull/19465) | treetable | `toggleCheckbox` (selectionKeys path) never emits the events. Port with `originalEvent`, not the PR's wrapper `event`. |
| [#19471](https://github.com/primefaces/primeng/pull/19471) | treetable | `sortMultipleNodes` emits `data: this._value` for every recursion level, so children are never sorted by a custom sort function (single-sort path already uses `nodes`). |
| [#19478](https://github.com/primefaces/primeng/pull/19478) | toast | Real bug in our code: `clearAllTrigger` stays `{}` after `clearAll()`, so every toast added later gets `clearAll` truthy and hides at once; also a mouseleave after a clear-all or timeout close restarts the timer and shows the toast again. |
| [#19483](https://github.com/primefaces/primeng/pull/19483) | autocomplete | Fork `inputValue` compares whole option objects with a primitive model when `optionValue` is set, so a patched value shows the raw value, not the label (when the option is in suggestions). Port with `getOptionValue()`, not `equalityKey`. |
| [#19489](https://github.com/primefaces/primeng/pull/19489) | tree | Fork `UITreeNode.onKeyDown` passes `isSameNode` for an input inside a node template (`closest('[role=treeitem]')`), so Space typed in that input toggles/selects the node. |
| [#19515](https://github.com/primefaces/primeng/pull/19515) | tooltip | Template views are created in the host ViewContainerRef and never destroyed (leak, duplicates on re-render), and `unbindContainerMouseleaveListener` re-binds instead of unlistening. Port keeps the ViewContainerRef (keeps change detection) but stores and destroys the view. |
| [#19547](https://github.com/primefaces/primeng/pull/19547) | confirmpopup | Our ConfirmPopup label getters skip `buttonProps.label` (always overridden by the translation); ConfirmDialog already has the fallback. Port only the label part, not the ButtonDirective change. |
| [#19552](https://github.com/primefaces/primeng/pull/19552) | blockui | Host has no initial `display: none` and the css-prime blockui style does not hide it, so projected mask content shows before the first block. |
| [#19561](https://github.com/primefaces/primeng/pull/19561) | datepicker | Fork `constrainTime` still has the `minDate.getHours() - 1 === convertedHour` branch that jumps to 11 and sets pm; it breaks 24h mode (9 to 11 to 10 to 9) and is inconsistent with every other minDate branch, which clamps. |
| [#19568](https://github.com/primefaces/primeng/pull/19568) | breadcrumb | Separator `<li>` still exposed (only the default svg is aria-hidden; custom separator templates too). Attribute only, no look change. |
| [#19573](https://github.com/primefaces/primeng/pull/19573) | table | Bug exists: `[]` reaches `multisortField` (`multiSortMeta[0].field` throws) and the `groupRowsBy` branch (`[0].field`). PR's guard would also stop `onLazyLoad`/`onSort` for `[]` in lazy tables (behavior change), so guard the comparator instead. |
| [#19593](https://github.com/primefaces/primeng/pull/19593) | treeselect | Fork does not pass `scrollHeight` to the inner `p-tree`, so the tree's `p-scroller` gets no height in virtual scroll mode. Only affects `virtualScroll`. |
| [#19604](https://github.com/primefaces/primeng/pull/19604) | table (ColumnFilter) | `ZIndexUtils.clear(this.overlay)` runs after `onOverlayHide()` nulls `overlay`; toggle-close also unrenders without the leave animation, so listeners and z-index are not cleaned. |
| [#19619](https://github.com/primefaces/primeng/pull/19619) | datepicker | Fork `navBackward`/`navForward` in month view change the year without `onYearChange`, which the docs say fires on navigator year changes. |
| [#19628](https://github.com/primefaces/primeng/pull/19628) | tabs | Our `Tab.onKeyDown` still calls `stopPropagation()` for every key, so Escape never reaches a parent Dialog. |
| [#19632](https://github.com/primefaces/primeng/pull/19632) | table (FrozenColumn) | Our code copies left/right to the next row for every frozen cell (body rows, rowspan rows, expansion rows). Port with a safer condition than the PR (PR's `columnfilter` check would drop custom filter rows). |

## Proposals (new optional features)

| PR | Component | What it gives apps |
| --- | --- | --- |
| [#19262](https://github.com/primefaces/primeng/pull/19262) | confirmpopup | Adds a new optional `blockScroll` input / confirmation option to ConfirmPopup (PrimeNG has none today); our `onDestroy` already restores append and unsubscribes. |
| [#19263](https://github.com/primefaces/primeng/pull/19263) | checkbox | Adds a `p-readonly` class hook on root and box; no theme styles it today, so it only gives apps a CSS hook for readonly checkboxes. |
| [#19424](https://github.com/primefaces/primeng/pull/19424) | drawer | New optional `focusTrap` input (default true) bound to `[pFocusTrapDisabled]`, like Dialog; lets apps use a non-modal, non-dismissible drawer without trapping focus. |

## Feature pull requests worth a look

Not reviewed line by line: chosen from their titles as useful for apps. Each would be a new optional input or an internal speed-up, so the PrimeNG API stays.

| PR | Component | What it gives apps |
| --- | --- | --- |
| [#19603](https://github.com/primefaces/primeng/pull/19603) | Table | memoizes the rows to render: less work per change detection on big tables |
| [#18493](https://github.com/primefaces/primeng/pull/18493) | Table | frozen columns: faster sticky positioning |
| [#18524](https://github.com/primefaces/primeng/pull/18524) | TieredMenu | faster with many items |
| [#19606](https://github.com/primefaces/primeng/pull/19606) | Table | reorder columns and rows with the keyboard (accessibility) |
| [#17472](https://github.com/primefaces/primeng/pull/17472) | Splitter | `minSizes` for more than two panels, new `maxSizes` |
| [#17827](https://github.com/primefaces/primeng/pull/17827) | DatePicker | type the time instead of only using the spinners |
| [#18265](https://github.com/primefaces/primeng/pull/18265) | DatePicker | `aria-describedby` support |
| [#17874](https://github.com/primefaces/primeng/pull/17874) | PickList | virtual scroll for long lists |
| [#18432](https://github.com/primefaces/primeng/pull/18432) | Select | tooltip per option |
| [#18433](https://github.com/primefaces/primeng/pull/18433) | MultiSelect | tooltip per option |
| [#18078](https://github.com/primefaces/primeng/pull/18078) | MultiSelect | append to the selection instead of replacing it |
| [#18486](https://github.com/primefaces/primeng/pull/18486) | MultiSelect | `emptyValue` so an empty selection can be `[]` instead of null |
| [#19003](https://github.com/primefaces/primeng/pull/19003) | Select | editable select that does not open the overlay while typing |
| [#19482](https://github.com/primefaces/primeng/pull/19482) | ToggleSwitch | `size` input like the other form controls |
| [#18415](https://github.com/primefaces/primeng/pull/18415) | Tree, TreeTable | `checkboxPartialIcon` template |
| [#19595](https://github.com/primefaces/primeng/pull/19595) | SplitButton | icon and item templates |
| [#17887](https://github.com/primefaces/primeng/pull/17887) | DynamicDialog | custom providers per dialog |
| [#19501](https://github.com/primefaces/primeng/pull/19501) | DynamicDialog | input bindings for the opened component |
| [#18521](https://github.com/primefaces/primeng/pull/18521) | FloatLabel | global default variant in the config |
| [#19421](https://github.com/primefaces/primeng/pull/19421) | Editor | register custom Quill modules |
| [#18996](https://github.com/primefaces/primeng/pull/18996) | FileUpload | validation messages through a subscribable |
| [#18166](https://github.com/primefaces/primeng/pull/18166) | ConfirmDialog | `closeAriaLabel` option |
| [#18696](https://github.com/primefaces/primeng/pull/18696) | Panel, Fieldset | `togglerAriaLabel` input |
| [#16992](https://github.com/primefaces/primeng/pull/16992) | InputNumber | `anyDecimalKey`: accept both comma and dot as the decimal key |
| [#18181](https://github.com/primefaces/primeng/pull/18181) | InputNumber | do not focus the input when the spin buttons are used |
| [#19545](https://github.com/primefaces/primeng/pull/19545) | All overlays | Shadow DOM support for dynamic styles and overlays (large) |

## Belongs to css-prime

| PR | Component | Note |
| --- | --- | --- |
| [#19607](https://github.com/primefaces/primeng/pull/19607) | menu (DomHandler) | Menu uses `absolutePosition` from `@wawjs/css-prime-utils`; SVG targets have no `offsetHeight/offsetWidth` (NaN position). Real bug, fix belongs in css-prime-utils (fallback to `getBoundingClientRect()`). |

## Skipped

| PR | Component | Reason |
| --- | --- | --- |
| [#17399](https://github.com/primefaces/primeng/pull/17399) | multiselect | Already fixed: fork uses `ObjectUtils.isObject`, which is the same check the PR adds (`typeof === 'object'`, not `constructor === Object`). |
| [#17638](https://github.com/primefaces/primeng/pull/17638) | picklist | Already fixed: fork binds `(onChange)="onChangeSelection($event, ...)"` and emits `onSourceSelect`/`onTargetSelect`. The PR also deletes public methods. |
| [#18197](https://github.com/primefaces/primeng/pull/18197) | inputmask | Removes blur model update/change event (risky for partial masks) and adds an always-true condition (`!== null \ |
| [#18254](https://github.com/primefaces/primeng/pull/18254) | tree | Moving `(contextmenu)` to the `li` makes the event bubble through every ancestor `li` (no stopPropagation), so a right click on a child also selects/opens for each parent node. |
| [#18352](https://github.com/primefaces/primeng/pull/18352) | picklist | Inverted/incoherent selection logic (`shouldSelect = index != -1`, plain click on an unselected item does nothing); `getListItems` it fixes is unused in our fork. |
| [#18397](https://github.com/primefaces/primeng/pull/18397) | select | Adds a new tab stop to the default clear icon (behaviour change), only for the non-template icon, Enter only; incomplete. |
| [#18450](https://github.com/primefaces/primeng/pull/18450) | multiselect | Changes the default look (disabled checkbox styling inside an already dimmed disabled option); PrimeVue does not do it either. |
| [#18472](https://github.com/primefaces/primeng/pull/18472) | tree | Behavior change: checking a parent while filtered would also select hidden children; issue is open and maintainers have not decided. Needs an owner call. |
| [#18510](https://github.com/primefaces/primeng/pull/18510) | orderlist | Already works in our fork: listbox `(onChange)="onChangeSelection($event)"` emits `onSelectionChange`; the PR also reads a non-existent `$event.selectedId`. |
| [#18608](https://github.com/primefaces/primeng/pull/18608) | tieredmenu | `autoDisplay` defaults to true, so every TieredMenu would open submenus on first hover: changes default interaction (PrimeVue has the same click-first design). |
| [#18631](https://github.com/primefaces/primeng/pull/18631) | inputnumber | Wrong fix: rounds every spin result to 1 decimal (`precision = 10`), breaks steps like 0.25 or 0.01. |
| [#18692](https://github.com/primefaces/primeng/pull/18692) | inputnumber | Counts digits only for spin, while typing/paste and native `maxlength` count formatted text: inconsistent. |
| [#18716](https://github.com/primefaces/primeng/pull/18716) | datepicker (style classes) | Dropping `date.selectable` would also paint disabled days (minDate/disabledDates/other month without selectOtherMonths) as selected: look change. |
| [#18745](https://github.com/primefaces/primeng/pull/18745) | datepicker | Same bug as #19561, fixed by that port. |
| [#18844](https://github.com/primefaces/primeng/pull/18844) | inputmask | Broken fix: sets `i = this.len` inside the `while`, then reads `this.tests[i].test(c)` with `i` out of range (TypeError), and truncates the rest of the value. |
| [#18964](https://github.com/primefaces/primeng/pull/18964) | drawer | Not applicable: our Drawer has no `transformOptions`, enter/leave classes are computed from `position()` and `fullScreen()`. |
| [#18984](https://github.com/primefaces/primeng/pull/18984) | select | Adds a tab stop to the default clear icon only (not the template one), Space without `preventDefault` scrolls the page; behavior change, incomplete. |
| [#19013](https://github.com/primefaces/primeng/pull/19013) | picklist | Our PickList already uses `source = model()` / `target = model()`, which is what the PR does. |
| [#19058](https://github.com/primefaces/primeng/pull/19058) | contextmenu | Wrong math: `style.right = sublistWidth` is not the same as `left = -sublistWidth`, and old `left`/`top` values are never cleared on reposition. |
| [#19076](https://github.com/primefaces/primeng/pull/19076) | autocomplete | Overlaps 19184; `string |
| [#19114](https://github.com/primefaces/primeng/pull/19114) | autofocus | Our AutoFocus has no `autofocus` attribute set/remove code; not applicable. |
| [#19160](https://github.com/primefaces/primeng/pull/19160) | keyfilter | Tests the regex against the whole string; the built-in per-character masks (`int`, `alpha`, ...) are unanchored, so `"12a"` would pass. Changes semantics. |
| [#19219](https://github.com/primefaces/primeng/pull/19219) | autocomplete | Reported case (minQueryLength clears input) is already guarded in our `updateInputWithForceSelection` (`input.value.length < _minLength` return); the PR rewrites the blur flow and leaves a stray `1;` statement. |
| [#19220](https://github.com/primefaces/primeng/pull/19220) | basecomponent | Already in our fork: `_themeChangeListener(id, cb)` with a listener map and `_offThemeChangeListener` exist in `basecomponent.ts`. |
| [#19230](https://github.com/primefaces/primeng/pull/19230) | select | Changes the label element from span to button plus new CSS: changes DOM and look. |
| [#19261](https://github.com/primefaces/primeng/pull/19261) | dom (DomHandler) | Fork already finds the variable by the prefix-agnostic regex `/-anchor-gutter$/`; the rest only changes the fallback for `top` from none to 2px (look change). If prefix lookup is still wrong, the cause is `getCSSVariableByRegex` in css-prime-utils. |
| [#19300](https://github.com/primefaces/primeng/pull/19300) | select | Marks `p-inputwrapper-filled` whenever a placeholder is set: changes FloatLabel/filled look for all apps. |
| [#19373](https://github.com/primefaces/primeng/pull/19373) | datepicker | Replaces the `isMonthNavigate` flow with duplicated `setTimeout(updateFocus, 1)` calls; hacky, timing-based, only "related" to an issue. |
| [#19419](https://github.com/primefaces/primeng/pull/19419) | progressbar | Changes the default animation (inline 100ms transition) and relies on timers without change detection; a theme/look matter, not a clear bug. |
| [#19440](https://github.com/primefaces/primeng/pull/19440) | autocomplete | Already fixed in our `updateInputWithForceSelection` (`inputCleared` logic present). |
| [#19445](https://github.com/primefaces/primeng/pull/19445) | menubar | `autoDisplay` defaults to `true`, so the fix makes every menubar open root submenus on hover: changes default behavior. Side find: our line 808 passes `focus: this.autoDisplay` (signal, always truthy) instead of `this.autoDisplay()`. |
| [#19534](https://github.com/primefaces/primeng/pull/19534) | datepicker | Our `toggleAMPMIfNotMinDate` already guards with `isDate(value)`, so an array value cannot throw. |
| [#19540](https://github.com/primefaces/primeng/pull/19540) | dialog | Fork `visible` is a `model()` signal; `close()` calls `this.visible.set(false)`, which already schedules change detection. |
| [#19570](https://github.com/primefaces/primeng/pull/19570) | breadcrumb | Already in our fork (`[attr.aria-current]="end ? 'page' : null"` on both link variants). |
| [#19578](https://github.com/primefaces/primeng/pull/19578) | autocomplete | The clear icon is not focusable; `aria-hidden` is correct for it. Only an edge case with focusable custom templates. |
| [#19582](https://github.com/primefaces/primeng/pull/19582) | datepicker | Removes translated `chooseMonth`/`chooseYear` labels; changes screen reader output and drops locale keys' use. Keep upstream parity until PrimeNG decides. |
| [#19601](https://github.com/primefaces/primeng/pull/19601) | select, multiselect | Bundles 4 changes; hover change bypasses `selectOnFocus` in Select (behavior change), new `partialSelected` uses filtered `visibleOptions`, PR touches parts we already changed. Re-evaluate the groups `partialSelected` bug alone if reported. |
| [#19636](https://github.com/primefaces/primeng/pull/19636) | table, treetable | MutationObserver hack on app-authored `<th>`; apps can set `scope` in their own header markup. Perf and SSR cost for no API need. |
| [#19638](https://github.com/primefaces/primeng/pull/19638) | stepper | Partial a11y patch: exposes `tabpanel`s as children of the `tablist` root and leaves the separator; unclear win, changes the accessibility tree. |
