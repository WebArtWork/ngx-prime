import { AccessibilityDoc } from '@/app/pages/timeline/doc/accessibility-doc';
import { AlignmentDoc } from '@/app/pages/timeline/doc/alignment-doc';
import { BasicDoc } from '@/app/pages/timeline/doc/basic-doc';
import { HorizontalDoc } from '@/app/pages/timeline/doc/horizontal-doc';
import { ImportDoc } from '@/app/pages/timeline/doc/import-doc';
import { OppositeDoc } from '@/app/pages/timeline/doc/opposite-doc';
import { TemplateDoc } from '@/app/pages/timeline/doc/template-doc';
import { PTComponent } from '@/app/pages/timeline/doc/pt/PTComponent';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    template: `<app-doc docTitle="Angular Timeline Component" header="Timeline" description="Timeline visualizes a series of chained events." [docs]="docs" [apiDocs]="['Timeline']" [ptDocs]="ptComponent" themeDocs="timeline"></app-doc>`,
    standalone: true,
    imports: [AppDoc],
    styleUrl: './timelinedemo.scss'
})
export class TimelineDemo {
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
            id: 'alignment',
            label: 'Alignment',
            component: AlignmentDoc
        },
        {
            id: 'opposite',
            label: 'Opposite',
            component: OppositeDoc
        },
        {
            id: 'template',
            label: 'Template',
            component: TemplateDoc
        },
        {
            id: 'horizontal',
            label: 'Horizontal',
            component: HorizontalDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
