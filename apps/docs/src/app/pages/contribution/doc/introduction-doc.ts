import { AppCode } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { Code } from '@/app/feature/doc/code';
import { Component } from '@angular/core';

@Component({
    selector: 'app-introduction-doc',
    standalone: true,
    imports: [AppCode, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>
                ngx-prime is an open source Angular UI library maintained by <a href="https://webart.work" target="_blank" rel="noopener noreferrer">Web Art Work</a> and released under the MIT license. It is built on Angular 22 with signals and
                zoneless change detection, and its styles and themes come from the css-prime packages. It keeps the PrimeNG component API and design, so an app moves from PrimeNG by changing its imports.
            </p>
            <h3>Development Setup</h3>
            <p>To begin with, clone the ngx-prime repository from GitHub:</p>
            <app-code [code]="code1" [hideToggleCode]="true" [hideStackBlitz]="true"></app-code>
            <p style="margin-top: 1rem;">Then install the dependencies and run this documentation site in your local environment at <i>http://localhost:4210/</i>.</p>
            <app-code [code]="code2" [hideToggleCode]="true" [hideStackBlitz]="true"></app-code>
            <h3>Project Structure</h3>
            <p>ngx-prime's project structure is organized as follows:</p>
            <app-code [code]="code3" [hideToggleCode]="true" [hideStackBlitz]="true"></app-code>
        </app-docsectiontext>
    `
})
export class IntroductionDoc {
    code1: Code = {
        typescript: `git clone https://github.com/WebArtWork/ngx-prime.git
cd ngx-prime`
    };
    code2: Code = {
        typescript: `npm install
npm run dev`
    };
    code3: Code = {
        typescript: `- apps
  - docs                    // this website
- packages
  - ngx-prime               // the component library
  - mcp                     // MCP server for AI assistants`
    };
}
