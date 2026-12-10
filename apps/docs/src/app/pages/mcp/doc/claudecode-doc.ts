import { AppCodeModule } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { Code } from '@/app/feature/doc/code';
import { Component } from '@angular/core';

@Component({
    selector: 'app-claudecode-doc',
    standalone: true,
    imports: [AppCodeModule, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>Add the ngx-prime MCP server using the CLI. After adding, start a new session and use <i>/mcp</i> to verify the connection.</p>
        </app-docsectiontext>
        <app-code [code]="code" [hideToggleCode]="true"></app-code>
        <p class="doc-section-description">
            See <a href="https://docs.anthropic.com/en/docs/claude-code/mcp" class="font-medium hover:underline text-primary" target="_blank" rel="noopener noreferrer">Claude Code MCP Documentation</a> for more details.
        </p>
    `
})
export class ClaudeCodeDoc {
    code: Code = {
        command: `# Add to user config (available in all projects)
claude mcp add ngx-prime -s user -- npx -y @ngx-prime/mcp

# Or add to current project only
claude mcp add ngx-prime -- npx -y @ngx-prime/mcp`
    };
}
