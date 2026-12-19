import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PasswordModule } from '@wawjs/ngx-prime/password';
import { query, render, settle, type } from '../../testing';

// PrimeNG Password docs markup.
@Component({
    imports: [PasswordModule, FormsModule],
    template: `<p-password [(ngModel)]="value" [feedback]="false" [toggleMask]="true" autocomplete="off" />`
})
class Host {
    value: string | undefined;
}

describe('Password with PrimeNG markup', () => {
    it('renders a password input that writes the model', async () => {
        const { fixture, el, host } = await render(Host);
        const input = query<HTMLInputElement>(el, 'input');
        expect(input.type).toBe('password');
        type(input, 'secret');
        await settle(fixture);
        expect(host.value).toBe('secret');
    });

    it('shows the text with the toggle mask icon', async () => {
        const { fixture, el } = await render(Host);
        const toggle = query(el, '[data-pc-section="maskicon"], .p-password-toggle-mask-icon');
        toggle.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        await settle(fixture);
        expect(query<HTMLInputElement>(el, 'input').type).toBe('text');
    });
});
