import { AppDoc } from '@/app/shared/doc/app.doc';
import { AccessibilityDoc } from '@/app/pages/carousel/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/carousel/doc/basic-doc';
import { CircularDoc } from '@/app/pages/carousel/doc/circular-doc';
import { ImportDoc } from '@/app/pages/carousel/doc/import-doc';
import { PTComponent } from '@/app/pages/carousel/doc/pt/PTComponent';
import { ResponsiveDoc } from '@/app/pages/carousel/doc/responsive-doc';
import { VerticalDoc } from '@/app/pages/carousel/doc/vertical-doc';
import { Component } from '@angular/core';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: `
        <app-doc docTitle="Angular Carousel Component" header="Carousel" description="Carousel is a content slider featuring various customization options." [docs]="docs" [apiDocs]="['Carousel']" [ptDocs]="ptComponent" themeDocs="Carousel"></app-doc>
    `
})
export class CarouselDemo {
    docs = [
        {
            id: 'import',
            label: 'Import',
            component: ImportDoc
        },
        {
            id: 'basic',
            label: 'Basic',
            component: BasicDoc
        },
        {
            id: 'circular',
            label: 'Circular',
            component: CircularDoc
        },
        {
            id: 'responsive',
            label: 'Responsive',
            component: ResponsiveDoc
        },
        {
            id: 'vertical',
            label: 'Vertical',
            component: VerticalDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];

    ptComponent = PTComponent;
}
