import { Component } from '@angular/core';
import type { MegaMenuItem } from '@wawjs/ngx-prime/api';
import { MegaMenuModule } from '@wawjs/ngx-prime/megamenu';
import { key, query, queryAll, render, settle } from '../../testing';

// PrimeNG MegaMenu docs markup.
@Component({
    imports: [MegaMenuModule],
    template: `<p-megamenu [model]="items" />`
})
class Host {
    clicked: string[] = [];
    items: MegaMenuItem[] = [
        {
            label: 'File',
            items: [[{ label: 'Document', items: [{ label: 'New', command: () => this.clicked.push('New') }] }]]
        },
        { label: 'Search', command: () => this.clicked.push('Search') }
    ];
}

describe('MegaMenu with PrimeNG markup', () => {
    it('renders a menubar with its root items', async () => {
        const { el } = await render(Host);
        const roots = queryAll(el, '[role="menubar"] > [role="menuitem"]');
        expect(roots.map((i) => i.getAttribute('aria-label'))).toEqual(['File', 'Search']);
    });

    it('runs a root command on click', async () => {
        const { fixture, el, host } = await render(Host);
        query(queryAll(el, '[role="menubar"] > [role="menuitem"]')[1], '.p-megamenu-item-content').click();
        await settle(fixture);
        expect(host.clicked).toEqual(['Search']);
    });
});
