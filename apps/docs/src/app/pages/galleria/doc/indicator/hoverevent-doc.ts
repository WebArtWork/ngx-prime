import { PhotoService } from '@/app/feature/demo-data/photoservice';
import { Component, inject, model, OnInit } from '@angular/core';

import { GalleriaModule } from '@wawjs/ngx-prime/galleria';
import { AppCode } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';

@Component({
    selector: 'app-hoverevent-doc',
    standalone: true,
    imports: [GalleriaModule, AppCode, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>Indicators can be activated on hover instead of click if <i>changeItemOnIndicatorHover</i> is added.</p>
        </app-docsectiontext>
        <div class="card">
            <p-galleria [(value)]="images" [showIndicators]="true" [showThumbnails]="false" [changeItemOnIndicatorHover]="true" [containerStyle]="{ 'max-width': '640px' }">
                <ng-template #item let-item>
                    <img [src]="item.itemImageSrc" style="width: 100%; display: block;" />
                </ng-template>
            </p-galleria>
        </div>
        <app-code></app-code>
    `
})
export class HoverEventDoc implements OnInit {
    private photoService = inject(PhotoService);

    images = model([]);

    ngOnInit() {
        this.photoService.getImages().then((images) => this.images.set(images));
    }
}
