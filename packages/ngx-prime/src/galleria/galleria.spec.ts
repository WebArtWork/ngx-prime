import { Component } from '@angular/core';
import { GalleriaModule } from '@wawjs/ngx-prime/galleria';
import { query, queryAll, render, settle } from '../../testing';

// PrimeNG Galleria docs markup.
@Component({
    imports: [GalleriaModule],
    template: `
        <p-galleria [(value)]="images" [containerStyle]="{ 'max-width': '640px' }" [numVisible]="3">
            <ng-template #item let-item>
                <img class="main" [src]="item.itemImageSrc" [alt]="item.alt" style="width:100%" />
            </ng-template>
            <ng-template #thumbnail let-item>
                <img class="thumb" [src]="item.thumbnailImageSrc" [alt]="item.alt" />
            </ng-template>
        </p-galleria>
    `
})
class Host {
    images = [1, 2, 3].map((i) => ({ itemImageSrc: `/item${i}.jpg`, thumbnailImageSrc: `/thumb${i}.jpg`, alt: `Image ${i}` }));
}

describe('Galleria with PrimeNG markup', () => {
    it('shows the first item and a thumbnail per item', async () => {
        const { el } = await render(Host);
        expect(query<HTMLImageElement>(el, 'img.main').getAttribute('alt')).toBe('Image 1');
        expect(queryAll(el, 'img.thumb').length).toBe(3);
    });

    it('shows the item of a clicked thumbnail', async () => {
        const { fixture, el } = await render(Host);
        queryAll(el, '.p-galleria-thumbnail-item > [tabindex]')[2].click();
        await settle(fixture);
        expect(query<HTMLImageElement>(el, 'img.main').getAttribute('alt')).toBe('Image 3');
    });
});
