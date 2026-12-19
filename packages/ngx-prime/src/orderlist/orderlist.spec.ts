import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OrderListModule } from '@wawjs/ngx-prime/orderlist';
import { query, queryAll, render, settle } from '../../testing';

// PrimeNG OrderList docs markup.
@Component({
    imports: [OrderListModule, FormsModule],
    template: `
        <p-orderlist [value]="products" dataKey="id" [responsive]="true" breakpoint="575px">
            <ng-template #item let-option>
                {{ option.name }}
            </ng-template>
        </p-orderlist>
    `
})
class Host {
    products = [
        { id: '1', name: 'Bamboo Watch' },
        { id: '2', name: 'Black Watch' },
        { id: '3', name: 'Blue Band' }
    ];
}

describe('OrderList with PrimeNG markup', () => {
    it('renders the items as options of a listbox', async () => {
        const { el } = await render(Host);
        expect(query(el, '[role="listbox"]')).toBeTruthy();
        expect(queryAll(el, '[role="option"]').map((o) => o.textContent?.trim())).toEqual(['Bamboo Watch', 'Black Watch', 'Blue Band']);
    });

    it('moves the selected item down with the move down button', async () => {
        const { fixture, el, host } = await render(Host);
        queryAll(el, '[role="option"]')[0].click();
        await settle(fixture);
        const buttons = queryAll<HTMLButtonElement>(el, '.p-orderlist-controls button');
        expect(buttons.length).toBe(4);

        buttons[2].click();
        await settle(fixture);
        expect(host.products.map((p) => p.id)).toEqual(['2', '1', '3']);
    });
});
