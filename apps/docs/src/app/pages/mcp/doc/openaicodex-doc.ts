import { AppCodeModule } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { Code } from '@/app/feature/doc/code';
import { Component } from '@angular/core';

@Component({
    selector: 'app-openaicodex-doc',
    standalone: true,
    imports: [AppCodeModule, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>Add the ngx-prime MCP server using the CLI or edit <i>~/.codex/config.toml</i> directly.</p>
        </app-docsectiontext>
        <app-code [code]="code" [hideToggleCode]="true"></app-code>
        <p class="doc-section-description">See <a href="https://developers.openai.com/codex/mcp/" class="font-medium hover:underline text-primary" target="_blank" rel="noopener noreferrer">OpenAI Codex MCP Documentation</a> for more details.</p>
    `
})
export class OpenAICodexDoc {
    code: Code = {
        command: `# Using the CLI
codex mcp add ngx-prime -- npx -y @ngx-prime/mcp

# Or edit ~/.codex/config.toml
[mcp_servers.ngx-prime]
command = "npx"
args = ["-y", "@ngx-prime/mcp"]`
    };
}
