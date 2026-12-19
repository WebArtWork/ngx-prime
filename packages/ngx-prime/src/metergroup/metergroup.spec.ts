import { Component } from '@angular/core';
import { MeterGroupModule } from '@wawjs/ngx-prime/metergroup';
import { query, queryAll, render } from '../../testing';

// PrimeNG MeterGroup docs markup.
@Component({
    imports: [MeterGroupModule],
    template: `<p-metergroup [value]="value" />`
})
class Host {
    value = [{ label: 'Space used', value: 15, color: 'var(--p-primary-color)' }];
}

describe('MeterGroup with PrimeNG markup', () => {
    it('renders a meter per value and a label list', async () => {
        const { el } = await render(Host);
        const meter = query(el, '[role="meter"]');
        expect(meter.getAttribute('aria-valuenow')).toBe('15');
        expect(meter.getAttribute('aria-valuemax')).toBe('100');
        expect(queryAll(el, '.p-metergroup-meter').length).toBe(1);
        expect(el.textContent).toContain('Space used');
        expect(el.textContent).toContain('15%');
    });
});
