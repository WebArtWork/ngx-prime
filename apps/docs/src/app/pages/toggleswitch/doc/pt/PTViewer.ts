import { AppDocPtViewer } from '@/app/shared/doc/app.docptviewer';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ToggleSwitchModule } from '@wawjs/ngx-prime/toggleswitch';

@Component({
    selector: 'app-toggleswitch-pt-viewer',
    standalone: true,
    imports: [AppDocPtViewer, ToggleSwitchModule, FormsModule],
    template: `
        <app-docptviewer [docs]="docs">
            <p-toggleswitch [(ngModel)]="checked"></p-toggleswitch>
        </app-docptviewer>
    `
})
export class PTViewer {
    checked: boolean = false;

    docs = [{ data: 'ToggleSwitch', key: 'ToggleSwitch' }];
}
