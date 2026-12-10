import { Component } from '@angular/core';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { AppCode } from '@/app/shared/doc/app.code';
import { ScrollTopModule } from '@wawjs/ngx-prime/scrolltop';

@Component({
    selector: 'app-basic-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCode, ScrollTopModule],
    template: `
        <app-docsectiontext>
            <p>ScrollTop listens window scroll by default.</p>
        </app-docsectiontext>
        <div class="card flex flex-col items-center">
            <p>Scroll down the page to display the ScrollTo component.</p>
            <i class="pi pi-angle-down animate-fadeout animate-duration-1000 animate-infinite" style="fontsize: 2rem; margin-bottom: 30rem"></i>
            <p-scrolltop />
        </div>
        <app-code></app-code>
    `
})
export class BasicDoc {}
