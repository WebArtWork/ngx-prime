import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { KnobModule } from '@wawjs/ngx-prime/knob';
import { AppCodeModule } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';

@Component({
    selector: 'app-basic-doc',
    standalone: true,
    imports: [FormsModule, KnobModule, AppCodeModule, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>Knob is an input component and used with the standard <i>ngModel</i> directive.</p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <p-knob [(ngModel)]="value" />
        </div>
        <app-code></app-code>
    `
})
export class BasicDoc {
    value!: number;
}
