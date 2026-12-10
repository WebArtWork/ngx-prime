import { Component } from '@angular/core';
import { ImageModule } from '@wawjs/ngx-prime/image';
import { AppCodeModule } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';

@Component({
    selector: 'app-previewimagesource-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCodeModule, ImageModule],
    template: `
        <app-docsectiontext>
            <p>In case that you want to show different image on preview, you can set <i>previewImageSrc</i> attribute. It could come handy when wanted to use smaller image version at first and bigger one on preview.</p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <p-image src="/images/galleria/galleria11.svg" previewImageSrc="/images/galleria/galleria11.svg" alt="Image" width="250" [preview]="true" />
        </div>
        <app-code></app-code>
    `
})
export class PreviewImageSourceDoc {}
