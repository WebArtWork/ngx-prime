import { Component } from '@angular/core';
import { ImageModule } from '@wawjs/ngx-prime/image';
import { query, render, settle } from '../../testing';

// PrimeNG Image docs markup (with preview).
@Component({
    imports: [ImageModule],
    template: `<p-image src="/images/galleria/galleria10.svg" alt="Image" width="250" [preview]="true" />`
})
class Host {}

describe('Image with PrimeNG markup', () => {
    it('renders the image and opens a preview dialog', async () => {
        const { fixture, el } = await render(Host);
        const img = query<HTMLImageElement>(el, 'img');
        expect(img.getAttribute('alt')).toBe('Image');
        expect(img.getAttribute('width')).toBe('250');

        query(el, '.p-image-preview-mask').click();
        await settle(fixture);
        const dialog = query(document.body, '[role="dialog"]');
        expect(dialog.getAttribute('aria-modal')).toBe('true');
        expect(query(dialog, 'img').getAttribute('src')).toBe('/images/galleria/galleria10.svg');
    });
});
