import { Component } from '@angular/core';
import { ButtonModule } from '@wawjs/ngx-prime/button';
import { DialogModule } from '@wawjs/ngx-prime/dialog';
import { InputTextModule } from '@wawjs/ngx-prime/inputtext';
import { query, render, settle } from '../../testing';

// PrimeNG Dialog docs markup.
@Component({
    imports: [DialogModule, ButtonModule, InputTextModule],
    template: `
        <p-button (click)="visible = true" label="Show" />
        <p-dialog header="Edit Profile" [modal]="true" [(visible)]="visible" [style]="{ width: '25rem' }">
            <span class="p-text-secondary block mb-8">Update your information.</span>
            <label for="username">Username</label>
            <input pInputText id="username" autocomplete="off" />
            <p-button label="Cancel" severity="secondary" (click)="visible = false" />
            <p-button label="Save" (click)="visible = false" />
        </p-dialog>
    `
})
class Host {
    visible = false;
}

describe('Dialog with PrimeNG markup', () => {
    it('renders nothing until visible', async () => {
        const { el } = await render(Host);
        expect(el.querySelector('[role="dialog"]')).toBeNull();
    });

    it('opens as a labelled modal dialog with its content', async () => {
        const { fixture } = await render(Host, (h) => (h.visible = true));
        await settle(fixture);
        const dialog = query(document.body, '[role="dialog"]');
        expect(dialog.getAttribute('aria-modal')).toBe('true');
        const title = query(dialog, '.p-dialog-title');
        expect(title.textContent?.trim()).toBe('Edit Profile');
        expect(dialog.getAttribute('aria-labelledby')).toBe(title.id);
        expect(query(dialog, '#username')).toBeTruthy();
    });

    it('closes with the close button', async () => {
        const { fixture, host } = await render(Host, (h) => (h.visible = true));
        await settle(fixture);
        query(document.body, '.p-dialog-close-button').click();
        await settle(fixture);
        expect(host.visible).toBe(false);
    });

    it('closes with Escape', async () => {
        const { fixture, host } = await render(Host, (h) => (h.visible = true));
        await settle(fixture);
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true }));
        await settle(fixture);
        expect(host.visible).toBe(false);
    });
});
