import { AppDocPtViewer } from '@/app/shared/doc/app.docptviewer';

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { KnobModule } from '@wawjs/ngx-prime/knob';

@Component({
    selector: 'app-knob-pt-viewer',
    standalone: true,
    imports: [AppDocPtViewer, KnobModule, FormsModule],
    template: `
        <app-docptviewer [docs]="docs">
            <p-knob [(ngModel)]="value"></p-knob>
        </app-docptviewer>
    `
})
export class PTViewer {
    value = 0;

    docs = [
        {
            data: 'Knob',
            key: 'Knob'
        }
    ];
}
