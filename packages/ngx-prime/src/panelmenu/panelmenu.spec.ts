import { Component } from '@angular/core';
import type { MenuItem } from '@wawjs/ngx-prime/api';
import { PanelMenuModule } from '@wawjs/ngx-prime/panelmenu';
import { key, query, queryAll, render, settle } from '../../testing';

// PrimeNG PanelMenu docs markup.
@Component({
    imports: [PanelMenuModule],
    template: `<p-panelmenu [model]="items" />`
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

describe('PanelMenu with PrimeNG markup', () => {
    it('renders a header per root item, collapsed', async () => {
        const { el } = await render(Host);
        const headers = queryAll(el, '.p-panelmenu-header');
        expect(headers.map((h) => h.getAttribute('aria-label'))).toEqual(['File', 'Search']);
        expect(headers[0].getAttribute('role')).toBe('button');
        expect(headers[0].getAttribute('aria-expanded')).toBe('false');
    });

    it('expands a header and runs a command from its tree', async () => {
        const { fixture, el, host } = await render(Host);
        query(el, '.p-panelmenu-header .p-panelmenu-header-content').click();
        await settle(fixture);
        expect(query(el, '.p-panelmenu-header').getAttribute('aria-expanded')).toBe('true');
        const items = queryAll(el, '[role="tree"] [role="treeitem"]');
        expect(items.map((i) => i.getAttribute('aria-label'))).toEqual(['New', 'Open']);

        query(items[1], '.p-panelmenu-item-content').click();
        await settle(fixture);
        expect(host.clicked).toEqual(['Open']);
    });
});
