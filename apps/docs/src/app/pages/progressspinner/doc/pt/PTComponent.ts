import { AppDocPtTable } from '@/app/shared/doc/app.docpttable';
import { AppDocSection } from '@/app/shared/doc/app.docsection';

import { Component } from '@angular/core';
import { PTViewer } from './PTViewer';

@Component({
    selector: 'app-progressspinner-pt-component',
    standalone: true,
    imports: [AppDocSection],
    template: `<div class="doc-main">
        <div class="doc-intro">
            <h1>ProgressSpinner Pass Through</h1>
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
            id: 'pt.doc.progressspinner',
            label: 'ProgressSpinner PT Options',
            component: AppDocPtTable,
            data: 'ProgressSpinner'
        }
    ];
}
