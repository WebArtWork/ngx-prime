import { Component } from '@angular/core';
import { ProgressBarModule } from '@wawjs/ngx-prime/progressbar';
import { AppCode } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';

@Component({
    selector: 'app-basic-doc',
    standalone: true,
    imports: [ProgressBarModule, AppCode, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>ProgressBar is used with the <i>value</i> property.</p>
        </app-docsectiontext>
        <div class="card">
            <p-progressbar [value]="50" />
        </div>
        <app-code></app-code>
    `
})
export class BasicDoc {}
