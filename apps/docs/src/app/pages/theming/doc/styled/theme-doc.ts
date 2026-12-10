import { AppCode } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { Code } from '@/app/feature/doc/code';
import { Component } from '@angular/core';

@Component({
    selector: 'app-theme-doc',
    standalone: true,
    imports: [AppCode, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>The <i>theme</i> property is used to customize the initial theme.</p>
        </app-docsectiontext>
        <app-code [code]="code" [hideToggleCode]="true"></app-code>
    `
})
export class ThemeDoc {
    code: Code = {
        typescript: `import { ApplicationConfig } from '@angular/core';
import { provideNgxPrime } from '@wawjs/ngx-prime/config';
import Aura from '@wawjs/css-prime-themes/aura';

export const appConfig: ApplicationConfig = {
    providers: [
        provideNgxPrime({
            theme: {
                preset: Aura
            }
        })
    ]
};`
    };
}
