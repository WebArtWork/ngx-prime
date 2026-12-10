import { AppCodeModule } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { Code } from '@/app/feature/doc/code';
import { Component } from '@angular/core';

@Component({
    selector: 'app-cursor-doc',
    standalone: true,
    imports: [AppCodeModule, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>Create <i>.cursor/mcp.json</i> in your project or <i>~/.cursor/mcp.json</i> for global configuration.</p>
        </app-docsectiontext>
        <app-code [code]="code" [hideToggleCode]="true"></app-code>
        <p class="doc-section-description">
            See <a href="https://docs.cursor.com/context/model-context-protocol" class="font-medium hover:underline text-primary" target="_blank" rel="noopener noreferrer">Cursor MCP Documentation</a> for more details.
        </p>
    `
})
export class CursorDoc {
    code: Code = {
        typescript: `{
    "mcpServers": {
        "ngx-prime": {
            "command": "npx",
            "args": ["-y", "@ngx-prime/mcp"]
        }
    }
}`
    };
}
