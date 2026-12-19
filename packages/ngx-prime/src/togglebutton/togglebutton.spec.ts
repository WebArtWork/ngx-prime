import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ToggleButtonModule } from '@wawjs/ngx-prime/togglebutton';
import { key, query, render, settle } from '../../testing';

// PrimeNG ToggleButton docs markup.
@Component({
    imports: [ToggleButtonModule, FormsModule],
    template: `<p-togglebutton [(ngModel)]="checked" onLabel="On" offLabel="Off" class="w-24" />`
})
class Host {
    checked = false;
}

describe('ToggleButton with PrimeNG markup', () => {
    it('renders a pressed-state button with the off label', async () => {
        const { el } = await render(Host);
        const button = query(el, 'p-togglebutton');
        expect(button.getAttribute('role')).toBe('button');
        expect(button.getAttribute('tabindex')).toBe('0');
        expect(button.getAttribute('aria-pressed')).toBe('false');
        expect(button.textContent).toContain('Off');
    });

    it('toggles the model and the label on click', async () => {
        const { fixture, el, host } = await render(Host);
        query(el, 'p-togglebutton').click();
        await settle(fixture);
        expect(host.checked).toBe(true);
        expect(query(el, 'p-togglebutton').getAttribute('aria-pressed')).toBe('true');
        expect(query(el, 'p-togglebutton').textContent).toContain('On');
    });

    it('toggles with the Space key', async () => {
        const { fixture, el, host } = await render(Host);
        key(query(el, 'p-togglebutton'), 'Space');
        await settle(fixture);
        expect(host.checked).toBe(true);
    });
});
