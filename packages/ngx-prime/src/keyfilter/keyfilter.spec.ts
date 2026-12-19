import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from '@wawjs/ngx-prime/inputtext';
import { KeyFilterModule } from '@wawjs/ngx-prime/keyfilter';
import { query, render } from '../../testing';

// PrimeNG KeyFilter docs markup.
@Component({
    imports: [KeyFilterModule, InputTextModule, FormsModule],
    template: `<input pInputText pKeyFilter="int" [(ngModel)]="value" />`
})
class Host {
    value: number | undefined;
}

function press(input: HTMLInputElement, key: string) {
    const event = new KeyboardEvent('keypress', { key, charCode: key.charCodeAt(0), cancelable: true, bubbles: true });
    input.dispatchEvent(event);
    return event.defaultPrevented;
}

describe('KeyFilter with PrimeNG markup', () => {
    it('lets digits through and blocks letters', async () => {
        const { el } = await render(Host);
        const input = query<HTMLInputElement>(el, 'input');
        expect(press(input, '7')).toBe(false);
        expect(press(input, '-')).toBe(false);
        expect(press(input, 'a')).toBe(true);
    });
});
