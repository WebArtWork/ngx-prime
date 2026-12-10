import { AppDoc } from '@/app/shared/doc/app.doc';
import { AccessibilityDoc } from '@/app/pages/toast/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/toast/doc/basic-doc';
import { HeadlessDoc } from '@/app/pages/toast/doc/headless-doc';
import { ImportDoc } from '@/app/pages/toast/doc/import-doc';
import { MultipleDoc } from '@/app/pages/toast/doc/multiple-doc';
import { PositionDoc } from '@/app/pages/toast/doc/position-doc';
import { PTComponent } from '@/app/pages/toast/doc/pt/PTComponent';
import { ResponsiveDoc } from '@/app/pages/toast/doc/responsive-doc';
import { SeverityDoc } from '@/app/pages/toast/doc/severity-doc';
import { StickyDoc } from '@/app/pages/toast/doc/sticky-doc';
import { TemplateDoc } from '@/app/pages/toast/doc/template-doc';
import { Component } from '@angular/core';

@Component({
    template: `<app-doc docTitle="Angular Toast Component" header="Toast" description="Toast is used to display messages in an overlay." [docs]="docs" [apiDocs]="['Toast', 'ToastMessage']" [ptDocs]="ptComponent" themeDocs="toast"></app-doc> `,
    standalone: true,
    imports: [AppDoc]
})
export class ToastDemo {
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
            id: 'severity',
            label: 'Severity',
            component: SeverityDoc
        },
        {
            id: 'position',
            label: 'Position',
            component: PositionDoc
        },
        {
            id: 'multiple',
            label: 'Multiple',
            component: MultipleDoc
        },
        {
            id: 'sticky',
            label: 'Sticky',
            component: StickyDoc
        },
        {
            id: 'templating',
            label: 'Template',
            component: TemplateDoc
        },
        {
            id: 'headless',
            label: 'Headless',
            component: HeadlessDoc
        },
        {
            id: 'responsive',
            label: 'Responsive',
            component: ResponsiveDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
