import { AppCode } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { PhotoService } from '@/app/feature/demo-data/photoservice';

import { Component, inject, model, OnInit } from '@angular/core';
import { GalleriaModule } from '@wawjs/ngx-prime/galleria';

@Component({
    selector: 'app-click-event-doc',
    standalone: true,
    imports: [GalleriaModule, AppCode, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>Indicators are displayed at the bottom by enabling <i>showIndicators</i> property and interacted with the click event by default.</p>
        </app-docsectiontext>
        <div class="card">
            <p-galleria [(value)]="images" [showIndicators]="true" [showThumbnails]="false" [containerStyle]="{ 'max-width': '640px' }">
                <ng-template #item let-item>
                    <img [src]="item.itemImageSrc" style="width: 100%; display: block;" />
                </ng-template>
            </p-galleria>
        </div>
        <app-code></app-code>
    `
})
export class ClickEventDoc implements OnInit {
    images = model([]);

    private photoService = inject(PhotoService);

    ngOnInit() {
        this.photoService.getImages().then((images) => this.images.set(images));
    }
}
