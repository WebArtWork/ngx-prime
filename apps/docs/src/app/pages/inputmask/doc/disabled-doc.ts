import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputMaskModule } from '@wawjs/ngx-prime/inputmask';
import { InputText } from '@wawjs/ngx-prime/inputtext';
import { AppCodeModule } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';

@Component({
    selector: 'app-disabled-doc',
    standalone: true,
    imports: [FormsModule, InputMaskModule, InputText, AppCodeModule, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>When <i>disabled</i> is present, the element cannot be edited and focused.</p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <input pInputText pInputMask="999-99-9999" [(ngModel)]="value" disabled />
        </div>
        <app-code></app-code>
    `
})
export class DisabledDoc {
    value: string | undefined;
}
