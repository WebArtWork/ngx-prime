import { Component } from '@angular/core';
import { BadgeModule } from '@wawjs/ngx-prime/badge';
import { OverlayBadgeModule } from '@wawjs/ngx-prime/overlaybadge';
import { query, queryAll, render } from '../../testing';

// PrimeNG Badge and OverlayBadge docs markup.
@Component({
    imports: [BadgeModule, OverlayBadgeModule],
    template: `
        <p-badge value="2" />
        <p-badge value="8" severity="danger" class="danger" />
        <p-overlaybadge value="4">
            <i class="pi pi-bell"></i>
        </p-overlaybadge>
    `
})
class Host {}

describe('Badge with PrimeNG markup', () => {
    it('renders the value with its severity', async () => {
        const { el } = await render(Host);
        const badges = queryAll(el, ':scope > p-badge');
        expect(badges.map((b) => b.textContent?.trim())).toEqual(['2', '8']);
        expect(badges[1].className).toContain('p-badge-danger');
    });

    it('puts an overlay badge on its content', async () => {
        const { el } = await render(Host);
        const overlay = query(el, 'p-overlaybadge');
        expect(query(overlay, '.pi-bell')).toBeTruthy();
        expect(query(overlay, 'p-badge').textContent?.trim()).toBe('4');
    });
});
