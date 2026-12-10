import { Component } from '@angular/core';
import { OverlayBadgeModule } from '@wawjs/ngx-prime/overlaybadge';
import { AppCode } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';

@Component({
    selector: 'app-overlay-doc',
    standalone: true,
    imports: [OverlayBadgeModule, AppCode, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>A badge can be added to any element by encapsulating the content with the <i>OverlayBadge</i> component.</p>
        </app-docsectiontext>
        <div class="card flex flex-wrap justify-center gap-6">
            <p-overlaybadge value="2">
                <i class="pi pi-bell" style="font-size: 2rem"></i>
            </p-overlaybadge>
            <p-overlaybadge value="4" severity="danger">
                <i class="pi pi-calendar" style="font-size: 2rem"></i>
            </p-overlaybadge>
            <p-overlaybadge severity="danger">
                <i class="pi pi-envelope" style="font-size: 2rem"></i>
            </p-overlaybadge>
        </div>
        <app-code></app-code>
    `
})
export class OverlayDoc {}
