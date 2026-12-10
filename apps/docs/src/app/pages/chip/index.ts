import { AccessibilityDoc } from '@/app/pages/chip/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/chip/doc/basic-doc';
import { IconDoc } from '@/app/pages/chip/doc/icon-doc';
import { ImageDoc } from '@/app/pages/chip/doc/image-doc';
import { ImportDoc } from '@/app/pages/chip/doc/import-doc';
import { TemplateDoc } from '@/app/pages/chip/doc/template-doc';
import { PTComponent } from '@/app/pages/chip/doc/pt/PTComponent';
import { AppDoc } from '@/app/shared/doc/app.doc';
import { Component } from '@angular/core';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: ` <app-doc docTitle="Angular Chip Component" header="Chip" description="Chip represents entities using icons, labels and images." [docs]="docs" [apiDocs]="['Chip']" [ptDocs]="ptComponent" themeDocs="chip"></app-doc>`
})
export class ChipDemo {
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
            id: 'icon',
            label: 'Icon',
            component: IconDoc
        },
        {
            id: 'image',
            label: 'Image',
            component: ImageDoc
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
