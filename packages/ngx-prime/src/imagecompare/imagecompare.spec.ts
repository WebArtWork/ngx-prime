import { Component } from '@angular/core';
import { ImageCompareModule } from '@wawjs/ngx-prime/imagecompare';
import { query, queryAll, render } from '../../testing';

// PrimeNG ImageCompare docs markup.
@Component({
    imports: [ImageCompareModule],
    template: `
        <p-imagecompare class="shadow-lg rounded-2xl">
            <ng-template #left>
                <img src="/images/compare/island1.svg" alt="before" />
            </ng-template>
            <ng-template #right>
                <img src="/images/compare/island2.svg" alt="after" />
            </ng-template>
        </p-imagecompare>
    `
})
class Host {}

describe('ImageCompare with PrimeNG markup', () => {
    it('renders both images and a range slider at 50', async () => {
        const { el } = await render(Host);
        expect(queryAll(el, 'img').map((i) => i.getAttribute('alt'))).toEqual(['before', 'after']);
        expect(query<HTMLInputElement>(el, 'input[type="range"]').value).toBe('50');
    });
});
