import { Component } from '@angular/core';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';

@Component({
    selector: 'app-keypoints-doc',
    standalone: true,
    imports: [AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>
                The styles, design tokens and themes of ngx-prime live in the <a href="https://github.com/WebArtWork/css-prime" target="_blank" rel="noopener noreferrer">css-prime</a> packages, and the application templates rely on them. Core
                structural changes, such as adding new props or events or updating design tokens, should be discussed in an issue first to keep the library and its templates consistent.
            </p>
        </app-docsectiontext>
    `
})
export class KeyPointsDoc {}
