import { AccessibilityDoc } from '@/app/pages/dataview/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/dataview/doc/basic-doc';
import { ImportDoc } from '@/app/pages/dataview/doc/import-doc';
import { LayoutDoc } from '@/app/pages/dataview/doc/layout-doc';
import { LoadingDoc } from '@/app/pages/dataview/doc/loading-doc';
import { PaginationDoc } from '@/app/pages/dataview/doc/pagination-doc';
import { SortingDoc } from '@/app/pages/dataview/doc/sorting-doc';
import { PTComponent } from '@/app/pages/dataview/doc/pt/PTComponent';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: `
        <app-doc
            docTitle="Angular DataView Component"
            header="DataView"
            description="DataView displays data in grid grid-cols-12 gap-4 or list layout with pagination and sorting features."
            [docs]="docs"
            [apiDocs]="['DataView']"
            [ptDocs]="ptComponent"
            themeDocs="dataview"
        ></app-doc>
    `,
    styleUrls: ['./dataviewdemo.scss']
})
export class DataViewDemo {
    ptComponent = PTComponent;

    docs = [
        {
            id: 'import',
            label: 'Import',
            component: ImportDoc
        },
        {
            id: 'basic',
            label: 'Basic',
            component: BasicDoc
        },
        {
            id: 'pagination',
            label: 'Pagination',
            component: PaginationDoc
        },
        {
            id: 'sorting',
            label: 'Sorting',
            component: SortingDoc
        },
        {
            id: 'layout',
            label: 'Layout',
            component: LayoutDoc
        },
        {
            id: 'loading',
            label: 'Loading',
            component: LoadingDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
