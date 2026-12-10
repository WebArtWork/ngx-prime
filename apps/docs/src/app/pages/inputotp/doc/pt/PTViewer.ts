import { AppDocPtViewer } from '@/app/shared/doc/app.docptviewer';

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputOtpModule } from '@wawjs/ngx-prime/inputotp';

@Component({
    selector: 'app-inputotp-pt-viewer',
    standalone: true,
    imports: [FormsModule, AppDocPtViewer, InputOtpModule],
    template: `
        <app-docptviewer [docs]="docs">
            <p-inputotp [(ngModel)]="value" />
        </app-docptviewer>
    `
})
export class PTViewer {
    value: any;
    docs = [{ data: 'InputOtp', key: 'InputOtp' }];
}
