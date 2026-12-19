import { Component } from '@angular/core';
import { BlockUIModule } from '@wawjs/ngx-prime/blockui';
import { PanelModule } from '@wawjs/ngx-prime/panel';
import { query, render, update } from '../../testing';

// PrimeNG BlockUI docs markup.
@Component({
    imports: [BlockUIModule, PanelModule],
    template: `
        <p-blockui [target]="pnl" [blocked]="blockedPanel" />
        <p-panel #pnl header="Header">
            <p class="m-0">Lorem ipsum dolor sit amet.</p>
        </p-panel>
    `
})
class Host {
    blockedPanel = true;
}

describe('BlockUI with PrimeNG markup', () => {
    it('masks the target panel and makes its content inert while blocked', async () => {
        const { el } = await render(Host);
        const mask = query(el, 'p-panel p-blockui');
        expect(mask.getAttribute('aria-busy')).toBe('true');
        expect(query(el, '.p-panel-content-container').hasAttribute('inert')).toBe(true);
    });

    it('restores the panel when unblocked', async () => {
        const { fixture, el } = await render(Host);
        await update(fixture, (h) => (h.blockedPanel = false));
        expect(query(el, '.p-panel-content-container').hasAttribute('inert')).toBe(false);
        expect(query(el, '.p-panel-header').hasAttribute('inert')).toBe(false);
        expect(query(el, 'p-blockui').getAttribute('aria-busy')).not.toBe('true');
    });
});
