import { Component } from '@angular/core';
import { ScrollTopModule } from '@wawjs/ngx-prime/scrolltop';
import { query, render, settle, waitFor } from '../../testing';

// PrimeNG ScrollTop docs markup, the element target.
@Component({
    imports: [ScrollTopModule],
    template: `
        <div class="box" style="height: 200px; overflow: auto">
            <p style="height: 1000px">Long text</p>
            <p-scrolltop target="parent" [threshold]="100" icon="pi pi-arrow-up" />
        </div>
    `
})
class Host {}

describe('ScrollTop with PrimeNG markup', () => {
    it('appears after the parent scrolls past the threshold and scrolls it back', async () => {
        const { fixture, el } = await render(Host);
        const box = query<HTMLElement>(el, '.box');
        expect(box.querySelector('button')).toBeNull();

        box.scrollTop = 300;
        box.dispatchEvent(new Event('scroll'));
        await waitFor(fixture, () => !!box.querySelector('button'));
        const button = query<HTMLButtonElement>(box, 'button');
        expect(query(box, '[aria-label]').getAttribute('aria-label')).toBe('Scroll Top');
        expect(query(button, '.pi-arrow-up')).toBeTruthy();

        box.scroll = vi.fn() as unknown as typeof box.scroll;
        button.click();
        await settle(fixture);
        expect(box.scroll).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }));
    });
});
