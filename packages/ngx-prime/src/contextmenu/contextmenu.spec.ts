import { Component } from '@angular/core';
import type { MenuItem } from '@wawjs/ngx-prime/api';
import { ContextMenuModule } from '@wawjs/ngx-prime/contextmenu';
import { query, queryAll, render, settle } from '../../testing';

// PrimeNG ContextMenu docs markup.
@Component({
    imports: [ContextMenuModule],
    template: `
        <img #img src="/images/demo/nature/nature2.svg" alt="Logo" aria-haspopup="true" />
        <p-contextmenu [target]="img" [model]="items" />
    `
})
class Host {
    clicked: string[] = [];
    items: MenuItem[] = [
        { label: 'Copy', command: () => this.clicked.push('Copy') },
        { label: 'Rename', command: () => this.clicked.push('Rename') }
    ];
}

describe('ContextMenu with PrimeNG markup', () => {
    it('opens on a right click of the target and runs a command', async () => {
        const { fixture, el, host } = await render(Host);
        expect(document.querySelector('[role="menu"]')).toBeNull();

        query(el, 'img').dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 10, clientY: 10 }));
        await settle(fixture);
        const items = queryAll(document.body, '[role="menu"] [role="menuitem"]');
        expect(items.map((i) => i.getAttribute('aria-label'))).toEqual(['Copy', 'Rename']);

        query(items[1], '.p-contextmenu-item-content').click();
        await settle(fixture);
        expect(host.clicked).toEqual(['Rename']);
    });
});
