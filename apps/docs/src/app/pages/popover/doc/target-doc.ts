import { Component } from '@angular/core';
import { PopoverModule } from '@wawjs/ngx-prime/popover';
import { ButtonModule } from '@wawjs/ngx-prime/button';
import { AppCode } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';

@Component({
    selector: 'app-target-doc',
    standalone: true,
    imports: [PopoverModule, ButtonModule, AppCode, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>
                <i>show</i> method takes two parameters, first one is the event and it is mandatory. By default the target component to align the overlay is the event target, if you'd like to align it to another element, provide it as the second
                parameter <i>target</i>.
            </p>
        </app-docsectiontext>
        <div class="card flex flex-col items-center gap-4">
            <p-button (click)="op.show($event, targetEl)" icon="pi pi-image" label="Show"></p-button>
            <div #targetEl class="mt-8 w-40 h-20 border border-surface rounded-border flex items-center justify-center">
                <span>Target Element</span>
            </div>
            <p-popover #op>
                <img src="/images/demo/product/bamboo-watch.svg" alt="product" />
            </p-popover>
        </div>
        <app-code></app-code>
    `
})
export class TargetDoc {}
