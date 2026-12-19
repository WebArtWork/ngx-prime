import { Component } from '@angular/core';
import type { MenuItem } from '@wawjs/ngx-prime/api';
import { TieredMenuModule } from '@wawjs/ngx-prime/tieredmenu';
import { key, query, queryAll, render, settle } from '../../testing';

// PrimeNG TieredMenu docs markup.
@Component({
    imports: [TieredMenuModule],
    template: `<p-tieredmenu [model]="items" />`
})
class Host {
    clicked: string[] = [];
    items: MenuItem[] = [
        {
            label: 'File',
            items: [
                { label: 'New', command: () => this.clicked.push('New') },
                { label: 'Open', command: () => this.clicked.push('Open') }
            ]
        },
        { label: 'Search', command: () => this.clicked.push('Search') }
    ];
}

describe('TieredMenu with PrimeNG markup', () => {
    it('renders a menu with its root items and a submenu marker', async () => {
        const { el } = await render(Host);
        const items = queryAll(el, '[role="menu"] > [role="menuitem"]');
        expect(items.map((i) => i.getAttribute('aria-label'))).toEqual(['File', 'Search']);
        expect(items[0].getAttribute('aria-haspopup')).toBe('menu');
    });

    it('opens a submenu on click and runs a command', async () => {
        const { fixture, el, host } = await render(Host);
        query(el, '[role="menu"] > [role="menuitem"] .p-tieredmenu-item-content').click();
        await settle(fixture);
        const sub = queryAll(el, '.p-tieredmenu-submenu [role="menuitem"]');
        expect(sub.map((i) => i.getAttribute('aria-label'))).toEqual(['New', 'Open']);

        query(sub[0], '.p-tieredmenu-item-content').click();
        await settle(fixture);
        expect(host.clicked).toEqual(['New']);
    });
});
