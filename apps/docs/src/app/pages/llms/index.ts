import { LlmsTxtDoc } from '@/app/pages/llms/doc/llmstxt-doc';
import { LlmsFullTxtDoc } from '@/app/pages/llms/doc/llmsfulltxt-doc';
import { MarkdownExtensionDoc } from '@/app/pages/llms/doc/markdownextension-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    selector: 'app-llms-demo',
    standalone: true,
    imports: [AppDoc],
    template: ` <app-doc docTitle="LLMs.txt - ngx-prime" header="LLMs.txt" description="LLM-optimized documentation endpoints for ngx-prime components." [docs]="docs" docType="page"></app-doc> `
})
export class LLMsDemo {
    docs = [
        {
            id: 'llmstxt',
            label: '/llms.txt',
            component: LlmsTxtDoc
        },
        {
            id: 'llmsfulltxt',
            label: '/llms-full.txt',
            component: LlmsFullTxtDoc
        },
        {
            id: 'markdown',
            label: '.md extension',
            component: MarkdownExtensionDoc
        }
    ];
}
