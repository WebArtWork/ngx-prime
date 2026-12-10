import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { KnobModule } from '@wawjs/ngx-prime/knob';
import { AppCodeModule } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';

@Component({
    selector: 'app-minmax-doc',
    standalone: true,
    imports: [FormsModule, KnobModule, AppCodeModule, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>Boundaries are configured with the <i>min</i> and <i>max</i> properties whose defaults are 0 and 100 respectively.</p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <p-knob [(ngModel)]="value" [min]="-50" [max]="50" />
        </div>
        <app-code></app-code>
    `
})
export class MinMaxDoc {
    value: number = 10;
}
