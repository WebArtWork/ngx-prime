import { AccessibilityDoc } from '@/app/pages/megamenu/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/megamenu/doc/basic-doc';
import { CommandDoc } from '@/app/pages/megamenu/doc/command-doc';
import { ImportDoc } from '@/app/pages/megamenu/doc/import-doc';
import { PTComponent } from '@/app/pages/megamenu/doc/pt/PTComponent';
import { RouterDoc } from '@/app/pages/megamenu/doc/router-doc';
import { TemplateDoc } from '@/app/pages/megamenu/doc/template-doc';
import { VerticalDoc } from '@/app/pages/megamenu/doc/vertical-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';
import { AppDocService } from '@/app/shared/doc/app.doc.service';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: `<app-doc
        docTitle="Angular MegaMenu Component"
        header="MegaMenu"
        description="MegaMenu is navigation component that displays submenus together."
        [docs]="docs"
        [apiDocs]="['MegaMenu', 'MegaMenuItem']"
        [ptDocs]="ptComponent"
        themeDocs="megamenu"
    ></app-doc>`,
    styles: [
        `
            :host ::ng-deep {
                .p-megamenu-panel {
                    z-index: 3;
                }
            }
        `
    ],
    providers: [AppDocService]
})
export class MegaMenuDemo {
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
            id: 'vertical',
            label: 'Vertical',
            component: VerticalDoc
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
