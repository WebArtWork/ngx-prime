import { AccessibilityDoc } from '@/app/pages/treetable/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/treetable/doc/basic-doc';
import { ColumnGroupDoc } from '@/app/pages/treetable/doc/columngroup-doc';
import { ResizeExpandDoc } from '@/app/pages/treetable/doc/columnresizeexpand-doc';
import { ResizeFitDoc } from '@/app/pages/treetable/doc/columnresizefit-doc';
import { ResizeScrollableDoc } from '@/app/pages/treetable/doc/columnresizescrollable-doc';
import { ColumnToggleDoc } from '@/app/pages/treetable/doc/columntoggle-doc';
import { ConditionalStyleDoc } from '@/app/pages/treetable/doc/conditionalstyle-doc';
import { ContextMenuDoc } from '@/app/pages/treetable/doc/contextmenu-doc';
import { ControlledDoc } from '@/app/pages/treetable/doc/controlled-doc';
import { DynamicColumnsDoc } from '@/app/pages/treetable/doc/dynamiccolumns-doc';
import { FilterDoc } from '@/app/pages/treetable/doc/filter-doc';
import { ScrollFlexibleDoc } from '@/app/pages/treetable/doc/flexiblescroll-doc';
import { GridlinesDoc } from '@/app/pages/treetable/doc/gridlines-doc';
import { ImportDoc } from '@/app/pages/treetable/doc/import-doc';
import { LazyLoadDoc } from '@/app/pages/treetable/doc/lazyload-doc';
import { PaginatorBasicDoc } from '@/app/pages/treetable/doc/paginatorbasic-doc';
import { PaginatorTemplateDoc } from '@/app/pages/treetable/doc/paginatortemplate-doc';
import { PTComponent } from '@/app/pages/treetable/doc/pt/PTComponent';
import { ReorderDoc } from '@/app/pages/treetable/doc/reorder-doc';
import { FrozenColumnsDoc } from '@/app/pages/treetable/doc/scrollfrozencolumns-doc';
import { ScrollHorizontalDoc } from '@/app/pages/treetable/doc/scrollhorizontal-doc';
import { ScrollVerticalDoc } from '@/app/pages/treetable/doc/scrollvertical-doc';
import { SelectionCheckboxDoc } from '@/app/pages/treetable/doc/selectioncheckbox-doc';
import { SelectionEventsDoc } from '@/app/pages/treetable/doc/selectioneventsc-doc';
import { SelectionMultipleDoc } from '@/app/pages/treetable/doc/selectionmultiple-doc';
import { SelectionSingleDoc } from '@/app/pages/treetable/doc/selectionsingle-doc';
import { SizeDoc } from '@/app/pages/treetable/doc/size-doc';
import { SortMultipleColumnsDoc } from '@/app/pages/treetable/doc/sortmultiplecolumns-doc';
import { SortSingleColumnDoc } from '@/app/pages/treetable/doc/sortsinglecolumn-doc';
import { TemplateDoc } from '@/app/pages/treetable/doc/template-doc';
import { LoadingMaskDoc } from '@/app/pages/treetable/doc/loadingmask-doc';
import { LoadingSkeletonDoc } from '@/app/pages/treetable/doc/loadingskeleton-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    template: `<app-doc
        docTitle="Angular TreeTable Component"
        header="TreeTable"
        description="TreeTable is used to display hierarchical data in tabular format."
        [docs]="docs"
        [apiDocs]="['TreeTable', 'TreeTableNode', 'TreeNode']"
        [ptDocs]="ptComponent"
        themeDocs="treetable"
    ></app-doc>`,
    standalone: true,
    imports: [AppDoc]
})
export class TreeTableDemo {
    ptComponent = PTComponent;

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
            id: 'dynamiccolumns',
            label: 'Dynamic Columns',
            component: DynamicColumnsDoc
        },
        {
            id: 'controlled',
            label: 'Controlled',
            component: ControlledDoc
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
            label: 'Paginator',
            children: [
                {
                    id: 'paginatorbasic',
                    label: 'Basic',
                    component: PaginatorBasicDoc
                },
                {
                    id: 'paginatortemplate',
                    label: 'Template',
                    component: PaginatorTemplateDoc
                }
            ]
        },
        {
            id: 'sort',
            label: 'Sort',
            children: [
                {
                    id: 'sortsinglecolumn',
                    label: 'Single Column',
                    component: SortSingleColumnDoc
                },
                {
                    id: 'sortmultiplecolumns',
                    label: 'Multiple Columns',
                    component: SortMultipleColumnsDoc
                }
                // {
                //     id: 'sortremovable',
                //     label: 'Removable Sort',
                //     component: SortRemovableDoc
                // }
            ]
        },
        {
            id: 'filter',
            label: 'Filter',
            component: FilterDoc
        },
        {
            id: 'selection',
            label: 'Selection',
            children: [
                {
                    id: 'selectionsingle',
                    label: 'Single',
                    component: SelectionSingleDoc
                },
                {
                    id: 'selectionmultiple',
                    label: 'Multiple',
                    component: SelectionMultipleDoc
                },
                {
                    id: 'checkbox',
                    label: 'Checkbox',
                    component: SelectionCheckboxDoc
                },
                {
                    id: 'events',
                    label: 'Events',
                    component: SelectionEventsDoc
                }
            ]
        },
        {
            id: 'columngroup',
            label: 'Column Group',
            component: ColumnGroupDoc
        },
        {
            id: 'lazyload',
            label: 'Lazy Load',
            component: LazyLoadDoc
        },
        // {
        //     id: 'edit',
        //     label: 'Edit',
        //     component: EditDoc,
        // },
        {
            id: 'scroll',
            label: 'Scroll',
            children: [
                {
                    id: 'vertical',
                    label: 'Vertical',
                    component: ScrollVerticalDoc
                },
                {
                    id: 'flexible',
                    label: 'Flexible',
                    component: ScrollFlexibleDoc
                },
                {
                    id: 'horizontal',
                    label: 'Horizontal',
                    component: ScrollHorizontalDoc
                },
                {
                    id: 'frozencolumns',
                    label: 'Frozen Columns',
                    component: FrozenColumnsDoc
                }
            ]
        },
        {
            id: 'columnresize',
            label: 'Column Resize',
            children: [
                {
                    id: 'fitmode',
                    label: 'Fit Mode',
                    component: ResizeFitDoc
                },
                {
                    id: 'expandmode',
                    label: 'Expand Mode',
                    component: ResizeExpandDoc
                },
                {
                    id: 'scrollable',
                    label: 'Scrollable',
                    component: ResizeScrollableDoc
                }
            ]
        },
        {
            id: 'reorder',
            label: 'Reorder',
            component: ReorderDoc
        },
        {
            id: 'columntoggle',
            label: 'Column Toggle',
            component: ColumnToggleDoc
        },
        {
            id: 'conditionalstyle',
            label: 'Conditional Style',
            component: ConditionalStyleDoc
        },
        {
            id: 'contextmenu',
            label: 'Context Menu',
            component: ContextMenuDoc
        },

        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
