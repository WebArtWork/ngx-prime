import { AppDocPtTable } from '@/app/shared/doc/app.docpttable';
import { AppDocSection } from '@/app/shared/doc/app.docsection';

import { Component } from '@angular/core';
import { PTViewer } from './PTViewer';

@Component({
    selector: 'app-rating-pt-component',
    standalone: true,
    imports: [AppDocSection],
    template: `
        <div class="doc-main">
            <div class="doc-intro">
                <h1>Rating Pass Through</h1>
            </div>
            <app-docsection [docs]="docs" />
        </div>
    `
})
export class PTComponent {
    docs = [
        {
            id: 'pt.viewer',
            label: 'Viewer',
            component: PTViewer
        },
        {
            id: 'pt.doc.rating',
            label: 'Rating PT Options',
            component: AppDocPtTable,
            data: 'Rating'
        }
    ];
}
