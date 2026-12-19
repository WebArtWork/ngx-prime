import { Component } from '@angular/core';
import { TagModule } from '@wawjs/ngx-prime/tag';
import { query, queryAll, render } from '../../testing';

// PrimeNG Tag docs markup.
@Component({
    imports: [TagModule],
    template: `
        <p-tag value="New" />
        <p-tag severity="success" value="Success" [rounded]="true" />
    `
})
class Host {}

describe('Tag with PrimeNG markup', () => {
    it('renders the value with severity and rounded classes', async () => {
        const { el } = await render(Host);
        const tags = queryAll(el, 'p-tag');
        expect(tags.map((t) => t.textContent?.trim())).toEqual(['New', 'Success']);
        expect(tags[1].className).toContain('p-tag-success');
        expect(tags[1].className).toContain('p-tag-rounded');
    });
});
