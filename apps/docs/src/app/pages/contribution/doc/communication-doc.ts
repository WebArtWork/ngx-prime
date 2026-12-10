import { Component } from '@angular/core';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';

@Component({
    selector: 'app-communication-doc',
    standalone: true,
    imports: [AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>
                Open an <a href="https://github.com/WebArtWork/ngx-prime/issues" target="_blank" rel="noopener noreferrer">issue</a> to discuss the area you want to contribute to and receive feedback before you start. Pull requests are reviewed on
                GitHub.
            </p>
        </app-docsectiontext>
    `
})
export class CommunicationDoc {}
