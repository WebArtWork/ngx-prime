import { AccessibilityDoc } from '@/app/pages/dialog/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/dialog/doc/basic-doc';
import { HeadlessDoc } from '@/app/pages/dialog/doc/headless-doc';
import { ImportDoc } from '@/app/pages/dialog/doc/import-doc';
import { LongContentDoc } from '@/app/pages/dialog/doc/longcontent-doc';
import { MaximizableDoc } from '@/app/pages/dialog/doc/maximizable-doc';
import { PositionDoc } from '@/app/pages/dialog/doc/position-doc';
import { PTComponent } from '@/app/pages/dialog/doc/pt/PTComponent';
import { ResponsiveDoc } from '@/app/pages/dialog/doc/responsive-doc';
import { TemplateDoc } from '@/app/pages/dialog/doc/template-doc';
import { WithoutModalDoc } from '@/app/pages/dialog/doc/withoutmodal-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: ` <app-doc docTitle="Angular Dialog Component" header="Dialog" description="Dialog is a container to display content in an overlay window." [docs]="docs" [apiDocs]="['Dialog']" [ptDocs]="ptComponent" themeDocs="dialog"></app-doc> `
})
export class DialogDemo {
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
            id: 'position',
            label: 'Position',
            component: PositionDoc
        },
        {
            id: 'maximizable',
            label: 'Maximizable',
            component: MaximizableDoc
        },
        {
            id: 'longcontent',
            label: 'Long Content',
            component: LongContentDoc
        },
        {
            id: 'withoutmodal',
            label: 'Without Modal',
            component: WithoutModalDoc
        },
        {
            id: 'responsive',
            label: 'Responsive',
            component: ResponsiveDoc
        },
        {
            id: 'headless',
            label: 'Headless',
            component: HeadlessDoc
        },

        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
