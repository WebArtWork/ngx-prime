import { AppDoc } from '@/app/shared/doc/app.doc';
import { AccessibilityDoc } from '@/app/pages/imagecompare/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/imagecompare/doc/basic-doc';
import { ImportDoc } from '@/app/pages/imagecompare/doc/import-doc';
import { PTComponent } from '@/app/pages/imagecompare/doc/pt/PTComponent';
import { ResponsiveDoc } from '@/app/pages/imagecompare/doc/responsive-doc';
import { Component } from '@angular/core';

@Component({
    template: `<app-doc
        docTitle="Angular ImageCompare Component"
        header="ImageCompare"
        description="Compare two images side by side with a slider."
        [docs]="docs"
        [apiDocs]="['ImageCompare']"
        [ptDocs]="ptComponent"
        themeDocs="imagecompare"
    ></app-doc> `,
    standalone: true,
    imports: [AppDoc]
})
export class ImageCompareDemo {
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
            id: 'responsive',
            label: 'Responsive',
            component: ResponsiveDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];

    ptComponent = PTComponent;
}
