import { AppCodeModule } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ImageModule } from '@wawjs/ngx-prime/image';

@Component({
    selector: 'app-basic-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCodeModule, ImageModule, RouterModule],
    template: `
        <app-docsectiontext>
            <p>Image is used as the native <i>img</i> element and supports all properties that the native element has. For multiple image, see <a [routerLink]="['/galleria']">Galleria.</a></p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <p-image src="/images/galleria/galleria10.svg" alt="Image" width="250" />
        </div>
        <app-code></app-code>
    `
})
export class BasicDoc {}
