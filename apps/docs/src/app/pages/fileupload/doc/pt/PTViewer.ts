import { AppDocPtViewer } from '@/app/shared/doc/app.docptviewer';

import { Component } from '@angular/core';
import { FileUploadModule } from '@wawjs/ngx-prime/fileupload';

@Component({
    selector: 'app-fileupload-pt-viewer',
    standalone: true,
    imports: [AppDocPtViewer, FileUploadModule],
    template: `
        <app-docptviewer [docs]="docs">
            <div class="w-full">
                <p-fileupload name="demo[]" url="/api/upload" [multiple]="true" accept="image/*" [maxFileSize]="1000000">
                    <ng-template #empty>
                        <span>Drag and drop files to here to upload.</span>
                    </ng-template>
                </p-fileupload>
            </div>
        </app-docptviewer>
    `
})
export class PTViewer {
    docs = [
        {
            data: 'FileUpload',
            key: 'FileUpload'
        }
    ];
}
