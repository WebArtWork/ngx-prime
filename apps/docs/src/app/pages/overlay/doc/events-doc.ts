import { AppCode } from '@/app/shared/doc/app.code';
import { Component } from '@angular/core';

@Component({
    selector: 'app-events-doc',
    standalone: true,
    imports: [AppCode],
    template: ` <section class="py-6">
        <app-code [hideToggleCode]="true"></app-code>
    </section>`
})
export class EventsDoc {}
