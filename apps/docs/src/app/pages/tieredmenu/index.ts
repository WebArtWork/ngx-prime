import { AccessibilityDoc } from '@/app/pages/tieredmenu/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/tieredmenu/doc/basic-doc';
import { CommandDoc } from '@/app/pages/tieredmenu/doc/command-doc';
import { ImportDoc } from '@/app/pages/tieredmenu/doc/import-doc';
import { PopupDoc } from '@/app/pages/tieredmenu/doc/popup-doc';
import { PTComponent } from '@/app/pages/tieredmenu/doc/pt/PTComponent';
import { RouterDoc } from '@/app/pages/tieredmenu/doc/router-doc';
import { TemplateDoc } from '@/app/pages/tieredmenu/doc/template-doc';
import { AppDoc } from '@/app/shared/doc/app.doc';
import { Component } from '@angular/core';

@Component({
    template: `<app-doc
        docTitle="Angular TieredMenu Component"
        header="TieredMenu"
        description="TieredMenu displays submenus in nested overlays."
        [docs]="docs"
        [apiDocs]="['TieredMenu', 'MenuItem']"
        [ptDocs]="ptComponent"
        themeDocs="tieredmenu"
    ></app-doc>`,
    standalone: true,
    imports: [AppDoc]
})
export class TieredMenuDemo {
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
            id: 'popup',
            label: 'Popup',
            component: PopupDoc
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
