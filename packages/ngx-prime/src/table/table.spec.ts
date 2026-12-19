import { Component } from '@angular/core';
import { TableModule } from '@wawjs/ngx-prime/table';
import { query, queryAll, render, settle } from '../../testing';

// PrimeNG Table docs markup (basic and sort).
@Component({
    imports: [TableModule],
    template: `
        <p-table [value]="products" [tableStyle]="{ 'min-width': '50rem' }">
            <ng-template #header>
                <tr>
                    <th pSortableColumn="code">Code <p-sortIcon field="code" /></th>
                    <th>Name</th>
                    <th pSortableColumn="quantity">Quantity <p-sortIcon field="quantity" /></th>
                </tr>
            </ng-template>
            <ng-template #body let-product>
                <tr>
                    <td>{{ product.code }}</td>
                    <td>{{ product.name }}</td>
                    <td>{{ product.quantity }}</td>
                </tr>
            </ng-template>
        </p-table>
    `
})
class Host {
    products = [
        { code: 'b2', name: 'Black Watch', quantity: 61 },
        { code: 'a1', name: 'Bamboo Watch', quantity: 24 },
        { code: 'c3', name: 'Blue Band', quantity: 2 }
    ];
}

const names = (el: HTMLElement) => queryAll(el, 'tbody tr').map((row) => row.children[1].textContent?.trim());

describe('Table with PrimeNG markup', () => {
    it('renders a table with the header and one row per item', async () => {
        const { el } = await render(Host);
        expect(query(el, 'table')).toBeTruthy();
        expect(queryAll(el, 'thead th').map((th) => th.textContent?.trim())).toEqual(['Code', 'Name', 'Quantity']);
        expect(names(el)).toEqual(['Black Watch', 'Bamboo Watch', 'Blue Band']);
    });

    it('sorts by a sortable column and announces the order', async () => {
        const { fixture, el } = await render(Host);
        const [codeHeader, , quantityHeader] = queryAll(el, 'thead th');
        expect(codeHeader.getAttribute('aria-sort')).toBe('none');

        codeHeader.click();
        await settle(fixture);
        expect(names(el)).toEqual(['Bamboo Watch', 'Black Watch', 'Blue Band']);
        expect(codeHeader.getAttribute('aria-sort')).toBe('ascending');

        codeHeader.click();
        await settle(fixture);
        expect(names(el)).toEqual(['Blue Band', 'Black Watch', 'Bamboo Watch']);
        expect(codeHeader.getAttribute('aria-sort')).toBe('descending');

        quantityHeader.click();
        await settle(fixture);
        expect(names(el)).toEqual(['Blue Band', 'Bamboo Watch', 'Black Watch']);
    });
});
