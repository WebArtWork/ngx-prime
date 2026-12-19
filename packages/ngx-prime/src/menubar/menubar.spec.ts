import { Component } from '@angular/core';
import type { MenuItem } from '@wawjs/ngx-prime/api';
import { MenubarModule } from '@wawjs/ngx-prime/menubar';
import { key, query, queryAll, render, settle } from '../../testing';

// PrimeNG Menubar docs markup.
@Component({
    imports: [MenubarModule],
    template: `<p-menubar [model]="items" />`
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

describe('Menubar with PrimeNG markup', () => {
    it('renders a menubar with its root items', async () => {
        const { el } = await render(Host);
        const bar = query(el, '[role="menubar"]');
        const roots = queryAll(bar, ':scope > [role="menuitem"]');
        expect(roots.map((i) => i.getAttribute('aria-label'))).toEqual(['File', 'Search']);
        expect(roots[0].getAttribute('aria-haspopup')).toBe('menu');
        expect(roots[0].getAttribute('aria-expanded')).toBe('false');
    });

    it('opens a submenu on click and runs a command', async () => {
        const { fixture, el, host } = await render(Host);
        query(el, '[role="menubar"] > [role="menuitem"] .p-menubar-item-content').click();
        await settle(fixture);
        const sub = queryAll(el, '[role="menu"] [role="menuitem"]');
        expect(sub.map((i) => i.getAttribute('aria-label'))).toEqual(['New', 'Open']);

        query(sub[1], '.p-menubar-item-content').click();
        await settle(fixture);
        expect(host.clicked).toEqual(['Open']);
    });

    it('runs a root command with Enter', async () => {
        const { fixture, el, host } = await render(Host);
        const bar = query(el, '[role="menubar"]');
        bar.focus();
        bar.dispatchEvent(new FocusEvent('focus'));
        await settle(fixture);
        key(bar, 'ArrowRight');
        await settle(fixture);
        key(bar, 'Enter');
        await settle(fixture);
        expect(host.clicked).toEqual(['Search']);
    });
});
