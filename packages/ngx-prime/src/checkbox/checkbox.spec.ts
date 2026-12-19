import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CheckboxModule } from '@wawjs/ngx-prime/checkbox';
import { query, render, settle } from '../../testing';

// PrimeNG Checkbox docs markup (binary).
@Component({
    imports: [CheckboxModule, FormsModule],
    template: `<p-checkbox [(ngModel)]="checked" [binary]="true" inputId="accept" />`
})
class Host {
    checked: boolean | null = null;
}

describe('Checkbox with PrimeNG markup', () => {
    it('renders a native checkbox input with the inputId', async () => {
        const { el } = await render(Host);
        const input = query<HTMLInputElement>(el, 'input');
        expect(input.type).toBe('checkbox');
        expect(input.id).toBe('accept');
        expect(input.checked).toBe(false);
    });

    it('toggles the bound value on click', async () => {
        const { fixture, el, host } = await render(Host);
        query<HTMLInputElement>(el, 'input').click();
        await settle(fixture);
        expect(host.checked).toBe(true);
        expect(query<HTMLInputElement>(el, 'input').checked).toBe(true);
    });

    it('shows a value set through ngModel', async () => {
        const { el } = await render(Host, (h) => (h.checked = true));
        expect(query<HTMLInputElement>(el, 'input').checked).toBe(true);
    });
});
