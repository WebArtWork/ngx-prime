import { AccessibilityDoc } from '@/app/pages/tag/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/tag/doc/basic-doc';
import { IconDoc } from '@/app/pages/tag/doc/icon-doc';
import { ImportDoc } from '@/app/pages/tag/doc/import-doc';
import { PillDoc } from '@/app/pages/tag/doc/pill-doc';
import { PTComponent } from '@/app/pages/tag/doc/pt/PTComponent';
import { SeverityDoc } from '@/app/pages/tag/doc/severity-doc';
import { TemplateDoc } from '@/app/pages/tag/doc/template-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    template: `<app-doc docTitle="Angular Tag Component" header="Tag" description="Tag component is used to categorize content." [docs]="docs" [apiDocs]="['Tag']" [ptDocs]="ptComponent" themeDocs="tag"></app-doc>`,
    standalone: true,
    imports: [AppDoc]
})
export class TagDemo {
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
            id: 'severity',
            label: 'Severity',
            component: SeverityDoc
        },
        {
            id: 'pill',
            label: 'Pill',
            component: PillDoc
        },
        {
            id: 'icon',
            label: 'Icon',
            component: IconDoc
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
}
