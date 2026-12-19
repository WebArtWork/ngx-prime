import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoCompleteModule } from '@wawjs/ngx-prime/autocomplete';
import { query, queryAll, render, settle, type } from '../../testing';
import type { AutoCompleteCompleteEvent } from '@wawjs/ngx-prime/autocomplete';

// PrimeNG AutoComplete docs markup, with no typing delay so the spec does not wait.
@Component({
    imports: [AutoCompleteModule, FormsModule],
    template: `<p-autocomplete [(ngModel)]="value" [suggestions]="items" (completeMethod)="search($event)" [delay]="0" />`
})
class Host {
    items: string[] = [];
    value: string | undefined;

    search(event: AutoCompleteCompleteEvent) {
        this.items = [...Array(3).keys()].map((item) => event.query + '-' + item);
    }
}

describe('AutoComplete with PrimeNG markup', () => {
    it('renders a combobox input with autocomplete list semantics', async () => {
        const { el } = await render(Host);
        const input = query<HTMLInputElement>(el, 'input');
        expect(input.getAttribute('role')).toBe('combobox');
        expect(input.getAttribute('aria-autocomplete')).toBe('list');
        expect(input.getAttribute('aria-expanded')).toBe('false');
    });

    it('shows suggestions for typed text and selects one', async () => {
        const { fixture, el, host } = await render(Host);
        const input = query<HTMLInputElement>(el, 'input');
        type(input, 'ab');
        await new Promise((resolve) => setTimeout(resolve, 10));
        await settle(fixture);

        const options = queryAll(document.body, '[role="option"]');
        expect(options.map((o) => o.textContent?.trim())).toEqual(['ab-0', 'ab-1', 'ab-2']);

        options[1].click();
        await settle(fixture);
        expect(host.value).toBe('ab-1');
    });
});
