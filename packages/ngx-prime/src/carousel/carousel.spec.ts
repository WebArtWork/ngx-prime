import { Component } from '@angular/core';
import { CarouselModule } from '@wawjs/ngx-prime/carousel';
import { query, queryAll, render, settle } from '../../testing';

// PrimeNG Carousel docs markup.
@Component({
    imports: [CarouselModule],
    template: `
        <p-carousel [value]="products" [numVisible]="2" [numScroll]="1" [circular]="false">
            <ng-template let-product #item>
                <div class="product">{{ product.name }}</div>
            </ng-template>
        </p-carousel>
    `
})
class Host {
    products = [{ name: 'Bamboo Watch' }, { name: 'Black Watch' }, { name: 'Blue Band' }];
}

describe('Carousel with PrimeNG markup', () => {
    it('renders every item and marks the visible ones', async () => {
        const { el } = await render(Host);
        const items = queryAll(el, '.p-carousel-item');
        expect(items.map((i) => i.textContent?.trim())).toEqual(['Bamboo Watch', 'Black Watch', 'Blue Band']);
        expect(items.map((i) => i.getAttribute('aria-hidden'))).toEqual(['false', 'false', 'true']);
        expect(query(el, '.p-carousel').getAttribute('role')).toBe('region');
    });

    it('scrolls with the next and previous buttons', async () => {
        const { fixture, el } = await render(Host);
        const prev = query<HTMLButtonElement>(el, '.p-carousel-prev-button button, button.p-carousel-prev-button');
        expect(prev.disabled).toBe(true);

        query(el, '.p-carousel-next-button button, button.p-carousel-next-button').click();
        await settle(fixture);
        expect(queryAll(el, '.p-carousel-item').map((i) => i.getAttribute('aria-hidden'))).toEqual(['true', 'false', 'false']);
        expect(query<HTMLButtonElement>(el, '.p-carousel-next-button button, button.p-carousel-next-button').disabled).toBe(true);
    });
});
