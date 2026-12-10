import { AccessibilityDoc } from '@/app/pages/badge/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/badge/doc/basic-doc';
import { ButtonDoc } from '@/app/pages/badge/doc/button-doc';
import { ImportDoc } from '@/app/pages/badge/doc/import-doc';
import { OverlayDoc } from '@/app/pages/badge/doc/overlay-doc';
import { SeverityDoc } from '@/app/pages/badge/doc/severity-doc';
import { SizeDoc } from '@/app/pages/badge/doc/size-doc';
import { PTComponent } from '@/app/pages/badge/doc/pt/PTComponent';
import { AppDoc } from '@/app/shared/doc/app.doc';
import { Component } from '@angular/core';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: ` <app-doc docTitle="Angular Badge Component" header="Badge" description="Badge is a small status indicator for another element." [docs]="docs" [apiDocs]="['Badge', 'BadgeDirective']" [ptDocs]="ptComponent" themeDocs="Badge"></app-doc>`
})
export class BadgeDemo {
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
            id: 'size',
            label: 'Size',
            component: SizeDoc
        },
        {
            id: 'overlay',
            label: 'Overlay',
            component: OverlayDoc
        },
        {
            id: 'button',
            label: 'Button',
            component: ButtonDoc
        },

        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
