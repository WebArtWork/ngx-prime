import { Component } from '@angular/core';
import { AppCode } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { ChipModule } from '@wawjs/ngx-prime/chip';

@Component({
    selector: 'app-image-doc',
    standalone: true,
    imports: [AppCode, AppDocSectionText, ChipModule],
    template: `
        <app-docsectiontext>
            <p>The <i>image</i> property is used to display an image like an avatar.</p>
        </app-docsectiontext>
        <div class="card flex items-center gap-2 flex-wrap">
            <p-chip label="Amy Elsner" image="/images/demo/avatar/amyelsner.svg" alt="Avatar image" />
            <p-chip label="Asiya Javayant" image="/images/demo/avatar/asiyajavayant.svg" alt="Avatar image" />
            <p-chip label="Onyama Limba" image="/images/demo/avatar/onyamalimba.svg" alt="Avatar image" />
            <p-chip label="Xuxue Feng" image="/images/demo/avatar/xuxuefeng.svg" alt="Avatar image" [removable]="true" />
        </div>
        <app-code></app-code>
    `
})
export class ImageDoc {}
