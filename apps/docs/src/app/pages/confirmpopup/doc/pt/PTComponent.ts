import { AppDocPtTable } from '@/app/shared/doc/app.docpttable';
import { AppDocSection } from '@/app/shared/doc/app.docsection';
import { PTViewer } from '@/app/pages/confirmpopup/doc/pt/PTViewer';

import { Component } from '@angular/core';

@Component({
    selector: 'app-confirmpopup-pt-component',
    standalone: true,
    imports: [AppDocSection],
    template: `<div class="doc-main">
        <div class="doc-intro">
            <h1>ConfirmPopup Pass Through</h1>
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
            id: 'pt.doc.confirmpopup',
            label: 'ConfirmPopup PT Options',
            component: AppDocPtTable,
            data: 'ConfirmPopup'
        }
    ];
}
