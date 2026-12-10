import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RatingModule } from '@wawjs/ngx-prime/rating';
import { AppCode } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';

@Component({
    selector: 'app-template-doc',
    standalone: true,
    imports: [FormsModule, RatingModule, AppCode, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>Templating allows customizing the content where the icon instance is available as the implicit variable.</p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <p-rating [(ngModel)]="value">
                <ng-template #onicon>
                    <img src="/images/demo/rating/custom-icon-active.svg" height="24" width="24" />
                </ng-template>
                <ng-template #officon>
                    <img src="/images/demo/rating/custom-icon.svg" height="24" width="24" />
                </ng-template>
            </p-rating>
        </div>
        <app-code></app-code>
    `
})
export class TemplateDoc {
    value!: number;
}
