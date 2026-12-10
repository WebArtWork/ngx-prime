import { AppCode } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { Component } from '@angular/core';

@Component({
    selector: 'app-darkmode-doc',
    standalone: true,
    imports: [AppCode, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>
                In styled mode, ngx-prime uses the <i>system</i> as the default <i>darkModeSelector</i> in theme configuration. If you have a dark mode switch in your application, ensure that <i>darkModeSelector</i> is aligned with the Tailwind dark
                variant for seamless integration. Note that, this particular configuration isn't required if you're utilizing the default system color scheme.
            </p>
            <p>Suppose that, the darkModeSelector is set as <i>my-app-dark</i> in ngx-prime.</p>
            <app-code [code]="code1" [importCode]="true" [hideToggleCode]="true" [hideStackBlitz]="true" />
            <p class="mt-4">Add a custom variant for dark with a custom selector.</p>
            <app-code [code]="code2" [importCode]="true" [hideToggleCode]="true" [hideStackBlitz]="true" />
        </app-docsectiontext>
    `
})
export class DarkModeDoc {
    code1 = {
        typescript: `provideNgxPrime({
    theme: {
        preset: Aura,
        options: {
            darkModeSelector: '.my-app-dark'
        }
    }
})`
    };

    code2 = {
        typescript: `@import "tailwindcss";
@import "@wawjs/css-prime-tailwind";
@custom-variant dark (&:where(.my-app-dark, .my-app-dark *));     //dark mode configuration`
    };
}
