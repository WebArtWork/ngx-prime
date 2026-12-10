import { AccessibilityDoc } from '@/app/pages/editor/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/editor/doc/basic-doc';
import { CustomToolbarDoc } from '@/app/pages/editor/doc/customtoolbar-doc';
import { ImportDoc } from '@/app/pages/editor/doc/import-doc';
import { PTComponent } from '@/app/pages/editor/doc/pt/PTComponent';
import { QuillDoc } from '@/app/pages/editor/doc/quill-doc';
import { ReactiveFormsDoc } from '@/app/pages/editor/doc/reactiveforms-doc';
import { ReadOnlyDoc } from '@/app/pages/editor/doc/readonly-doc';
import { TemplateDrivenFormsDoc } from '@/app/pages/editor/doc/templatedrivenforms-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: ` <app-doc docTitle="Angular Editor Component" header="Editor" description="Editor is rich text editor component based on Quill." [docs]="docs" [apiDocs]="['Editor']" [ptDocs]="ptComponent" themeDocs="editor"></app-doc> `
})
export class EditorDemo {
    ptComponent = PTComponent;
    docs = [
        {
            id: 'import',
            label: 'Import',
            component: ImportDoc
        },
        {
            id: 'quill',
            label: 'Quill',
            component: QuillDoc
        },
        {
            id: 'basic',
            label: 'Basic',
            component: BasicDoc
        },
        {
            id: 'readonly',
            label: 'ReadOnly',
            component: ReadOnlyDoc
        },
        {
            id: 'template',
            label: 'Template',
            component: CustomToolbarDoc
        },
        {
            id: 'forms',
            label: 'Forms',
            children: [
                { id: 'templatedriven', label: 'Template Driven', component: TemplateDrivenFormsDoc },
                { id: 'reactive', label: 'Reactive Forms', component: ReactiveFormsDoc }
            ]
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
