import { AccessibilityDoc } from '@/app/pages/textarea/doc/accessibility-doc';
import { AutoResizeDoc } from '@/app/pages/textarea/doc/autoresize-doc';
import { BasicDoc } from '@/app/pages/textarea/doc/basic-doc';
import { DisabledDoc } from '@/app/pages/textarea/doc/disabled-doc';
import { FilledDoc } from '@/app/pages/textarea/doc/filled-doc';
import { FloatlabelDoc } from '@/app/pages/textarea/doc/floatlabel-doc';
import { IftaLabelDoc } from '@/app/pages/textarea/doc/iftalabel-doc';
import { ImportDoc } from '@/app/pages/textarea/doc/import-doc';
import { InvalidDoc } from '@/app/pages/textarea/doc/invalid-doc';
import { ReactiveFormsDoc } from '@/app/pages/textarea/doc/reactiveforms-doc';
import { SizesDoc } from '@/app/pages/textarea/doc/sizes-doc';
import { TemplateDrivenFormsDoc } from '@/app/pages/textarea/doc/templatedrivenforms-doc';
import { FluidDoc } from '@/app/pages/textarea/doc/fluid-doc';
import { PTComponent } from '@/app/pages/textarea/doc/pt/PTComponent';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: `<app-doc
        docTitle="Angular Textarea Component"
        header="Textarea"
        description="Textarea adds styling and autoResize functionality to standard textarea element."
        [docs]="docs"
        [apiDocs]="['Textarea']"
        [ptDocs]="ptComponent"
        themeDocs="textearea"
    ></app-doc>`
})
export class TextareaDemo {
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
            id: 'autoresize',
            label: 'AutoResize',
            component: AutoResizeDoc
        },
        {
            id: 'floatlabel',
            label: 'Float Label',
            component: FloatlabelDoc
        },
        {
            id: 'iftalabel',
            label: 'Ifta Label',
            component: IftaLabelDoc
        },
        {
            id: 'sizes',
            label: 'Sizes',
            component: SizesDoc
        },
        {
            id: 'fluid',
            label: 'Fluid',
            component: FluidDoc
        },
        {
            id: 'filled',
            label: 'Filled',
            component: FilledDoc
        },
        {
            id: 'disabled',
            label: 'Disabled',
            component: DisabledDoc
        },
        {
            id: 'invalid',
            label: 'Invalid',
            component: InvalidDoc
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
