---
'@wawjs/ngx-prime': patch
---

Tree and TreeTable parent rows say `aria-expanded="false"` when collapsed, and leaf rows have no `aria-expanded`. The Splitter separator reports its size (`aria-valuenow`) from the start, not only after it is moved. Carousel disables its previous and next buttons at the ends of a non-circular carousel again.
