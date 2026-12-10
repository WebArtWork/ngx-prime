import { AppDoc } from '@/app/shared/doc/app.doc';
import { AccessibilityDoc } from '@/app/pages/table/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/table/doc/basic-doc';
import { CellEditDoc } from '@/app/pages/table/doc/celledit-doc';
import { CheckboxSelectionDoc } from '@/app/pages/table/doc/checkboxselection-doc';
import { ColumnGroupDoc } from '@/app/pages/table/doc/columngroup-doc';
import { ColumnResizeExpandModeDoc } from '@/app/pages/table/doc/columnresizeexpandmode-doc';
import { ColumnResizeFitModeDoc } from '@/app/pages/table/doc/columnresizefitmode-doc';
import { ColumnResizeScrollableModeDoc } from '@/app/pages/table/doc/columnresizescrollablemode-doc';
import { ColumnSelectionDoc } from '@/app/pages/table/doc/columnselection-doc';
import { ColumnToggleDoc } from '@/app/pages/table/doc/columntoggle-doc';
import { ContextMenuDoc } from '@/app/pages/table/doc/contextmenu-doc';
import { CustomersDoc } from '@/app/pages/table/doc/customers-doc';
import { DynamicDoc } from '@/app/pages/table/doc/dynamic-doc';
import { ExpandableRowGroupDoc } from '@/app/pages/table/doc/expandablerowgroup-doc';
import { ExportDoc } from '@/app/pages/table/doc/export-doc';
import { FilterAdvancedDoc } from '@/app/pages/table/doc/filter-advanced-doc';
import { FilterBasicDoc } from '@/app/pages/table/doc/filterbasic-doc';
import { FlexibleScrollDoc } from '@/app/pages/table/doc/flexiblescroll-doc';
import { FrozenColumnsDoc } from '@/app/pages/table/doc/frozencolumns-doc';
import { FrozenRowsDoc } from '@/app/pages/table/doc/frozenrows-doc';
import { GridlinesDoc } from '@/app/pages/table/doc/gridlines-doc';
import { HorizontalScrollDoc } from '@/app/pages/table/doc/horizontalscroll-doc';
import { ImportDoc } from '@/app/pages/table/doc/import-doc';
import { LoadingMaskDoc } from '@/app/pages/table/doc/loadingmask-doc';
import { LoadingSkeletonDoc } from '@/app/pages/table/doc/loadingskeleton-doc';
import { MultipleColumnsSortDoc } from '@/app/pages/table/doc/multiplecolumnssort-doc';
import { MultipleSelectionDoc } from '@/app/pages/table/doc/multipleselection-doc';
import { PaginatorBasicDoc } from '@/app/pages/table/doc/paginatorbasic-doc';
import { PaginatorProgrammaticDoc } from '@/app/pages/table/doc/paginatorprogrammatic-doc';
import { PreSortDoc } from '@/app/pages/table/doc/presort-doc';
import { ProductsDoc } from '@/app/pages/table/doc/products-doc';
import { PTComponent } from '@/app/pages/table/doc/pt/PTComponent';
import { RadioButtonSelectionDoc } from '@/app/pages/table/doc/radiobuttonselection-doc';
import { RemovableSortDoc } from '@/app/pages/table/doc/removablesort-doc';
import { ReorderDoc } from '@/app/pages/table/doc/reorder-doc';
import { RowEditDoc } from '@/app/pages/table/doc/rowedit-doc';
import { RowExpansionDoc } from '@/app/pages/table/doc/rowexpansion-doc';
import { RowspanGroupingDoc } from '@/app/pages/table/doc/rowspangrouping-doc';
import { SelectionEventsDoc } from '@/app/pages/table/doc/selectionevents-doc';
import { SingleColumnSortDoc } from '@/app/pages/table/doc/singlecolumnsort-doc';
import { SingleSelectionDoc } from '@/app/pages/table/doc/singleselection-doc';
import { SizeDoc } from '@/app/pages/table/doc/size-doc';
import { StatefulDoc } from '@/app/pages/table/doc/stateful-doc';
import { StripedDoc } from '@/app/pages/table/doc/striped-doc';
import { StyleDoc } from '@/app/pages/table/doc/style-doc';
import { SubheaderGroupingDoc } from '@/app/pages/table/doc/subheadergrouping-doc';
import { TemplateDoc } from '@/app/pages/table/doc/template-doc';
import { VerticalScrollDoc } from '@/app/pages/table/doc/verticalscroll-doc';
import { VirtualScrollDoc } from '@/app/pages/table/doc/virtualscroll-doc';
import { VirtualScrollLazyDoc } from '@/app/pages/table/doc/virtualscrolllazy-doc';
import { Component } from '@angular/core';

