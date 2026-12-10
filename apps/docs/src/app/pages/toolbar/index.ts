import { BasicDoc } from '@/app/pages/toolbar/doc/basic-doc';
import { ImportDoc } from '@/app/pages/toolbar/doc/import-doc';
import { Component } from '@angular/core';
import { AccessibilityDoc } from '@/app/pages/toolbar/doc/accessibility-doc';
import { CustomDoc } from '@/app/pages/toolbar/doc/custom-doc';
import { PTComponent } from '@/app/pages/toolbar/doc/pt/PTComponent';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    template: `<app-doc docTitle="Angular Toolbar Component" header="Toolbar" description="Toolbar is a grouping component for buttons and other content." [docs]="docs" [apiDocs]="['Toolbar']" [ptDocs]="ptComponent" themeDocs="toolbar"></app-doc>`,
    standalone: true,
    imports: [AppDoc]
})
export class ToolbarDemo {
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
            id: 'custom',
            label: 'Custom',
            component: CustomDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
