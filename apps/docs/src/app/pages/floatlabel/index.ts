import { AccessibilityDoc } from '@/app/pages/floatlabel/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/floatlabel/doc/basic-doc';
import { ImportDoc } from '@/app/pages/floatlabel/doc/import-doc';
import { InvalidDoc } from '@/app/pages/floatlabel/doc/invalid-doc';
import { VariantsDoc } from '@/app/pages/floatlabel/doc/variants-doc';
import { PTComponent } from '@/app/pages/floatlabel/doc/pt/PTComponent';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: `
        <app-doc docTitle="Angular Float Label Component" header="FloatLabel" description="FloatLabel appears on top of the input field when focused." [docs]="docs" [ptDocs]="ptComponent" themeDocs="floatlabel" [apiDocs]="['FloatLabel']"></app-doc>
    `
})
export class FloatLabelDemo {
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
            id: 'variants',
            label: 'Variants',
            component: VariantsDoc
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