@Component({
    template: `<app-doc docTitle="Angular Table Component" header="Table" description="Table displays data in tabular format." [docs]="docs" [apiDocs]="['Table', 'ColumnFilter']" themeDocs="table" [ptDocs]="ptComponent"></app-doc>`,
    standalone: true,
    imports: [AppDoc],
    styleUrl: './tabledemo.scss'
})
export class TableDemo {
    docs = [
        {
            id: 'import-demo',
            label: 'Import',
            component: ImportDoc
        },
        {
            id: 'basic',
            label: 'Basic',
            component: BasicDoc
        },
        {
            id: 'dynamic',
            label: 'Dynamic Columns',
            component: DynamicDoc
        },
        {
            id: 'template',
            label: 'Template',
            component: TemplateDoc
        },
        {
            id: 'size',
            label: 'Size',
            component: SizeDoc
        },
        {
            id: 'gridlines',
            label: 'Grid Lines',
            component: GridlinesDoc
        },
        {
            id: 'striped',
            label: 'Striped Rows',
            component: StripedDoc
        },
        {
            id: 'table-style',
            label: 'Conditional Style',
            component: StyleDoc
        },
        {
            id: 'loading',
            label: 'Loading',
            children: [
                {
                    id: 'loading-mask',
                    label: 'Mask',
                    component: LoadingMaskDoc
                },
                {
                    id: 'loading-skeleton',
                    label: 'Skeleton',
                    component: LoadingSkeletonDoc
                }
            ]
        },
        {
            id: 'paginator',
            label: 'Pagination',
            children: [
                {
                    id: 'paginator-basic',
                    label: 'Basic',
                    component: PaginatorBasicDoc
                },
                {
                    id: 'paginator-programmatic',
                    label: 'Programmatic',
                    component: PaginatorProgrammaticDoc
                }
            ]
        },
        {
            id: 'sort',
            label: 'Sort',
            children: [
                {
                    id: 'single-column-sort',
                    label: 'Single Column',
                    component: SingleColumnSortDoc
                },
                {
                    id: 'multiple-columns-sort',
                    label: 'Multiple Columns',
                    component: MultipleColumnsSortDoc
                },
                {
                    id: 'pre-sort',
                    label: 'Presort',
                    component: PreSortDoc
                },
                {
                    id: 'removable-sort',
                    label: 'Removable',
                    component: RemovableSortDoc
                }
            ]
        },
        {
            id: 'filter',
            label: 'Filter',
            children: [
                {
                    id: 'filter-basic',
                    label: 'Basic',
                    component: FilterBasicDoc
                },
                {
                    id: 'filter-advanced',
                    label: 'Advanced',
                    component: FilterAdvancedDoc
                }
            ]
        },
        {
            id: 'row-selection',
            label: 'Row Selection',
            children: [
                {
                    id: 'single-selection',
                    label: 'Single',
                    component: SingleSelectionDoc
                },
                {
                    id: 'multiple-selection',
                    label: 'Multiple',
                    component: MultipleSelectionDoc
                },
                {
                    id: 'radio-button-selection',
                    label: 'RadioButton',
                    component: RadioButtonSelectionDoc
                },
                {
                    id: 'checkbox-selection',
                    label: 'Checkbox',
                    component: CheckboxSelectionDoc
                },
                {
                    id: 'column-selection',
                    label: 'Column',
                    component: ColumnSelectionDoc
                },
                {
                    id: 'selection-events',
                    label: 'Events',
                    component: SelectionEventsDoc
                }
            ]
        },
        {
            id: 'row-expansion',
            label: 'Row Expansion',
            component: RowExpansionDoc
        },
        {
            id: 'Edit',
            label: 'Edit',
            children: [
                {
                    id: 'cell-edit',
                    label: 'Cell',
                    component: CellEditDoc
                },
                {
                    id: 'row-edit',
                    label: 'Row',
                    component: RowEditDoc
                }
            ]
        },
        {
            id: 'scroll',
            label: 'Scroll',
            children: [
                {
                    id: 'vertical-scroll',
                    label: 'Vertical',
                    component: VerticalScrollDoc
                },
                {
                    id: 'flex-scroll',
                    label: 'Flexible',
                    component: FlexibleScrollDoc
                },
                {
                    id: 'horizontal-scroll',
                    label: 'Horizontal',
                    component: HorizontalScrollDoc
                },
                {
                    id: 'frozen-rows',
                    label: 'Frozen Rows',
                    component: FrozenRowsDoc
                },
                {
                    id: 'frozen-columns',
                    label: 'Frozen Columns',
                    component: FrozenColumnsDoc
                }
            ]
        },
        {
            id: 'virtual-scroll',
            label: 'Virtual Scroll',
            children: [
                {
                    id: 'virtual-scroll-basic',
                    label: 'Preload',
                    component: VirtualScrollDoc
                },
                {
                    id: 'virtual-scroll-lazy',
                    label: 'Lazy',
                    component: VirtualScrollLazyDoc
                }
            ]
        },
        {
            id: 'column-group',
            label: 'Column Group',
            component: ColumnGroupDoc
        },
        {
            id: 'row-group',
            label: 'Row Group',
            children: [
                {
                    id: 'subheader',
                    label: 'Subheader',
                    component: SubheaderGroupingDoc
                },
                {
                    id: 'expand',
                    label: 'Expandable',
                    component: ExpandableRowGroupDoc
                },
                {
                    id: 'row-span',
                    label: 'RowSpan',
                    component: RowspanGroupingDoc
                }
            ]
        },
        {
            id: 'column-resize',
            label: 'Column Resize',
            children: [
                {
                    id: 'fit-mode',
                    label: 'Fit Mode',
                    component: ColumnResizeFitModeDoc
                },
                {
                    id: 'expand-mode',
                    label: 'Expand Mode',
                    component: ColumnResizeExpandModeDoc
                },
                {
                    id: 'scrollable',
                    label: 'Scrollable',
                    component: ColumnResizeScrollableModeDoc
                }
            ]
        },
        {
            id: 'reorder',
            label: 'Reorder',
            component: ReorderDoc
        },
        {
            id: 'column-toggle',
            label: 'Column Toggle',
            component: ColumnToggleDoc
        },
        {
            id: 'export',
            label: 'Export',
            component: ExportDoc
        },
        {
            id: 'context-menu',
            label: 'Context Menu',
            component: ContextMenuDoc
        },
        {
            id: 'stateful',
            label: 'Stateful',
            component: StatefulDoc
        },
        {
            id: 'samples',
            label: 'Samples',
            children: [
                {
                    id: 'customers',
                    label: 'Customers',
                    component: CustomersDoc
                },
                {
                    id: 'products',
                    label: 'Products',
                    component: ProductsDoc
                }
            ]
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];

    ptComponent = PTComponent;
}
