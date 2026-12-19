import { Component } from '@angular/core';
import { ProgressSpinnerModule } from '@wawjs/ngx-prime/progressspinner';
import { query, render } from '../../testing';

// PrimeNG ProgressSpinner docs markup.
@Component({
    imports: [ProgressSpinnerModule],
    template: `<p-progress-spinner ariaLabel="loading" />`
})
class Host {}

describe('ProgressSpinner with PrimeNG markup', () => {
    it('renders a labelled progressbar with an svg circle', async () => {
        const { el } = await render(Host);
        const spinner = query(el, '[role="progressbar"]');
        expect(spinner.getAttribute('aria-label')).toBe('loading');
        expect(spinner.getAttribute('aria-busy')).toBe('true');
        expect(query(el, 'svg circle')).toBeTruthy();
    });
});
