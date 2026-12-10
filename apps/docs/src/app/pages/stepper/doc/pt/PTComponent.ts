import { AppDocPtTable } from '@/app/shared/doc/app.docpttable';
import { AppDocSection } from '@/app/shared/doc/app.docsection';

import { Component } from '@angular/core';
import { PTViewer } from './PTViewer';

@Component({
    selector: 'app-stepper-pt-component',
    standalone: true,
    imports: [AppDocSection],
    template: `<div class="doc-main">
        <div class="doc-intro">
            <h1>Stepper Pass Through</h1>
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
            id: 'pt.doc.stepper',
            label: 'Stepper PT Options',
            component: AppDocPtTable,
            data: 'Stepper'
        },
        {
            id: 'pt.doc.stepperseparator',
            label: 'StepperSeparator PT Options',
            component: AppDocPtTable,
            data: 'StepperSeparator'
        },
        {
            id: 'pt.doc.steplist',
            label: 'StepList PT Options',
            component: AppDocPtTable,
            data: 'StepList'
        },
        {
            id: 'pt.doc.step',
            label: 'Step PT Options',
            component: AppDocPtTable,
            data: 'Step'
        },
        {
            id: 'pt.doc.steppanels',
            label: 'StepPanels PT Options',
            component: AppDocPtTable,
            data: 'StepPanels'
        },
        {
            id: 'pt.doc.steppanel',
            label: 'StepPanel PT Options',
            component: AppDocPtTable,
            data: 'StepPanel'
        }
    ];
}
