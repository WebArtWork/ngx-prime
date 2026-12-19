import { Component } from '@angular/core';
import { PaginatorModule, type PaginatorState } from '@wawjs/ngx-prime/paginator';
import { query, queryAll, render, settle } from '../../testing';

// PrimeNG Paginator docs markup.
@Component({
    imports: [PaginatorModule],
    template: `<p-paginator (onPageChange)="onPageChange($event)" [first]="first" [rows]="rows" [totalRecords]="120" [rowsPerPageOptions]="[10, 20, 30]" />`
})
class Host {
    first = 0;
    rows = 10;

    onPageChange(event: PaginatorState) {
        this.first = event.first ?? 0;
        this.rows = event.rows ?? 10;
    }
}

describe('Paginator with PrimeNG markup', () => {
    it('renders page links with the current page marked', async () => {
        const { el } = await render(Host);
        const pages = queryAll(el, '.p-paginator-page');
        expect(pages.map((p) => p.textContent?.trim())).toEqual(['1', '2', '3', '4', '5']);
        expect(pages[0].getAttribute('aria-current')).toBe('page');
        expect(query<HTMLButtonElement>(el, '.p-paginator-first').disabled).toBe(true);
    });

    it('moves to the clicked page and to the next page', async () => {
        const { fixture, el, host } = await render(Host);
        queryAll(el, '.p-paginator-page')[2].click();
        await settle(fixture);
        expect(host.first).toBe(20);

        query(el, '.p-paginator-next').click();
        await settle(fixture);
        expect(host.first).toBe(30);
    });
});
