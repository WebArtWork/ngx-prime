import { AccessibilityDoc } from '@/app/pages/fluid/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/fluid/doc/basic-doc';
import { ImportDoc } from '@/app/pages/fluid/doc/import-doc';
import { PTComponent } from '@/app/pages/fluid/doc/pt/PTComponent';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: ` <app-doc docTitle="Angular Fluid Component" header="Fluid" description="Fluid is a layout component to make descendant components span full width of their container." [docs]="docs" [ptDocs]="ptComponent" themeDocs="fluid"></app-doc> `
})
export class FluidDemo {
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
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
