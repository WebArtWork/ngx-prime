import { AccessibilityDoc } from '@/app/pages/progressbar/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/progressbar/doc/basic-doc';
import { DynamicDoc } from '@/app/pages/progressbar/doc/dynamic-doc';
import { ImportDoc } from '@/app/pages/progressbar/doc/import-doc';
import { IndeterminateDoc } from '@/app/pages/progressbar/doc/indeterminate-doc';
import { PTComponent } from '@/app/pages/progressbar/doc/pt/PTComponent';
import { TemplateDoc } from '@/app/pages/progressbar/doc/template-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    template: `<app-doc docTitle="Angular ProgressBar Component" header="ProgressBar" description="ProgressBar is a process status indicator." [docs]="docs" [ptDocs]="ptComponent" [apiDocs]="['ProgressBar']" themeDocs="progressbar"></app-doc>`,
    standalone: true,
    imports: [AppDoc]
})
export class ProgressBarDemo {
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
            id: 'dynamic',
            label: 'Dynamic',
            component: DynamicDoc
        },
        {
            id: 'template',
            label: 'Template',
            component: TemplateDoc
        },
        {
            id: 'indeterminate',
            label: 'Indeterminate',
            component: IndeterminateDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
