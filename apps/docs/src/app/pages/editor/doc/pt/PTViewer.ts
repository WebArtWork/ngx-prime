import { AppDocPtViewer } from '@/app/shared/doc/app.docptviewer';

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EditorModule } from '@wawjs/ngx-prime/editor';

@Component({
    selector: 'app-editor-pt-viewer',
    standalone: true,
    imports: [AppDocPtViewer, EditorModule, FormsModule],
    template: `
        <app-docptviewer [docs]="docs">
            <p-editor [(ngModel)]="value" [style]="{ height: '320px' }"></p-editor>
        </app-docptviewer>
    `
})
export class PTViewer {
    value: any = '';
    docs = [{ data: 'Editor', key: 'Editor' }];
}
