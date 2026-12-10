import { IntroductionDoc } from '@/app/pages/mcp/doc/introduction-doc';
import { ClaudeCodeDoc } from '@/app/pages/mcp/doc/claudecode-doc';
import { VSCodeDoc } from '@/app/pages/mcp/doc/vscode-doc';
import { OpenAICodexDoc } from '@/app/pages/mcp/doc/openaicodex-doc';
import { CursorDoc } from '@/app/pages/mcp/doc/cursor-doc';
import { WindsurfDoc } from '@/app/pages/mcp/doc/windsurf-doc';
import { ZedDoc } from '@/app/pages/mcp/doc/zed-doc';
import { ToolsDoc } from '@/app/pages/mcp/doc/tools-doc';
import { ExamplePromptsDoc } from '@/app/pages/mcp/doc/exampleprompts-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    selector: 'app-mcp-demo',
    standalone: true,
    imports: [AppDoc],
    template: `
        <app-doc
            docTitle="MCP Server - ngx-prime"
            header="MCP Server"
            description="Model Context Protocol (MCP) server for ngx-prime component library. Provides AI assistants with comprehensive access to ngx-prime component documentation."
            [docs]="docs"
            docType="page"
        ></app-doc>
    `
})
export class MCPDemo {
    docs = [
        {
            id: 'introduction',
            label: 'Introduction',
            component: IntroductionDoc
        },
        {
            id: 'installation',
            label: 'Installation',
            children: [
                {
                    id: 'claudecode',
                    label: 'Claude Code',
                    component: ClaudeCodeDoc
                },
                {
                    id: 'vscode',
                    label: 'VS Code',
                    component: VSCodeDoc
                },
                {
                    id: 'openaicodex',
                    label: 'OpenAI Codex',
                    component: OpenAICodexDoc
                },
                {
                    id: 'cursor',
                    label: 'Cursor',
                    component: CursorDoc
                },
                {
                    id: 'windsurf',
                    label: 'Windsurf',
                    component: WindsurfDoc
                },
                {
                    id: 'zed',
                    label: 'Zed',
                    component: ZedDoc
                }
            ]
        },
        {
            id: 'tools',
            label: 'Available Tools',
            component: ToolsDoc
        },
        {
            id: 'examples',
            label: 'Example Prompts',
            component: ExamplePromptsDoc
        }
    ];
}
