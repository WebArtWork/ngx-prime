import { AppDocPtTable } from '@/app/shared/doc/app.docpttable';
import { AppDocSection } from '@/app/shared/doc/app.docsection';

import { Component } from '@angular/core';
import { PTViewer } from './PTViewer';

@Component({
    selector: 'app-accordion-pt-component',
    standalone: true,
    imports: [AppDocSection],
    template: `<div class="doc-main">
        <div class="doc-intro">
            <h1>Accordion Pass Through</h1>
        </div>
        <app-docsection [docs]="docs" />
    </div>`
})
export class PTComponent {
    docs = [
        {
            id: 'pt.viewer',
            label: 'Viewer',
            component: PTViewer
        },
        {
            id: 'pt.doc.accordion',
            label: 'Accordion PT Options',
            component: AppDocPtTable,
            data: 'Accordion'
        },
        {
            id: 'pt.doc.accordionpanel',
            label: 'AccordionPanel PT Options',
            component: AppDocPtTable,
            data: 'AccordionPanel'
        },
        {
            id: 'pt.doc.accordionheader',
            label: 'AccordionHeader PT Options',
            component: AppDocPtTable,
            data: 'AccordionHeader'
        },
        {
            id: 'pt.doc.accordioncontent',
            label: 'AccordionContent PT Options',
            component: AppDocPtTable,
            data: 'AccordionContent'
        }
    ];
}
