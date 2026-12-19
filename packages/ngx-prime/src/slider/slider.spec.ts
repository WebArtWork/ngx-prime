import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SliderModule } from '@wawjs/ngx-prime/slider';
import { key, query, render, settle } from '../../testing';

// PrimeNG Slider docs markup.
@Component({
    imports: [SliderModule, FormsModule],
    template: `<p-slider [(ngModel)]="value" class="w-56" />`
})
class Host {
    value = 20;
}

describe('Slider with PrimeNG markup', () => {
    it('renders a handle with role slider and the value', async () => {
        const { el } = await render(Host);
        const handle = query(el, '[role="slider"]');
        expect(handle.getAttribute('aria-valuenow')).toBe('20');
        expect(handle.getAttribute('aria-valuemin')).toBe('0');
        expect(handle.getAttribute('aria-valuemax')).toBe('100');
        expect(handle.getAttribute('tabindex')).toBe('0');
    });

    it('steps the value with the arrow keys', async () => {
        const { fixture, el, host } = await render(Host);
        const handle = query(el, '[role="slider"]');
        key(handle, 'ArrowRight');
        await settle(fixture);
        expect(host.value).toBe(21);
        key(handle, 'ArrowLeft');
        key(handle, 'ArrowLeft');
        await settle(fixture);
        expect(host.value).toBe(19);
    });
});
