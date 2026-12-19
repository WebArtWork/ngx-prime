import { Component } from '@angular/core';
import { PanelModule } from '@wawjs/ngx-prime/panel';
import { query, render, settle } from '../../testing';

// PrimeNG Panel docs markup (basic and toggleable).
@Component({
    imports: [PanelModule],
    template: `
        <p-panel header="Header" [toggleable]="true">
            <p id="body" class="m-0">Lorem ipsum dolor sit amet.</p>
        </p-panel>
    `
})
class Host {}

describe('Panel with PrimeNG markup', () => {
    it('renders the header and the content as a labelled region', async () => {
        const { el } = await render(Host);
        expect(query(el, '.p-panel-title').textContent?.trim()).toBe('Header');
        const region = query(el, '[role="region"]');
        expect(region.getAttribute('aria-labelledby')).toBe(query(el, '.p-panel-title').id);
        expect(query(region, '#body')).toBeTruthy();
    });

    it('collapses and expands with the toggle button', async () => {
        const { fixture, el } = await render(Host);
        const toggle = query(el, '[aria-controls$="_content"][aria-expanded]');
        expect(toggle.getAttribute('aria-expanded')).toBe('true');
        query(toggle, 'button').click();
        await settle(fixture);
        expect(toggle.getAttribute('aria-expanded')).toBe('false');
        expect(query(el, '.p-panel').className).toContain('p-panel-collapsed');
    });
});
