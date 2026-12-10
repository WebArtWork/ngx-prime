import { AppCodeModule } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { Code } from '@/app/feature/doc/code';
import { Component } from '@angular/core';

@Component({
    selector: 'app-windsurf-doc',
    standalone: true,
    imports: [AppCodeModule, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>Edit <i>~/.codeium/windsurf/mcp_config.json</i> to add the ngx-prime MCP server.</p>
        </app-docsectiontext>
        <app-code [code]="code" [hideToggleCode]="true"></app-code>
        <p class="doc-section-description">See <a href="https://docs.windsurf.com/windsurf/cascade/mcp" class="font-medium hover:underline text-primary" target="_blank" rel="noopener noreferrer">Windsurf MCP Documentation</a> for more details.</p>
    `
})
export class WindsurfDoc {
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
