import { AppDocPtViewer } from '@/app/shared/doc/app.docptviewer';

import { Component } from '@angular/core';
import { ImageCompareModule } from '@wawjs/ngx-prime/imagecompare';

@Component({
    selector: 'app-imagecompare-pt-viewer',
    standalone: true,
    imports: [AppDocPtViewer, ImageCompareModule],
    template: `
        <app-docptviewer [docs]="docs">
            <p-imagecompare>
                <ng-template #left>
                    <img src="/images/compare/island1.svg" />
                </ng-template>
                <ng-template #right>
                    <img src="/images/compare/island2.svg" />
                </ng-template>
            </p-imagecompare>
        </app-docptviewer>
    `
})
export class PTViewer {
    docs = [
        {
            data: 'ImageCompare',
            key: 'ImageCompare'
        }
    ];
}
