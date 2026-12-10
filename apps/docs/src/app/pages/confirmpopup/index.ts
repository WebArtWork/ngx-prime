import { AccessibilityDoc } from '@/app/pages/confirmpopup/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/confirmpopup/doc/basic-doc';
import { HeadlessDoc } from '@/app/pages/confirmpopup/doc/headless-doc';
import { ImportDoc } from '@/app/pages/confirmpopup/doc/import-doc';
import { PTComponent } from '@/app/pages/confirmpopup/doc/pt/PTComponent';
import { TemplateDoc } from '@/app/pages/confirmpopup/doc/template-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: `
        <app-doc
            docTitle="Angular ConfirmPopup Component"
            header="ConfirmPopup"
            description="ConfirmPopup displays a confirmation overlay displayed relatively to its target."
            [docs]="docs"
            [apiDocs]="['ConfirmPopup', 'Confirmation', 'ConfirmationService']"
            [ptDocs]="ptComponent"
            themeDocs="confirmPopup"
        ></app-doc>
    `
})
export class ConfirmPopupDemo {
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
            id: 'template',
            label: 'Template',
            component: TemplateDoc
        },
        {
            id: 'headless',
            label: 'Headless',
            component: HeadlessDoc
        },

        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
