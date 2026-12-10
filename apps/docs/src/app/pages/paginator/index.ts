import { AccessibilityDoc } from '@/app/pages/paginator/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/paginator/doc/basic-doc';
import { CurrentPageReportDoc } from '@/app/pages/paginator/doc/currentpagereport-doc';
import { ImagesDoc } from '@/app/pages/paginator/doc/images-doc';
import { ImportDoc } from '@/app/pages/paginator/doc/import-doc';
import { TemplateDoc } from '@/app/pages/paginator/doc/template-doc';
import { PTComponent } from '@/app/pages/paginator/doc/pt/PTComponent';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    template: `<app-doc
        docTitle="Angular Paginator Component"
        header="Paginator"
        description="Paginator displays data in paged format and provides navigation between pages."
        [docs]="docs"
        [apiDocs]="['Paginator']"
        [ptDocs]="ptComponent"
        themeDocs="paginator"
    ></app-doc>`,
    standalone: true,
    imports: [AppDoc],
    styles: `
        .image-gallery {
            text-align: center;
            padding: 1rem;
        }
    `
})
export class PaginatorDemo {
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
            id: 'current-page-report',
            label: 'Current Page Report',
            component: CurrentPageReportDoc
        },
        {
            id: 'images',
            label: 'Images',
            component: ImagesDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
