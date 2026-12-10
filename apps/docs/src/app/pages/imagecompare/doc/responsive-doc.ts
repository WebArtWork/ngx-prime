import { Component } from '@angular/core';
import { ImageCompareModule } from '@wawjs/ngx-prime/imagecompare';
import { AppCodeModule } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';

@Component({
    selector: 'app-responsive-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCodeModule, ImageCompareModule],
    template: `
        <app-docsectiontext>
            <p>Apply responsive styles to the container element to optimize display per screen size.</p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <p-imagecompare class="sm:!w-96 shadow-lg rounded-2xl">
                <ng-template #left>
                    <img src="/images/compare/island1.svg" />
                </ng-template>
                <ng-template #right>
                    <img src="/images/compare/island2.svg" />
                </ng-template>
            </p-imagecompare>
        </div>
        <app-code></app-code>
    `
})
export class ResponsiveDoc {}
