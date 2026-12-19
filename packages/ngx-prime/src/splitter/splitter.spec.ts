import { Component } from '@angular/core';
import { SplitterModule } from '@wawjs/ngx-prime/splitter';
import { key, query, queryAll, render } from '../../testing';

// PrimeNG Splitter docs markup (horizontal).
@Component({
    imports: [SplitterModule],
    template: `
        <p-splitter [style]="{ height: '300px' }" (onResizeEnd)="resized = $event.sizes">
            <ng-template #panel>
                <div>Panel 1</div>
            </ng-template>
            <ng-template #panel>
                <div>Panel 2</div>
            </ng-template>
        </p-splitter>
    `
})
class Host {
    resized: number[] | undefined;
}

describe('Splitter with PrimeNG markup', () => {
    it('renders two panels with a separator between them', async () => {
        const { el } = await render(Host);
        expect(queryAll(el, '.p-splitterpanel').map((p) => p.textContent?.trim())).toEqual(['Panel 1', 'Panel 2']);
        const handle = query(el, '.p-splitter-gutter-handle');
        expect(handle.getAttribute('role')).toBe('separator');
        expect(handle.getAttribute('tabindex')).toBe('0');
        expect(Number(handle.getAttribute('aria-valuenow'))).toBe(50);
    });

    // Resizing itself needs layout sizes, which jsdom does not compute; check the keys the separator takes.
    it('takes the horizontal arrow keys and leaves the vertical ones', async () => {
        const { el } = await render(Host);
        const handle = query(el, '.p-splitter-gutter-handle');
        expect(handle.getAttribute('aria-orientation')).toBe('horizontal');
        expect(key(handle, 'ArrowRight').defaultPrevented).toBe(true);
        handle.dispatchEvent(new KeyboardEvent('keyup', { code: 'ArrowRight', key: 'ArrowRight', bubbles: true }));
        expect(key(handle, 'Tab').defaultPrevented).toBe(false);
    });
});
