import { Component } from '@angular/core';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';

@Component({
    selector: 'app-examples-doc',
    standalone: true,
    imports: [AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>An example starter with Angular CLI is available at <a href="https://github.com/WebArtWork/ngx-prime-default.webart.work">GitHub</a>.</p>
        </app-docsectiontext>
    `
})
export class ExamplesDoc {}
