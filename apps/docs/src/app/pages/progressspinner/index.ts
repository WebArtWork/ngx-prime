import { AccessibilityDoc } from '@/app/pages/progressspinner/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/progressspinner/doc/basic-doc';
import { CustomDoc } from '@/app/pages/progressspinner/doc/custom-doc';
import { ImportDoc } from '@/app/pages/progressspinner/doc/import-doc';
import { PTComponent } from '@/app/pages/progressspinner/doc/pt/PTComponent';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    template: `<app-doc
        docTitle="Angular ProgressSpinner Component"
        header="ProgressSpinner"
        description="ProgressSpinner is a process status indicator."
        [docs]="docs"
        [ptDocs]="ptComponent"
        [apiDocs]="['ProgressSpinner']"
        themeDocs="progressspinner"
    ></app-doc>`,
    standalone: true,
    imports: [AppDoc]
})
export class ProgressSpinnerDemo {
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
