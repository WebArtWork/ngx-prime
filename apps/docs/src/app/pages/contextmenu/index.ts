import { AccessibilityDoc } from '@/app/pages/contextmenu/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/contextmenu/doc/basic-doc';
import { CommandDoc } from '@/app/pages/contextmenu/doc/command-doc';
import { DocumentDoc } from '@/app/pages/contextmenu/doc/document-doc';
import { ImportDoc } from '@/app/pages/contextmenu/doc/import-doc';
import { PTComponent } from '@/app/pages/contextmenu/doc/pt/PTComponent';
import { RouterDoc } from '@/app/pages/contextmenu/doc/router-doc';
import { TableDoc } from '@/app/pages/contextmenu/doc/table-doc';
import { TemplateDoc } from '@/app/pages/contextmenu/doc/template-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: `
        <app-doc
            docTitle="Angular ContextMenu Component"
            header="ContextMenu"
            description="ContextMenu displays an overlay menu on right click of its target."
            [docs]="docs"
            [apiDocs]="['ContextMenu', 'MenuItem']"
            [ptDocs]="ptComponent"
            themeDocs="contextmenu"
        ></app-doc>
    `
})
export class ContextMenuDemo {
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
            id: 'document',
            label: 'Document',
            component: DocumentDoc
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
            id: 'table',
            label: 'Table',
            component: TableDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];

    ptComponent = PTComponent;
}
