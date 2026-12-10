import { AccessibilityDoc } from '@/app/pages/ripple/doc/accessibility-doc';
import { CustomDoc } from '@/app/pages/ripple/doc/custom-doc';
import { DefaultDoc } from '@/app/pages/ripple/doc/default-doc';
import { ImportDoc } from '@/app/pages/ripple/doc/import-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';
@Component({
    template: `<app-doc docTitle="Angular Ripple Component" header="Ripple" description="Ripple directive adds ripple effect to the host element." [docs]="docs" themeDocs="ripple"></app-doc>`,
    standalone: true,
    imports: [AppDoc],
    styleUrl: './rippledemo.scss'
})
export class RippleDemo {
    docs = [
        {
            id: 'import',
            label: 'Import',
            component: ImportDoc
        },
        {
            id: 'default',
            label: 'Default',
            component: DefaultDoc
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
