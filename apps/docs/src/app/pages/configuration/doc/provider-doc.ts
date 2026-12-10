import { Code } from '@/app/feature/doc/code';
import { Component } from '@angular/core';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { AppCode } from '@/app/shared/doc/app.code';

@Component({
    selector: 'app-provider-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCode],
    template: `
        <app-docsectiontext>
            <p>The initial configuration is defined by the <i>provideNgxPrime</i> provider during application startup.</p>
        </app-docsectiontext>
        <app-code [code]="code" [hideToggleCode]="true"></app-code>
    `
})
export class ProviderDoc {
    code: Code = {
        typescript: `import { ApplicationConfig } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideNgxPrime } from '@wawjs/ngx-prime/config';

export const appConfig: ApplicationConfig = {
    providers: [
        provideAnimationsAsync(),
        provideNgxPrime({ /* options */ })
    ]
};`
    };
}
