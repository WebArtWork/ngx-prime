import { AccessibilityDoc } from '@/app/pages/iftalabel/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/iftalabel/doc/basic-doc';
import { ImportDoc } from '@/app/pages/iftalabel/doc/import-doc';
import { InvalidDoc } from '@/app/pages/iftalabel/doc/invalid-doc';
import { PTComponent } from '@/app/pages/iftalabel/doc/pt/PTComponent';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: `
        <app-doc docTitle="Angular Ifta Label Component" header="IftaLabel" description="IftaLabel is used to create infield top aligned labels." [docs]="docs" themeDocs="iftalabel" [apiDocs]="['IftaLabel']" [ptDocs]="ptComponent"></app-doc>
    `
})
export class IftaLabelDemo {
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
            id: 'invalid',
            label: 'Invalid',
            component: InvalidDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
