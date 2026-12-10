import { Component } from '@angular/core';
import { ImageCompareModule } from '@wawjs/ngx-prime/imagecompare';
import { AppCodeModule } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';

@Component({
    selector: 'app-basic-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCodeModule, ImageCompareModule],
    template: `
        <app-docsectiontext>
            <p>Images are defined using templating with <i>left</i> and <i>right</i> templates. Use the <i>style</i> or <i>class</i> properties to define the size of the container.</p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <p-imagecompare class="shadow-lg rounded-2xl">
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
export class BasicDoc {}
