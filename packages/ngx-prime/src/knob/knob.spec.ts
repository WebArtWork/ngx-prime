import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { KnobModule } from '@wawjs/ngx-prime/knob';
import { key, query, render, settle } from '../../testing';

// PrimeNG Knob docs markup.
@Component({
    imports: [KnobModule, FormsModule],
    template: `<p-knob [(ngModel)]="value" />`
})
class Host {
    value = 15;
}

describe('Knob with PrimeNG markup', () => {
    it('renders a slider with the value and its range', async () => {
        const { el } = await render(Host);
        const slider = query(el, '[role="slider"]');
        expect(slider.getAttribute('aria-valuenow')).toBe('15');
        expect(slider.getAttribute('aria-valuemin')).toBe('0');
        expect(slider.getAttribute('aria-valuemax')).toBe('100');
        expect(el.textContent).toContain('15');
    });

    it('steps the value with the arrow keys', async () => {
        const { fixture, el, host } = await render(Host);
        const slider = query(el, '[role="slider"]');
        key(slider, 'ArrowUp');
        await settle(fixture);
        expect(host.value).toBe(16);
        key(slider, 'ArrowLeft');
        key(slider, 'ArrowLeft');
        await settle(fixture);
        expect(host.value).toBe(14);
    });
});
