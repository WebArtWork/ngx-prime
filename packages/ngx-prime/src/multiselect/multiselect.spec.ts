import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MultiSelectModule } from '@wawjs/ngx-prime/multiselect';
import { query, queryAll, render, settle } from '../../testing';

// PrimeNG MultiSelect docs markup.
@Component({
    imports: [MultiSelectModule, FormsModule],
    template: `<p-multiselect [options]="cities" [(ngModel)]="selectedCities" optionLabel="name" placeholder="Select Cities" [maxSelectedLabels]="3" class="w-full md:w-80" />`
})
class Host {
    cities = [
        { name: 'New York', code: 'NY' },
        { name: 'Rome', code: 'RM' },
        { name: 'London', code: 'LDN' },
        { name: 'Istanbul', code: 'IST' },
        { name: 'Paris', code: 'PRS' }
    ];
    selectedCities: { name: string; code: string }[] | undefined;
}

describe('MultiSelect with PrimeNG markup', () => {
    it('renders a closed combobox with the placeholder', async () => {
        const { el } = await render(Host);
        const combobox = query(el, '[role="combobox"]');
        expect(combobox.getAttribute('aria-expanded')).toBe('false');
        expect(el.textContent).toContain('Select Cities');
    });

    it('adds clicked options to the bound array', async () => {
        const { fixture, el, host } = await render(Host);
        query(el, '.p-multiselect').click();
        await settle(fixture);
        const options = queryAll(document.body, '[role="option"]');
        expect(options.length).toBe(5);
        expect(query(document.body, '[role="listbox"]').getAttribute('aria-multiselectable')).toBe('true');

        options[0].click();
        options[2].click();
        await settle(fixture);
        expect(host.selectedCities?.map((c) => c.code)).toEqual(['NY', 'LDN']);
        expect(el.textContent).toContain('New York, London');
    });
});
