import { Component } from '@angular/core';
import { ChipModule } from '@wawjs/ngx-prime/chip';
import { query, queryAll, render, settle } from '../../testing';

// PrimeNG Chip docs markup.
@Component({
    imports: [ChipModule],
    template: `
        <p-chip label="Action" />
        <p-chip label="Thriller" [removable]="true" (onRemove)="removed = true" />
    `
})
class Host {
    removed = false;
}

describe('Chip with PrimeNG markup', () => {
    it('renders labels and removes a removable chip', async () => {
        const { fixture, el, host } = await render(Host);
        expect(queryAll(el, '.p-chip-label').map((l) => l.textContent?.trim())).toEqual(['Action', 'Thriller']);
        const remove = query(el, '.p-chip-remove-icon');
        expect(remove.getAttribute('tabindex')).toBe('0');
        remove.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        await settle(fixture);
        expect(host.removed).toBe(true);
        // Like PrimeNG, a removed chip stays in the DOM and is hidden.
        expect(queryAll<HTMLElement>(el, 'p-chip').map((c) => c.style.display)).toEqual(['', 'none']);
    });
});
