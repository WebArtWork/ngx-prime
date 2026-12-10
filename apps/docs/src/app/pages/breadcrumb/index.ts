import { AccessibilityDoc } from '@/app/pages/breadcrumb/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/breadcrumb/doc/basic-doc';
import { ImportDoc } from '@/app/pages/breadcrumb/doc/import-doc';
import { RouterDoc } from '@/app/pages/breadcrumb/doc/router-doc';
import { TemplateDoc } from '@/app/pages/breadcrumb/doc/template-doc';
import { PTComponent } from '@/app/pages/breadcrumb/doc/pt/PTComponent';
import { AppDoc } from '@/app/shared/doc/app.doc';
import { Component } from '@angular/core';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: `
        <app-doc
            docTitle="Angular Breadcrumb Component"
            header="Breadcrumb"
            description="Breadcrumb provides contextual information about page hierarchy."
            [docs]="docs"
            [apiDocs]="['Breadcrumb', 'MenuItem']"
            [ptDocs]="ptComponent"
            themeDocs="Breadcrumb"
        ></app-doc>
    `
})
export class BreadcrumbDemo {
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
