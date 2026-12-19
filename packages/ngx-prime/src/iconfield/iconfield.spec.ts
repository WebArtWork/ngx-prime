import { Component } from '@angular/core';
import { IconFieldModule } from '@wawjs/ngx-prime/iconfield';
import { InputIconModule } from '@wawjs/ngx-prime/inputicon';
import { InputTextModule } from '@wawjs/ngx-prime/inputtext';
import { query, render } from '../../testing';

// PrimeNG IconField docs markup.
@Component({
    imports: [IconFieldModule, InputIconModule, InputTextModule],
    template: `
        <p-iconfield>
            <p-inputicon class="pi pi-search" />
            <input type="text" pInputText placeholder="Search" />
        </p-iconfield>
    `
})
class Host {}

describe('IconField with PrimeNG markup', () => {
    it('wraps the input and the icon', async () => {
        const { el } = await render(Host);
        const field = query(el, 'p-iconfield');
        expect(field.className).toContain('p-iconfield');
        expect(query(field, 'p-inputicon').className).toContain('p-inputicon');
        expect(query(field, 'input').className).toContain('p-inputtext');
    });
});
