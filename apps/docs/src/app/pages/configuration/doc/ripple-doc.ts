import { Code } from '@/app/feature/doc/code';
import { Component } from '@angular/core';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { AppCode } from '@/app/shared/doc/app.code';

@Component({
    selector: 'app-ripple-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCode],
    template: `
        <app-docsectiontext>
            <p>Ripple is an optional animation for the supported components such as buttons. It is disabled by default.</p>
        </app-docsectiontext>
        <app-code [code]="code" [hideToggleCode]="true"></app-code>
    `
})
export class RippleDoc {
    code: Code = {
        typescript: `provideNgxPrime({ 
    ripple: true
})`
    };
}
