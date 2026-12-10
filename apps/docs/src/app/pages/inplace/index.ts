import { AccessibilityDoc } from '@/app/pages/inplace/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/inplace/doc/basic-doc';
import { ImageDoc } from '@/app/pages/inplace/doc/image-doc';
import { ImportDoc } from '@/app/pages/inplace/doc/import-doc';
import { InputDoc } from '@/app/pages/inplace/doc/input-doc';
import { LazyDoc } from '@/app/pages/inplace/doc/lazy-doc';
import { PTComponent } from '@/app/pages/inplace/doc/pt/PTComponent';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: ` <app-doc
        docTitle="Angular Inplace Component"
        header="Inplace"
        description="Inplace provides an easy to do editing and display at the same time where clicking the output displays the actual content."
        [docs]="docs"
        [ptDocs]="ptComponent"
        [apiDocs]="['Inplace']"
        themeDocs="Inplace"
    ></app-doc>`
})
export class InplaceDemo {
    ptComponent = PTComponent;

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
            id: 'input',
            label: 'Input',
            component: InputDoc
        },
        {
            id: 'image',
            label: 'Image',
            component: ImageDoc
        },
        {
            id: 'lazy',
            label: 'Lazy',
            component: LazyDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
