import { Component } from '@angular/core';
import { DrawerModule } from '@wawjs/ngx-prime/drawer';
import { query, render, settle } from '../../testing';

// PrimeNG Drawer docs markup.
@Component({
    imports: [DrawerModule],
    template: `
        <p-drawer [(visible)]="visible" header="Drawer">
            <p id="body">Lorem ipsum dolor sit amet.</p>
        </p-drawer>
    `
})
class Host {
    visible = false;
}

describe('Drawer with PrimeNG markup', () => {
    it('renders nothing until visible', async () => {
        const { el } = await render(Host);
        expect(el.querySelector('#body')).toBeNull();
    });

    it('opens as a modal dialog with the header and content, and closes with its button', async () => {
        const { fixture, host } = await render(Host, (h) => (h.visible = true));
        await settle(fixture);
        const drawer = query(document.body, '.p-drawer');
        expect(drawer.getAttribute('role')).toBe('dialog');
        expect(drawer.getAttribute('aria-modal')).toBe('true');
        expect(drawer.textContent).toContain('Drawer');
        expect(query(drawer, '#body')).toBeTruthy();

        query(document.body, '.p-drawer-close-button button').click();
        await settle(fixture);
        expect(host.visible).toBe(false);
    });
});
