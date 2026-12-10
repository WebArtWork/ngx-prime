import { FontAwesomeDoc } from '@/app/pages/customicons/doc/fontawesome-doc';
import { ImageDoc } from '@/app/pages/customicons/doc/image-doc';
import { MaterialDoc } from '@/app/pages/customicons/doc/material-doc';
import { SVGDoc } from '@/app/pages/customicons/doc/svg-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: ` <app-doc title="Custom Icons - ngx-prime" header="Custom Icons" description="ngx-prime components can be used with any icon library using the templating features." [docs]="docs" docType="page"></app-doc>`
})
export class CustomIconsDemo {
    docs = [
        {
            id: 'material',
            label: 'Material',
            component: MaterialDoc
        },
        {
            id: 'fontawesome',
            label: 'Font Awesome',
            component: FontAwesomeDoc
        },
        {
            id: 'svg',
            label: 'SVG',
            component: SVGDoc
        },
        {
            id: 'image',
            label: 'Image',
            component: ImageDoc
        }
    ];
}
