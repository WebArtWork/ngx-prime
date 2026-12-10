import { Component } from '@angular/core';
import { AppCode } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { TextareaModule } from '@wawjs/ngx-prime/textarea';

@Component({
    selector: 'app-autoresize-doc',
    standalone: true,
    imports: [AppCode, AppDocSectionText, TextareaModule],
    template: `
        <app-docsectiontext>
            <p>When <i>autoResize</i> is enabled, textarea grows instead of displaying a scrollbar.</p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <textarea rows="5" cols="30" pTextarea [autoResize]="true"></textarea>
        </div>
        <app-code></app-code>
    `
})
export class AutoResizeDoc {}
