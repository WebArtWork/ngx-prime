---
'@wawjs/ngx-prime': patch
---

ContextMenu opens again on a right click of its `target` (the listener was never bound). Menubar submenus have `role="menu"` instead of `menubar`. PanelMenu headers say `aria-expanded="false"` when collapsed. The Paginator "First Page" button is disabled on the first page, like "Previous Page".
