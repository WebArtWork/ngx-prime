import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EditorModule } from '@wawjs/ngx-prime/editor';
import { AppCode } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';

@Component({
    selector: 'app-readonly-doc',
    standalone: true,
    imports: [FormsModule, EditorModule, AppCode, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>When <i>readonly</i> is present, the value cannot be edited.</p>
        </app-docsectiontext>
        <div class="card">
            <p-editor [(ngModel)]="text" [readonly]="true" [style]="{ height: '320px' }" />
        </div>
        <app-code></app-code>
    `
})
export class ReadOnlyDoc {
    text: string = 'Always bet on Prime!';
}
