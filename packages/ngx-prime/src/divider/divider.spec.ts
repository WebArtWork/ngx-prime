import { Component } from '@angular/core';
import { DividerModule } from '@wawjs/ngx-prime/divider';
import { query, queryAll, render } from '../../testing';

// PrimeNG Divider docs markup.
@Component({
    imports: [DividerModule],
    template: `
        <p>First</p>
        <p-divider />
        <p-divider layout="vertical" class="v" />
        <p-divider align="center"><b>OR</b></p-divider>
    `
})
class Host {}

describe('Divider with PrimeNG markup', () => {
    it('renders separators with their orientation and content', async () => {
        const { el } = await render(Host);
        const dividers = queryAll(el, 'p-divider');
        expect(dividers.map((d) => d.getAttribute('role'))).toEqual(['separator', 'separator', 'separator']);
        expect(dividers[0].getAttribute('aria-orientation')).toBe('horizontal');
        expect(dividers[1].getAttribute('aria-orientation')).toBe('vertical');
        expect(dividers[2].textContent?.trim()).toBe('OR');
    });
});
