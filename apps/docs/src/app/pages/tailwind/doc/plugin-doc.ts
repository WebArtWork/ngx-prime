import { AppCode } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { Component } from '@angular/core';

@Component({
    selector: 'app-plugin-doc',
    standalone: true,
    imports: [AppCode, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>
                <a href="https://www.npmjs.com/package/@wawjs/css-prime-tailwind" target="_blank" rel="noopener noreferrer">@wawjs/css-prime-tailwind</a> provides first class integration between ngx-prime and Tailwind CSS. It is designed to work both
                in styled and unstyled modes. In styled mode, for instance the semantic colors such as primary and surfaces are provided as Tailwind utilities e.g. <i>bg-primary</i>, <i>text-surface-500</i>, <i>text-muted-color</i>.
            </p>
            <p>
                If you haven't already done so, start by integrating Tailwind into your project. Detailed steps for this process can be found in the Tailwind
                <a href="https://tailwindcss.com/" target="_blank" rel="noopener noreferrer">documentation</a>. After successfully installing Tailwind, add the theme package. It is written for Tailwind v4.
            </p>
            <app-code [code]="code1" [hideToggleCode]="true" [hideStackBlitz]="true" />
            <p class="mt-4">In the CSS file that contains the tailwindcss import, add the <i>@wawjs/css-prime-tailwind</i> import as well.</p>
            <app-code [code]="code2" [importCode]="true" [hideToggleCode]="true" [hideStackBlitz]="true" />
            <p class="mt-4">For a complete example, review the <a href="https://github.com/WebArtWork/ngx-prime-default.webart.work" target="_blank" rel="noopener noreferrer">ngx-prime-default</a> template which demonstrates the integration.</p>
        </app-docsectiontext>
    `
})
export class PluginDoc {
    code1 = {
        typescript: `npm i @wawjs/css-prime-tailwind`
    };

    code2 = {
        typescript: `@import "tailwindcss";
@import "@wawjs/css-prime-tailwind";`
    };
}
