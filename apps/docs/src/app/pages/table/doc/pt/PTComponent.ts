import { AppDocPtTable } from '@/app/shared/doc/app.docpttable';
import { AppDocSection } from '@/app/shared/doc/app.docsection';

import { Component } from '@angular/core';
import { PTViewer } from './PTViewer';

@Component({
    selector: 'app-table-pt-component',
    standalone: true,
    imports: [AppDocSection],
    template: `<div class="doc-main">
        <div class="doc-intro">
            <h1>Table Pass Through</h1>
        </div>
        <app-docsection [docs]="docs" />
    </div> `
})
export class PTComponent {
    docs = [
        {
            id: 'pt-viewer',
            label: 'PT Viewer',
            component: PTViewer
        },
        {
            id: 'pt.doc.table',
            label: 'Table PT Options',
            component: AppDocPtTable,
            data: 'Table'
        },
        {
            id: 'pt.doc.table.column.filter',
            label: 'Column Filter PT Options',
            component: AppDocPtTable,
            data: 'ColumnFilter'
        }
    ];
}
