import { Code } from '@/app/feature/doc/code';
import { Component } from '@angular/core';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { AppCode } from '@/app/shared/doc/app.code';

@Component({
    selector: 'app-download-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCode],
    template: `
        <app-docsectiontext>
            <p>ngx-prime is available for download on the <a href="https://www.npmjs.com/package/ngx-prime">npm registry</a>.</p>
        </app-docsectiontext>
        <app-code [code]="code" [hideToggleCode]="true"></app-code>
    `
})
export class DownloadDoc {
    code: Code = {
        command: `# Using npm
npm install @wawjs/ngx-prime @wawjs/css-prime-themes

# Using yarn
yarn add @wawjs/ngx-prime @wawjs/css-prime-themes

# Using pnpm
pnpm add @wawjs/ngx-prime @wawjs/css-prime-themes`
    };
}
