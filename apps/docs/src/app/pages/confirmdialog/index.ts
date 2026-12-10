import { AccessibilityDoc } from '@/app/pages/confirmdialog/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/confirmdialog/doc/basic-doc';
import { HeadlessDoc } from '@/app/pages/confirmdialog/doc/headless-doc';
import { ImportDoc } from '@/app/pages/confirmdialog/doc/import-doc';
import { PositionDoc } from '@/app/pages/confirmdialog/doc/position-doc';
import { PTComponent } from '@/app/pages/confirmdialog/doc/pt/PTComponent';
import { TemplateDoc } from '@/app/pages/confirmdialog/doc/template-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';
@Component({
    standalone: true,
    imports: [AppDoc],
    template: `
        <app-doc
            docTitle="Angular ConfirmDialog Component"
            header="ConfirmDialog"
            description="ConfirmDialog is backed by a service utilizing Observables to display confirmation windows easily that can be shared by multiple actions on the same component."
            [docs]="docs"
            [apiDocs]="['ConfirmDialog', 'ConfirmationService', 'Confirmation']"
            [ptDocs]="ptComponent"
            themeDocs="confirmDialog"
        ></app-doc>
    `
})
export class ConfirmDialogDemo {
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
            id: 'position',
            label: 'Position',
            component: PositionDoc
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
