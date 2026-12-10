import { AccessibilityDoc } from '@/app/pages/splitter/doc/accessibility-doc';
import { HorizontalDoc } from '@/app/pages/splitter/doc/horizontal-doc';
import { ImportDoc } from '@/app/pages/splitter/doc/import-doc';
import { NestedDoc } from '@/app/pages/splitter/doc/nested-doc';
import { SizeDoc } from '@/app/pages/splitter/doc/size-doc';
import { VerticalDoc } from '@/app/pages/splitter/doc/vertical-doc';
import { PTComponent } from '@/app/pages/splitter/doc/pt/PTComponent';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    template: `<app-doc docTitle="Angular Splitter Component" header="Splitter" description="Splitter is utilized to separate and resize panels." [docs]="docs" [apiDocs]="['Splitter']" [ptDocs]="ptComponent" themeDocs="splitter"></app-doc>`,
    standalone: true,
    imports: [AppDoc]
})
export class SplitterDemo {
    ptComponent = PTComponent;
    docs = [
        {
            id: 'import',
            label: 'Import',
            component: ImportDoc
        },
        {
            id: 'horizontal',
            label: 'Horizontal',
            component: HorizontalDoc
        },
        {
            id: 'size',
            label: 'Size',
            component: SizeDoc
        },
        {
            id: 'vertical',
            label: 'Vertical',
            component: VerticalDoc
        },
        {
            id: 'nested',
            label: 'Nested',
            component: NestedDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
