import { AccessibilityDoc } from '@/app/pages/skeleton/doc/accessibility-doc';
import { CardDoc } from '@/app/pages/skeleton/doc/card-doc';
import { DataTableDoc } from '@/app/pages/skeleton/doc/datatable-doc';
import { ImportDoc } from '@/app/pages/skeleton/doc/import-doc';
import { ListDoc } from '@/app/pages/skeleton/doc/list-doc';
import { PTComponent } from '@/app/pages/skeleton/doc/pt/PTComponent';
import { ShapesDoc } from '@/app/pages/skeleton/doc/shapes-doc';
import { AppDoc } from '@/app/shared/doc/app.doc';
import { Component } from '@angular/core';

@Component({
    template: `<app-doc
        docTitle="Angular Skeleton Component"
        header="Skeleton"
        description="Skeleton is a placeholder to display instead of the actual content."
        [docs]="docs"
        [apiDocs]="['Skeleton']"
        [ptDocs]="ptComponent"
        themeDocs="skeleton"
    ></app-doc>`,
    standalone: true,
    imports: [AppDoc],
    styleUrl: './skeletondemo.scss'
})
export class SkeletonDemo {
    ptComponent = PTComponent;

    docs = [
        {
            id: 'import',
            label: 'Import',
            component: ImportDoc
        },
        {
            id: 'shapes',
            label: 'Shapes',
            component: ShapesDoc
        },
        {
            id: 'card',
            label: 'Card',
            component: CardDoc
        },
        {
            id: 'list',
            label: 'List',
            component: ListDoc
        },
        {
            id: 'datatable',
            label: 'DataTable',
            component: DataTableDoc
        },

        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
