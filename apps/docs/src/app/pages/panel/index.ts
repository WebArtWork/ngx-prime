import { AppDoc } from '@/app/shared/doc/app.doc';
import { AccessibilityDoc } from '@/app/pages/panel/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/panel/doc/basic-doc';
import { ImportDoc } from '@/app/pages/panel/doc/import-doc';
import { PTComponent } from '@/app/pages/panel/doc/pt/PTComponent';
import { TemplateDoc } from '@/app/pages/panel/doc/template-doc';
import { ToggleableDoc } from '@/app/pages/panel/doc/toggleable-doc';
import { Component } from '@angular/core';
@Component({
    template: ` <app-doc docTitle="Angular Panel Component" header="Panel" description="Panel is a container component with an optional content toggle feature." [docs]="docs" [apiDocs]="['Panel']" themeDocs="panel" [ptDocs]="ptComponent"></app-doc>`,
    standalone: true,
    imports: [AppDoc]
})
export class PanelDemo {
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
            id: 'toggleable',
            label: 'Toggleable',
            component: ToggleableDoc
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
