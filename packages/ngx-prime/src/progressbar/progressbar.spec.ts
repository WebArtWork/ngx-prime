import { Component } from '@angular/core';
import { ProgressBarModule } from '@wawjs/ngx-prime/progressbar';
import { query, queryAll, render } from '../../testing';

// PrimeNG ProgressBar docs markup.
@Component({
    imports: [ProgressBarModule],
    template: `
        <p-progressbar [value]="50" />
        <p-progressbar mode="indeterminate" class="busy" />
    `
})
class Host {}

describe('ProgressBar with PrimeNG markup', () => {
    it('renders a progressbar with its value and label', async () => {
        const { el } = await render(Host);
        const bar = queryAll(el, '[role="progressbar"]')[0];
        expect(bar.getAttribute('aria-valuenow')).toBe('50');
        expect(bar.getAttribute('aria-valuemin')).toBe('0');
        expect(bar.getAttribute('aria-valuemax')).toBe('100');
        expect(bar.textContent).toContain('50%');
    });

    it('renders an indeterminate bar', async () => {
        const { el } = await render(Host);
        expect(query(el, 'p-progressbar.busy').className).toContain('p-progressbar-indeterminate');
    });
});
