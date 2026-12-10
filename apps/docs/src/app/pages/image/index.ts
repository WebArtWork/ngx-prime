import { AccessibilityDoc } from '@/app/pages/image/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/image/doc/basic-doc';
import { ImportDoc } from '@/app/pages/image/doc/import-doc';
import { PreviewDoc } from '@/app/pages/image/doc/preview-doc';
import { TemplateDoc } from '@/app/pages/image/doc/template-doc';
import { PTComponent } from '@/app/pages/image/doc/pt/PTComponent';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    template: `<app-doc docTitle="Angular Image Component" header="Image" description="Displays an image with preview and tranformation options." [docs]="docs" [apiDocs]="['Image']" [ptDocs]="ptComponent" themeDocs="image"></app-doc> `,
    standalone: true,
    imports: [AppDoc]
})
export class ImageDemo {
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
            id: 'preview',
            label: 'Preview',
            component: PreviewDoc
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
