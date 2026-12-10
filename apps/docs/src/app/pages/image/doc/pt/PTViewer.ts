import { AppDocPtViewer } from '@/app/shared/doc/app.docptviewer';

import { Component } from '@angular/core';
import { ImageModule } from '@wawjs/ngx-prime/image';

@Component({
    selector: 'app-image-pt-viewer',
    standalone: true,
    imports: [AppDocPtViewer, ImageModule],
    template: `
        <app-docptviewer [docs]="docs">
            <p-image src="/images/galleria/galleria1.svg" alt="Image" width="250" [preview]="true"></p-image>
        </app-docptviewer>
    `
})
export class PTViewer {
    docs = [
        {
            data: 'Image',
            key: 'Image'
        }
    ];
}
