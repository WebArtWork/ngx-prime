import { Code } from '@/app/feature/doc/code';
import { Component } from '@angular/core';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { AppCode } from '@/app/shared/doc/app.code';

@Component({
    selector: 'app-csp-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCode],
    template: `
        <app-docsectiontext>
            <p>The <i>nonce</i> value to use on dynamically generated style elements in core.</p>
        </app-docsectiontext>
        <app-code [code]="code" [hideToggleCode]="true"></app-code>
    `
})
export class CspDoc {
    code: Code = {
        typescript: `provideNgxPrime({ 
    csp: {
        nonce: '...'
    }
})`
    };
}
