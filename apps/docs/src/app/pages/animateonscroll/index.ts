import { AccessibilityDoc } from '@/app/pages/animateonscroll/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/animateonscroll/doc/basic-doc';
import { ImportDoc } from '@/app/pages/animateonscroll/doc/import-doc';
import { AppDoc } from '@/app/shared/doc/app.doc';
import { AppDocService } from '@/app/shared/doc/app.doc.service';
import { Component } from '@angular/core';

@Component({
    template: ` <app-doc
        docTitle="Angular Animate On Scroll Directive"
        header="AnimateOnScroll"
        description="AnimateOnScroll is used to apply animations to elements when entering or leaving the viewport during scrolling."
        [docs]="docs"
        [apiDocs]="['AnimateOnScroll']"
    ></app-doc>`,
    standalone: true,
    imports: [AppDoc],
    providers: [AppDocService]
})
export class AnimateOnScrollDemo {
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
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
