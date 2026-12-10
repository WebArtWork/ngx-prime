import { AccessibilityDoc } from '@/app/pages/menu/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/menu/doc/basic-doc';
import { CommandDoc } from '@/app/pages/menu/doc/command-doc';
import { GroupDoc } from '@/app/pages/menu/doc/group-doc';
import { ImportDoc } from '@/app/pages/menu/doc/import-doc';
import { PopupDoc } from '@/app/pages/menu/doc/popup-doc';
import { PTComponent } from '@/app/pages/menu/doc/pt/PTComponent';
import { RouterDoc } from '@/app/pages/menu/doc/router-doc';
import { TemplateDoc } from '@/app/pages/menu/doc/template-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    template: `<app-doc
        docTitle="Angular Menu Component"
        header="Menu"
        description="Menu is a navigation / command component that supports dynamic and static positioning."
        [docs]="docs"
        [apiDocs]="['Menu', 'MenuItem']"
        [ptDocs]="ptComponent"
        themeDocs="menu"
    ></app-doc> `,
    standalone: true,
    imports: [AppDoc]
})
export class MenuDemo {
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
            id: 'group',
            label: 'Group',
            component: GroupDoc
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
