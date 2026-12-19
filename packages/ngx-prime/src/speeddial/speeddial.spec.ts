import { Component } from '@angular/core';
import type { MenuItem } from '@wawjs/ngx-prime/api';
import { SpeedDialModule } from '@wawjs/ngx-prime/speeddial';
import { query, queryAll, render, settle } from '../../testing';

// PrimeNG SpeedDial docs markup.
@Component({
    imports: [SpeedDialModule],
    template: `<p-speeddial [model]="items" direction="up" />`
})
class Host {
    clicked: string[] = [];
    items: MenuItem[] = [
        { label: 'Add', icon: 'pi pi-pencil', command: () => this.clicked.push('Add') },
        { label: 'Update', icon: 'pi pi-refresh', command: () => this.clicked.push('Update') }
    ];
}

describe('SpeedDial with PrimeNG markup', () => {
    it('opens its menu from the button and runs an action', async () => {
        const { fixture, el, host } = await render(Host);
        const button = query(el, 'button');
        expect(button.getAttribute('aria-haspopup')).toBe('true');
        expect(button.getAttribute('aria-expanded')).toBe('false');

        button.click();
        await settle(fixture);
        expect(button.getAttribute('aria-expanded')).toBe('true');
        const items = queryAll(el, '[role="menu"] li[role="menuitem"]');
        expect(items.length).toBe(2);

        query(items[1], 'button').click();
        await settle(fixture);
        expect(host.clicked).toEqual(['Update']);
    });
});
