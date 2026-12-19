import { Component } from '@angular/core';
import type { MenuItem } from '@wawjs/ngx-prime/api';
import { DockModule } from '@wawjs/ngx-prime/dock';
import { query, queryAll, render } from '../../testing';

// PrimeNG Dock docs markup.
@Component({
    imports: [DockModule],
    template: `
        <p-dock [model]="items" position="bottom">
            <ng-template #item let-item>
                <img [alt]="item.label" src="/images/dock/finder.svg" width="100%" />
            </ng-template>
        </p-dock>
    `
})
class Host {
    items: MenuItem[] = [{ label: 'Finder' }, { label: 'App Store' }, { label: 'Photos' }];
}

describe('Dock with PrimeNG markup', () => {
    it('renders a menu of the items with their template', async () => {
        const { el } = await render(Host);
        const menu = query(el, '[role="menu"]');
        expect(queryAll(menu, '[role="menuitem"]').map((i) => i.getAttribute('aria-label'))).toEqual(['Finder', 'App Store', 'Photos']);
        expect(queryAll(menu, 'img').map((i) => i.getAttribute('alt'))).toEqual(['Finder', 'App Store', 'Photos']);
        expect(query(el, '.p-dock').className).toContain('p-dock-bottom');
    });
});
