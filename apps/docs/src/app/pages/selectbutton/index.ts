import { AccessibilityDoc } from '@/app/pages/selectbutton/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/selectbutton/doc/basic-doc';
import { DisabledDoc } from '@/app/pages/selectbutton/doc/disabled-doc';
import { ImportDoc } from '@/app/pages/selectbutton/doc/import-doc';
import { InvalidDoc } from '@/app/pages/selectbutton/doc/invalid-doc';
import { MultipleDoc } from '@/app/pages/selectbutton/doc/multiple-doc';
import { NativeDoc } from '@/app/pages/selectbutton/doc/native-doc';
import { ReactiveFormsDoc } from '@/app/pages/selectbutton/doc/reactiveforms-doc';
import { SizesDoc } from '@/app/pages/selectbutton/doc/sizes-doc';
import { TemplateDoc } from '@/app/pages/selectbutton/doc/template-doc';
import { TemplateDrivenFormsDoc } from '@/app/pages/selectbutton/doc/templatedrivenforms-doc';
import { FluidDoc } from '@/app/pages/selectbutton/doc/fluid-doc';
import { PTComponent } from '@/app/pages/selectbutton/doc/pt/PTComponent';
import { AppDoc } from '@/app/shared/doc/app.doc';
import { Component } from '@angular/core';

@Component({
    template: `<app-doc
        docTitle="Angular SelectButton Component"
        header="SelectButton"
        description="Use native pSelectButton directives to choose single or multiple values with buttons. The legacy SelectButton component is deprecated and remains available through v22."
        [docs]="docs"
        [apiDocs]="['SelectButton']"
        [ptDocs]="ptComponent"
        themeDocs="selectbutton"
    ></app-doc>`,
    standalone: true,
    imports: [AppDoc]
})
export class SelectButtonDemo {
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
            id: 'native',
            label: 'Native Buttons',
            component: NativeDoc
        },
        {
            id: 'multiple',
            label: 'Multiple',
            component: MultipleDoc
        },
        {
            id: 'template',
            label: 'Template',
            component: TemplateDoc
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
