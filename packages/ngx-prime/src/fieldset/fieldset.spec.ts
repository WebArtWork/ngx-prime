import { Component } from '@angular/core';
import { FieldsetModule } from '@wawjs/ngx-prime/fieldset';
import { query, render, settle } from '../../testing';

// PrimeNG Fieldset docs markup (basic and toggleable).
@Component({
    imports: [FieldsetModule],
    template: `
        <p-fieldset legend="Header" [toggleable]="true">
            <p id="body" class="m-0">Lorem ipsum dolor sit amet.</p>
        </p-fieldset>
    `
})
class Host {}

describe('Fieldset with PrimeNG markup', () => {
    it('renders a fieldset with its legend and content', async () => {
        const { el } = await render(Host);
        expect(query(el, 'fieldset legend').textContent).toContain('Header');
        expect(query(el, '#body')).toBeTruthy();
    });

    it('toggles the content from the legend button', async () => {
        const { fixture, el } = await render(Host);
        const toggle = query(el, 'legend button');
        expect(toggle.getAttribute('aria-expanded')).toBe('true');
        toggle.click();
        await settle(fixture);
        expect(toggle.getAttribute('aria-expanded')).toBe('false');
    });
});
