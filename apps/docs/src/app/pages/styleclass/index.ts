import { AnimationDoc } from '@/app/pages/styleclass/doc/animation-doc';
import { HideOnResizeDoc } from '@/app/pages/styleclass/doc/hideonresize-doc';
import { ImportDoc } from '@/app/pages/styleclass/doc/import-doc';
import { ToggleClassDoc } from '@/app/pages/styleclass/doc/toggleclass-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    template: `<app-doc
        docTitle="Angular StyleClass Component"
        header="StyleClass"
        description="StyleClass manages css classes declaratively to during enter/leave animations or just to toggle classes on an element."
        [docs]="docs"
        [apiDocs]="['StyleClass']"
    ></app-doc>`,
    standalone: true,
    imports: [AppDoc]
})
export class StyleClassDemo {
    docs = [
        {
            id: 'import',
            label: 'Import',
            component: ImportDoc
        },
        {
            id: 'toggleclass',
            label: 'Toggle Class',
            component: ToggleClassDoc
        },
        {
            id: 'animation',
            label: 'Animation',
            component: AnimationDoc
        },
        {
            id: 'hideonresize',
            label: 'Hide On Resize',
            component: HideOnResizeDoc
        }
    ];
}
