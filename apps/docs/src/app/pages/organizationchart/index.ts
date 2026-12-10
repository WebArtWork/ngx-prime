import { AppDoc } from '@/app/shared/doc/app.doc';
import { AccessibilityDoc } from '@/app/pages/organizationchart/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/organizationchart/doc/basic-doc';
import { ColoredDoc } from '@/app/pages/organizationchart/doc/colored.-doc';
import { ImportDoc } from '@/app/pages/organizationchart/doc/import-doc';
import { PTComponent } from '@/app/pages/organizationchart/doc/pt/PTComponent';
import { SelectionDoc } from '@/app/pages/organizationchart/doc/selection-doc';
import { TemplateDoc } from '@/app/pages/organizationchart/doc/template-doc';
import { Component } from '@angular/core';

@Component({
    template: ` <app-doc
        docTitle="Angular Organization Chart Component"
        header="OrganizationChart"
        description="OrganizationChart visualizes hierarchical organization data."
        [docs]="docs"
        [apiDocs]="['OrganizationChart']"
        componentName="OrganizationChart"
        [ptDocs]="ptComponent"
    ></app-doc>`,
    standalone: true,
    imports: [AppDoc],
    styleUrl: './organizationchartdemo.scss'
})
export class OrganizationChartDemo {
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
            id: 'selection',
            label: 'Selection',
            component: SelectionDoc
        },
        {
            id: 'colored',
            label: 'Colored',
            component: ColoredDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
