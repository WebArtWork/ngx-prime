import { AppCode } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { Code } from '@/app/feature/doc/code';
import { Component } from '@angular/core';

@Component({
    selector: 'app-basic-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCode],
    template: `
        <app-docsectiontext>
            <p>PrimeIcons use the <i>pi pi-&#123;icon&#125;</i> syntax such as <i>pi pi-check</i>. A standalone icon can be displayed using an element such as <i>i</i> or <i>span</i></p>
        </app-docsectiontext>
        <div class="card flex justify-center gap-4">
            <i class="pi pi-check"></i>
            <i class="pi pi-times"></i>
            <span class="pi pi-search"></span>
            <span class="pi pi-user"></span>
        </div>
        <app-code [code]="code" [hideToggleCode]="true"></app-code>
    `
})
export class BasicDoc {
    code: Code = {
        html: `<i class="pi pi-check"></i>
<i class="pi pi-times"></i>
<span class="pi pi-search"></span>
<span class="pi pi-user"></span>`
    };
}
