import { Component } from '@angular/core';
import { ScrollerModule } from '@wawjs/ngx-prime/scroller';
import { queryAll, render, waitFor } from '../../testing';

// PrimeNG VirtualScroller docs markup.
@Component({
    imports: [ScrollerModule],
    template: `
        <p-virtualscroller [items]="items" [itemSize]="50" scrollHeight="200px" [style]="{ width: '200px', height: '200px' }">
            <ng-template #item let-item>
                <div class="row" style="height: 50px;">{{ item }}</div>
            </ng-template>
        </p-virtualscroller>
    `
})
class Host {
    items = Array.from({ length: 1000 }, (_, i) => 'Item #' + i);
}

describe('VirtualScroller with PrimeNG markup', () => {
    it('renders only a window of a long list', async () => {
        // jsdom has no layout: give the viewport its 200px so the scroller can size its window.
        vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(200);
        vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(200);
        vi.spyOn(HTMLElement.prototype, 'offsetParent', 'get').mockReturnValue(document.body);
        const { fixture, el } = await render(Host);
        // The scroller sizes its window in a timeout after the first render.
        await waitFor(fixture, () => el.querySelectorAll('.row').length > 0);
        const rows = queryAll(el, '.row');
        expect(rows.length).toBeGreaterThan(0);
        expect(rows.length).toBeLessThan(100);
        expect(rows[0].textContent?.trim()).toBe('Item #0');
        vi.restoreAllMocks();
    });
});
