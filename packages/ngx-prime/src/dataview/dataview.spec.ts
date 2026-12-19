import { Component } from '@angular/core';
import { DataViewModule } from '@wawjs/ngx-prime/dataview';
import { query, queryAll, render, settle } from '../../testing';

// PrimeNG DataView docs markup (list and pagination).
@Component({
    imports: [DataViewModule],
    template: `
        <p-dataview #dv [value]="products" [rows]="2" [paginator]="true">
            <ng-template #list let-items>
                @for (item of items; track item.id) {
                    <div class="item">{{ item.name }}</div>
                }
            </ng-template>
        </p-dataview>
    `
})
class Host {
    products = [
        { id: 1, name: 'Bamboo Watch' },
        { id: 2, name: 'Black Watch' },
        { id: 3, name: 'Blue Band' }
    ];
}

describe('DataView with PrimeNG markup', () => {
    it('renders the list template page by page', async () => {
        const { fixture, el } = await render(Host);
        expect(queryAll(el, '.item').map((i) => i.textContent)).toEqual(['Bamboo Watch', 'Black Watch']);

        query(el, '.p-paginator-next').click();
        await settle(fixture);
        expect(queryAll(el, '.item').map((i) => i.textContent)).toEqual(['Blue Band']);
    });
});
