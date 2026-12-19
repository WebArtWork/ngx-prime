import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SelectButtonModule } from '@wawjs/ngx-prime/selectbutton';
import { queryAll, render, settle } from '../../testing';

// PrimeNG SelectButton docs markup.
@Component({
    imports: [SelectButtonModule, FormsModule],
    template: `<p-selectbutton [options]="stateOptions" [(ngModel)]="value" optionLabel="label" optionValue="value" aria-labelledby="basic" />`
})
class Host {
    stateOptions = [
        { label: 'One-Way', value: 'one-way' },
        { label: 'Return', value: 'return' }
    ];
    value = 'one-way';
}

describe('SelectButton with PrimeNG markup', () => {
    it('renders one pressed-state button per option', async () => {
        const { el } = await render(Host);
        const buttons = queryAll(el, 'p-togglebutton');
        expect(buttons.map((b) => b.textContent?.trim())).toEqual(['One-Way', 'Return']);
        expect(buttons.map((b) => b.getAttribute('aria-pressed'))).toEqual(['true', 'false']);
    });

    it('selects an option on click', async () => {
        const { fixture, el, host } = await render(Host);
        queryAll(el, 'p-togglebutton')[1].click();
        await settle(fixture);
        expect(host.value).toBe('return');
    });
});
