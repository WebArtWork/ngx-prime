import { AppDoc } from '@/app/shared/doc/app.doc';
import { AccessibilityDoc } from '@/app/pages/orderlist/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/orderlist/doc/basic-doc';
import { DragDropDoc } from '@/app/pages/orderlist/doc/dragdrop-doc';
import { FilterDoc } from '@/app/pages/orderlist/doc/filter-doc';
import { ImportDoc } from '@/app/pages/orderlist/doc/import-doc';
import { TemplateDoc } from '@/app/pages/orderlist/doc/template-doc';
import { PTComponent } from '@/app/pages/orderlist/doc/pt/PTComponent';
import { Component } from '@angular/core';

@Component({
    template: `<app-doc docTitle="Angular OrderList Component" header="OrderList" description="OrderList is used to sort a collection." [docs]="docs" [apiDocs]="['OrderList']" [ptDocs]="ptComponent" themeDocs="orderlist"></app-doc>`,
    standalone: true,
    imports: [AppDoc]
})
export class OrderListDemo {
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
            id: 'filter',
            label: 'Filter',
            component: FilterDoc
        },
        {
            id: 'template',
            label: 'Template',
            component: TemplateDoc
        },
        {
            id: 'drag-drop',
            label: 'Drag & Drop',
            component: DragDropDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
