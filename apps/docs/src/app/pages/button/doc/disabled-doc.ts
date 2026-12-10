import { Component } from '@angular/core';
import { AppCode } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { ButtonModule } from '@wawjs/ngx-prime/button';

@Component({
    selector: 'app-disabled-doc',
    standalone: true,
    imports: [AppCode, AppDocSectionText, ButtonModule],
    template: `
        <app-docsectiontext>
            <p>When <i>disabled</i> is present, the element cannot be edited and focused.</p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <p-button label="Submit" [disabled]="true" />
        </div>
        <app-code></app-code>
    `
})
export class DisabledDoc {}
