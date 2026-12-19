import { Component } from '@angular/core';
import { SkeletonModule } from '@wawjs/ngx-prime/skeleton';
import { query, queryAll, render } from '../../testing';

// PrimeNG Skeleton docs markup.
@Component({
    imports: [SkeletonModule],
    template: `
        <p-skeleton shape="circle" size="4rem" class="mr-2" />
        <p-skeleton width="10rem" height="2rem" />
    `
})
class Host {}

describe('Skeleton with PrimeNG markup', () => {
    it('renders hidden placeholders with their size and shape', async () => {
        const { el } = await render(Host);
        const [circle, bar] = queryAll(el, 'p-skeleton');
        expect(circle.getAttribute('aria-hidden')).toBe('true');
        expect(circle.className).toContain('p-skeleton-circle');
        expect(circle.style.width).toBe('4rem');
        expect(bar.style.width).toBe('10rem');
        expect(bar.style.height).toBe('2rem');
    });
});
