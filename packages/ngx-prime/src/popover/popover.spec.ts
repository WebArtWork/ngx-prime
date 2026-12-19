import { Component, viewChild } from '@angular/core';
import { Popover, PopoverModule } from '@wawjs/ngx-prime/popover';
import { query, render, settle } from '../../testing';

// PrimeNG Popover docs markup.
@Component({
    imports: [PopoverModule],
    template: `
        <button id="share" (click)="op.toggle($event)">Share</button>
        <p-popover #op>
            <span id="content">Share this document</span>
        </p-popover>
    `
})
class Host {
    op = viewChild.required<Popover>('op');
}

describe('Popover with PrimeNG markup', () => {
    it('toggles its content from the target button', async () => {
        const { fixture, el, host } = await render(Host);
        expect(document.querySelector('#content')).toBeNull();

        query(el, '#share').click();
        await settle(fixture);
        const dialog = query(document.body, '[role="dialog"]');
        expect(query(dialog, '#content').textContent).toBe('Share this document');
        expect(host.op().overlayVisible).toBe(true);

        host.op().hide();
        await settle(fixture);
        expect(host.op().overlayVisible).toBe(false);
    });
});
