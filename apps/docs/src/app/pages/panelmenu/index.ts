import { AppDoc } from '@/app/shared/doc/app.doc';
import { AccessibilityDoc } from '@/app/pages/panelmenu/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/panelmenu/doc/basic-doc';
import { CommandDoc } from '@/app/pages/panelmenu/doc/command-doc';
import { ControlledDoc } from '@/app/pages/panelmenu/doc/controlled-doc';
import { ImportDoc } from '@/app/pages/panelmenu/doc/import-doc';
import { MultipleDoc } from '@/app/pages/panelmenu/doc/multiple-doc';
import { PTComponent } from '@/app/pages/panelmenu/doc/pt/PTComponent';
import { RouterDoc } from '@/app/pages/panelmenu/doc/router-doc';
import { TemplateDoc } from '@/app/pages/panelmenu/doc/template-doc';
import { Component } from '@angular/core';

@Component({
    template: `<app-doc
        docTitle="Angular PanelMenu Component"
        header="PanelMenu"
        description="PanelMenu is a hybrid of Accordion and Tree components."
        [docs]="docs"
        [apiDocs]="['PanelMenu', 'MenuItem']"
        themeDocs="panelmenu"
        [ptDocs]="ptComponent"
    ></app-doc>`,
    standalone: true,
    imports: [AppDoc]
})
export class PanelMenuDemo {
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
            id: 'multiple',
            label: 'Multiple',
            component: MultipleDoc
        },
        {
            id: 'controlled',
            label: 'Controlled',
            component: ControlledDoc
        },
        {
            id: 'template',
            label: 'Template',
            component: TemplateDoc
        },
        {
            id: 'command',
            label: 'Command',
            component: CommandDoc
        },
        {
            id: 'router',
            label: 'Router',
            component: RouterDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];

    ptComponent = PTComponent;
}
