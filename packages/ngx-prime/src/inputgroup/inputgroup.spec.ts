import { Component } from '@angular/core';
import { InputGroupModule } from '@wawjs/ngx-prime/inputgroup';
import { InputGroupAddonModule } from '@wawjs/ngx-prime/inputgroupaddon';
import { InputTextModule } from '@wawjs/ngx-prime/inputtext';
import { query, queryAll, render } from '../../testing';

// PrimeNG InputGroup docs markup.
@Component({
    imports: [InputGroupModule, InputGroupAddonModule, InputTextModule],
    template: `
        <p-inputgroup>
            <p-inputgroup-addon>$</p-inputgroup-addon>
            <input pInputText placeholder="Price" />
            <p-inputgroup-addon>.00</p-inputgroup-addon>
        </p-inputgroup>
    `
})
class Host {}

describe('InputGroup with PrimeNG markup', () => {
    it('renders the input between its addons', async () => {
        const { el } = await render(Host);
        const group = query(el, 'p-inputgroup');
        expect(group.className).toContain('p-inputgroup');
        expect(queryAll(group, 'p-inputgroup-addon').map((a) => a.textContent?.trim())).toEqual(['$', '.00']);
        expect(query(group, 'input').getAttribute('placeholder')).toBe('Price');
    });
});
