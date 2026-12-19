import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputNumberModule } from '@wawjs/ngx-prime/inputnumber';
import { key, query, render, settle } from '../../testing';

// PrimeNG InputNumber docs markup (numerals).
@Component({
    imports: [InputNumberModule, FormsModule],
    template: `<p-inputnumber [(ngModel)]="value" inputId="integeronly" [showButtons]="true" />`
})
class Host {
    value: number | null = 42;
}

describe('InputNumber with PrimeNG markup', () => {
    it('renders a spinbutton showing the bound value', async () => {
        const { el } = await render(Host);
        const input = query<HTMLInputElement>(el, 'input');
        expect(input.id).toBe('integeronly');
        expect(input.getAttribute('role')).toBe('spinbutton');
        expect(input.getAttribute('aria-valuenow')).toBe('42');
        expect(input.value).toBe('42');
    });

    it('steps the value with the arrow keys', async () => {
        const { fixture, el, host } = await render(Host);
        const input = query<HTMLInputElement>(el, 'input');
        key(input, 'ArrowUp');
        await settle(fixture);
        expect(host.value).toBe(43);
        key(input, 'ArrowDown');
        key(input, 'ArrowDown');
        await settle(fixture);
        expect(host.value).toBe(41);
    });
});
