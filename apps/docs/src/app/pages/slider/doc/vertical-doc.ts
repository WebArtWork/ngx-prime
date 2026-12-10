import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SliderModule } from '@wawjs/ngx-prime/slider';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { AppCode } from '@/app/shared/doc/app.code';

@Component({
    selector: 'app-vertical-doc',
    standalone: true,
    imports: [FormsModule, SliderModule, AppDocSectionText, AppCode],
    template: `
        <app-docsectiontext>
            <p>Default layout of slider is <i>horizontal</i>, use <i>orientation</i> property for the alternative <i>vertical</i> mode.</p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <p-slider [(ngModel)]="value" orientation="vertical" class="h-56" />
        </div>
        <app-code></app-code>
    `
})
export class VerticalDoc {
    value: number = 50;
}
