import { Component } from '@angular/core';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';

@Component({
    selector: 'app-repository-doc',
    standalone: true,
    imports: [AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>
                Ready to use settings for locales are available at the community supported
                <a href="https://github.com/WebArtWork/css-prime/tree/master/packages/locale">css-prime locale</a> repository. We'd appreciate if you could contribute to this repository with pull requests and share it with the rest of the community.
            </p>
        </app-docsectiontext>
    `
})
export class RepositoryDoc {}
