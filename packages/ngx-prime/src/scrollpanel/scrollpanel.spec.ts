import { Component } from '@angular/core';
import { ScrollPanelModule } from '@wawjs/ngx-prime/scrollpanel';
import { query, render } from '../../testing';

// PrimeNG ScrollPanel docs markup.
@Component({
    imports: [ScrollPanelModule],
    template: `
        <p-scrollpanel [style]="{ width: '100%', height: '150px' }">
            <p id="body">Lorem ipsum dolor sit amet.</p>
        </p-scrollpanel>
    `
})
class Host {}

describe('ScrollPanel with PrimeNG markup', () => {
    it('wraps the content and renders scrollbars that keyboard users can reach', async () => {
        const { el } = await render(Host);
        expect(query(el, '.p-scrollpanel-content #body')).toBeTruthy();
        const bar = query(el, '.p-scrollpanel-bar-y');
        expect(bar.getAttribute('role')).toBe('scrollbar');
        expect(bar.getAttribute('aria-orientation')).toBe('vertical');
        expect(bar.getAttribute('tabindex')).toBe('0');
    });
});
