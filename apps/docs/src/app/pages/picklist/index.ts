import { AccessibilityDoc } from '@/app/pages/picklist/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/picklist/doc/basic-doc';
import { FilterDoc } from '@/app/pages/picklist/doc/filter-doc';
import { ImportDoc } from '@/app/pages/picklist/doc/import-doc';
import { PTComponent } from '@/app/pages/picklist/doc/pt/PTComponent';
import { TemplateDoc } from '@/app/pages/picklist/doc/template-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    template: `<app-doc docTitle="Angular PickList Component" header="PickList" description="PickList is used to reorder items between different lists." [docs]="docs" [apiDocs]="['PickList']" [ptDocs]="ptComponent" themeDocs="picklist"></app-doc>`,
    standalone: true,
    imports: [AppDoc],
    styleUrl: './picklistdemo.scss'
})
export class PickListDemo {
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
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];

    ptComponent = PTComponent;
}
