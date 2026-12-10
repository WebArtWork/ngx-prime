import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    selector: 'app-template-update',
    standalone: true,
    imports: [AppDoc],
    templateUrl: './templateupdatedemo.component.html'
})
export class TemplateUpdateDemoComponent {
    docs = [];
}
