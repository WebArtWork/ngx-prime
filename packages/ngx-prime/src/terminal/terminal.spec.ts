import { Component, inject } from '@angular/core';
import { TerminalModule, TerminalService } from '@wawjs/ngx-prime/terminal';
import { key, query, queryAll, render, settle } from '../../testing';

// PrimeNG Terminal docs markup.
@Component({
    imports: [TerminalModule],
    providers: [TerminalService],
    template: `<p-terminal welcomeMessage="Welcome to ngx-prime" prompt="ngx-prime $" />`
})
class Host {
    private terminalService = inject(TerminalService);

    constructor() {
        this.terminalService.commandHandler.subscribe((command) => this.terminalService.sendResponse(command === 'greet' ? 'Hello' : 'Unknown command: ' + command));
    }
}

describe('Terminal with PrimeNG markup', () => {
    it('shows the welcome message and the response to a command', async () => {
        const { fixture, el } = await render(Host);
        expect(el.textContent).toContain('Welcome to ngx-prime');
        const input = query<HTMLInputElement>(el, 'input');
        input.value = 'greet';
        input.dispatchEvent(new Event('input', { bubbles: true }));
        key(input, 'Enter', { key: 'Enter' });
        await settle(fixture);
        expect(queryAll(el, '.p-terminal-command-value').map((c) => c.textContent?.trim())).toEqual(['greet']);
        expect(el.textContent).toContain('Hello');
    });
});
