import { Component } from '@angular/core';
import type { MenuItem } from '@wawjs/ngx-prime/api';
import { SplitButtonModule } from '@wawjs/ngx-prime/splitbutton';
import { queryAll, render, settle } from '../../testing';

// PrimeNG SplitButton docs markup.
@Component({
    imports: [SplitButtonModule],
    template: `<p-splitbutton label="Save" (onClick)="clicked.push('Save')" [model]="items" />`
})
class Host {
    clicked: string[] = [];
    items: MenuItem[] = [
        { label: 'Update', command: () => this.clicked.push('Update') },
        { label: 'Delete', command: () => this.clicked.push('Delete') }
    ];
}

describe('SplitButton with PrimeNG markup', () => {
    it('runs the default action from the main button', async () => {
        const { fixture, el, host } = await render(Host);
        const [main, dropdown] = queryAll<HTMLButtonElement>(el, 'button');
        expect(main.textContent).toContain('Save');
        expect(dropdown.getAttribute('aria-haspopup')).toBe('true');
        expect(dropdown.getAttribute('aria-expanded')).toBe('false');
        main.click();
        await settle(fixture);
        expect(host.clicked).toEqual(['Save']);
    });

    it('opens the menu from the dropdown button and runs an item', async () => {
        const { fixture, el, host } = await render(Host);
        queryAll<HTMLButtonElement>(el, 'button')[1].click();
        await settle(fixture);
        const items = queryAll(document.body, '[role="menu"] [role="menuitem"]');
        expect(items.map((i) => i.getAttribute('aria-label'))).toEqual(['Update', 'Delete']);
        (items[1].querySelector('a, .p-tieredmenu-item-content') as HTMLElement).click();
        await settle(fixture);
        expect(host.clicked).toEqual(['Delete']);
    });
});
