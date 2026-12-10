import { AppDocPtViewer } from '@/app/shared/doc/app.docptviewer';

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IftaLabelModule } from '@wawjs/ngx-prime/iftalabel';
import { InputTextModule } from '@wawjs/ngx-prime/inputtext';

@Component({
    selector: 'app-iftalabel-pt-viewer',
    standalone: true,
    imports: [FormsModule, AppDocPtViewer, IftaLabelModule, InputTextModule],
    template: `
        <app-docptviewer [docs]="docs">
            <p-iftalabel>
                <input type="text" pInputText [(ngModel)]="value" />
                <label>Username</label>
            </p-iftalabel>
        </app-docptviewer>
    `
})
export class PTViewer {
    value: string = '';
    docs = [{ data: 'IftaLabel', key: 'IftaLabel' }];
}
