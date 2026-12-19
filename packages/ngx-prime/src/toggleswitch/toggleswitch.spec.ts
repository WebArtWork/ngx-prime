import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ToggleSwitchModule } from '@wawjs/ngx-prime/toggleswitch';
import { query, render, settle } from '../../testing';

// PrimeNG ToggleSwitch docs markup.
@Component({
    imports: [ToggleSwitchModule, FormsModule],
    template: `<p-toggleswitch [(ngModel)]="checked" />`
})
class Host {
    checked = false;
}

describe('ToggleSwitch with PrimeNG markup', () => {
    it('renders a switch input and toggles the model on click', async () => {
        const { fixture, el, host } = await render(Host);
        const input = query<HTMLInputElement>(el, 'input');
        expect(input.getAttribute('role')).toBe('switch');
        expect(input.checked).toBe(false);
        input.click();
        await settle(fixture);
        expect(host.checked).toBe(true);
    });
});
