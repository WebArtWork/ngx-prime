import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PickListModule } from '@wawjs/ngx-prime/picklist';
import { queryAll, render, settle } from '../../testing';

// PrimeNG PickList docs markup.
@Component({
    imports: [PickListModule, FormsModule],
    template: `
        <p-picklist [source]="sourceProducts" [target]="targetProducts" [dragdrop]="true" [responsive]="true" breakpoint="1400px">
            <ng-template let-item #item>
                {{ item.name }}
            </ng-template>
        </p-picklist>
    `
})
class Host {
    sourceProducts = [
        { id: '1', name: 'Bamboo Watch' },
        { id: '2', name: 'Black Watch' },
        { id: '3', name: 'Blue Band' }
    ];
    targetProducts: { id: string; name: string }[] = [];
}

describe('PickList with PrimeNG markup', () => {
    it('renders the source items as options and labels the controls', async () => {
        const { el } = await render(Host);
        expect(queryAll(el, '[role="option"]').map((o) => o.textContent?.trim())).toEqual(['Bamboo Watch', 'Black Watch', 'Blue Band']);
        expect(queryAll(el, '.p-picklist-source-controls button').map((b) => b.getAttribute('aria-label'))).toEqual(['Move Up', 'Move Top', 'Move Down', 'Move Bottom']);
    });

    it('moves the selected item to the target', async () => {
        const { fixture, el, host } = await render(Host);
        queryAll(queryAll(el, '[role="listbox"]')[0], '[role="option"]')[1].click();
        await settle(fixture);
        queryAll<HTMLButtonElement>(el, '.p-picklist-transfer-controls button')[0].click();
        await settle(fixture);

        expect(host.sourceProducts.map((p) => p.id)).toEqual(['1', '3']);
        expect(host.targetProducts.map((p) => p.id)).toEqual(['2']);
        expect(queryAll(el, '[role="option"]').length).toBe(3);
    });
});
