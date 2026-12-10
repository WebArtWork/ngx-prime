import { AppDoc } from '@/app/shared/doc/app.doc';
import { AccessibilityDoc } from '@/app/pages/popover/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/popover/doc/basic-doc';
import { DataTableDoc } from '@/app/pages/popover/doc/datatable-doc';
import { ImportDoc } from '@/app/pages/popover/doc/import-doc';
import { PTComponent } from '@/app/pages/popover/doc/pt/PTComponent';
import { SelectDataDoc } from '@/app/pages/popover/doc/selectdata-doc';
import { TargetDoc } from '@/app/pages/popover/doc/target-doc';
import { TemplateDoc } from '@/app/pages/popover/doc/template-doc';
import { Component } from '@angular/core';

@Component({
    template: `<app-doc
        docTitle="Angular Popover Component"
        header="Popover"
        description="Popover is a container component that can overlay other components on page."
        [docs]="docs"
        [apiDocs]="['Popover']"
        [ptDocs]="ptComponent"
        componentName="Popover"
    ></app-doc>`,
    imports: [AppDoc],
    standalone: true
})
export class PopoverDemo {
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
            id: 'selectdata',
            label: 'Select Data',
            component: SelectDataDoc
        },
        {
            id: 'datatable',
            label: 'DataTable',
            component: DataTableDoc
        },
        {
            id: 'template',
            label: 'Template',
            component: TemplateDoc
        },
        {
            id: 'target',
            label: 'Target',
            component: TargetDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
