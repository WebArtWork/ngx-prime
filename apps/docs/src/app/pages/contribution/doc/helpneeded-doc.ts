import { Component } from '@angular/core';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';

@Component({
    selector: 'app-helpneeded-doc',
    standalone: true,
    imports: [AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>ngx-prime is an open source project and we appreciate any help you can provide. Here are some areas where you can contribute:</p>
            <h3>Issue Triage</h3>
            <p>Help us manage issues by:</p>
            <ul class="list-disc list-inside line-height-3 px-10 m-0">
                <li>Reproducing reported bugs</li>
                <li>Clarifying issue descriptions</li>
                <li>Tagging issues with appropriate labels</li>
            </ul>
            <h3>Sending Pull Requests</h3>
            <p>We encourage you to send pull requests, especially for issues tagged with the <i>help-needed</i> label.</p>
            <h3>Community Support</h3>
            <p>
                Assist other users in the <a href="https://github.com/WebArtWork/ngx-prime/issues" target="_blank" rel="noopener noreferrer">issue tracker</a>. Your expertise can help others solve problems and improve their experience with ngx-prime.
            </p>
        </app-docsectiontext>
    `
})
export class HelpNeededDoc {}
