import { Component } from '@angular/core';
import { FluidModule } from '@wawjs/ngx-prime/fluid';
import { InputTextModule } from '@wawjs/ngx-prime/inputtext';
import { query, render } from '../../testing';

// PrimeNG Fluid docs markup.
@Component({
    imports: [FluidModule, InputTextModule],
    template: `
        <input type="text" pInputText id="non-fluid" />
        <p-fluid>
            <input type="text" pInputText id="fluid" />
        </p-fluid>
    `
})
class Host {}

describe('Fluid with PrimeNG markup', () => {
    it('makes the inputs inside it fluid', async () => {
        const { el } = await render(Host);
        expect(query(el, 'p-fluid').className).toContain('p-fluid');
        expect(query(el, '#fluid').className).toContain('p-inputtext-fluid');
        expect(query(el, '#non-fluid').className).not.toContain('p-inputtext-fluid');
    });
});
