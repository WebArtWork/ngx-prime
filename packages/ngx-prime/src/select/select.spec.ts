import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SelectModule } from '@wawjs/ngx-prime/select';
import { query, queryAll, render, settle } from '../../testing';

// PrimeNG Select docs markup.
@Component({
    imports: [SelectModule, FormsModule],
    template: `<p-select [options]="cities" [(ngModel)]="selectedCity" optionLabel="name" placeholder="Select a City" class="w-full md:w-56" />`
})
class Host {
    cities = [
        { name: 'New York', code: 'NY' },
        { name: 'Rome', code: 'RM' },
        { name: 'London', code: 'LDN' },
        { name: 'Istanbul', code: 'IST' },
        { name: 'Paris', code: 'PRS' }
    ];
    selectedCity: { name: string; code: string } | undefined;
}

describe('Select with PrimeNG markup', () => {
    it('renders a closed combobox with the placeholder', async () => {
        const { el } = await render(Host);
        const combobox = query(el, '[role="combobox"]');
        expect(combobox.getAttribute('aria-expanded')).toBe('false');
        expect(combobox.textContent).toContain('Select a City');
    });

    it('opens on click and selects the clicked option', async () => {
        const { fixture, el, host } = await render(Host);
        query(el, '.p-select').click();
        await settle(fixture);
        const options = queryAll(document.body, '[role="option"]');
        expect(options.map((o) => o.textContent?.trim())).toEqual(['New York', 'Rome', 'London', 'Istanbul', 'Paris']);
        expect(query(el, '[role="combobox"]').getAttribute('aria-expanded')).toBe('true');

        options[1].click();
        await settle(fixture);
        expect(host.selectedCity).toEqual({ name: 'Rome', code: 'RM' });
        expect(query(el, '[role="combobox"]').textContent).toContain('Rome');
    });

    it('shows the label of a value set through ngModel', async () => {
        const { el } = await render(Host, (h) => (h.selectedCity = h.cities[2]));
        expect(query(el, '[role="combobox"]').textContent).toContain('London');
    });
});
