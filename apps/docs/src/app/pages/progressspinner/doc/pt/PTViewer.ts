import { AppDocPtViewer } from '@/app/shared/doc/app.docptviewer';

import { Component } from '@angular/core';
import { ProgressSpinnerModule } from '@wawjs/ngx-prime/progressspinner';

@Component({
    selector: 'app-progressspinner-pt-viewer',
    standalone: true,
    imports: [AppDocPtViewer, ProgressSpinnerModule],
    template: `
        <app-docptviewer [docs]="docs">
            <p-progressspinner />
        </app-docptviewer>
    `
})
export class PTViewer {
    docs = [
        {
            data: 'ProgressSpinner',
            key: 'ProgressSpinner'
        }
    ];
}
