import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { KnobModule } from '@wawjs/ngx-prime/knob';
import { AppCodeModule } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';

@Component({
    selector: 'app-disabled-doc',
    standalone: true,
    imports: [FormsModule, KnobModule, AppCodeModule, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>When <i>disabled</i> is present, a visual hint is applied to indicate that the Knob cannot be interacted with.</p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <p-knob [(ngModel)]="value" [disabled]="true" />
        </div>
        <app-code></app-code>
    `
})
export class DisabledDoc {
    value: number = 75;
}
