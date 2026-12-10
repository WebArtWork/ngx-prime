import { AccessibilityDoc } from '@/app/pages/menubar/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/menubar/doc/basic-doc';
import { CommandDoc } from '@/app/pages/menubar/doc/command-doc';
import { ImportDoc } from '@/app/pages/menubar/doc/import-doc';
import { PTComponent } from '@/app/pages/menubar/doc/pt/PTComponent';
import { RouterDoc } from '@/app/pages/menubar/doc/router-doc';
import { TemplateDoc } from '@/app/pages/menubar/doc/template-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    template: `<app-doc docTitle="Angular Menubar Component" header="Menubar" description="Menubar is a horizontal menu component." [docs]="docs" [apiDocs]="['Menubar', 'MenuItem']" [ptDocs]="ptComponent" themeDocs="menubar"></app-doc> `,
    standalone: true,
    imports: [AppDoc]
})
export class MenubarDemo {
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
}
