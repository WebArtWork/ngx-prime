import { AppDocPtViewer } from '@/app/shared/doc/app.docptviewer';

import { Component } from '@angular/core';
import { DockModule } from '@wawjs/ngx-prime/dock';
import { TooltipModule } from '@wawjs/ngx-prime/tooltip';

@Component({
    selector: 'app-dock-pt-viewer',
    standalone: true,
    imports: [AppDocPtViewer, DockModule, TooltipModule],
    template: `
        <app-docptviewer [docs]="docs">
            <div class="relative w-full">
                <p-dock [model]="items">
                    <ng-template #item let-item>
                        <img [pTooltip]="item.label" tooltipPosition="top" [alt]="item.label" [src]="item.icon" style="width: 100%" />
                    </ng-template>
                </p-dock>
            </div>
        </app-docptviewer>
    `
})
export class PTViewer {
    items = [
        {
            label: 'Finder',
            icon: '/images/dock/finder.svg'
        },
        {
            label: 'App Store',
            icon: '/images/dock/appstore.svg'
        },
        {
            label: 'Photos',
            icon: '/images/dock/photos.svg'
        },
        {
            label: 'Trash',
            icon: '/images/dock/trash.svg'
        }
    ];

    docs = [
        {
            data: 'Dock',
            key: 'Dock'
        }
    ];
}
