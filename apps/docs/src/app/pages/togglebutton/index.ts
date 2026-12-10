import { AccessibilityDoc } from '@/app/pages/togglebutton/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/togglebutton/doc/basic-doc';
import { CustomizedDoc } from '@/app/pages/togglebutton/doc/customized-doc';
import { DisabledDoc } from '@/app/pages/togglebutton/doc/disabled-doc';
import { ImportDoc } from '@/app/pages/togglebutton/doc/import-doc';
import { InvalidDoc } from '@/app/pages/togglebutton/doc/invalid-doc';
import { NativeDoc } from '@/app/pages/togglebutton/doc/native-doc';
import { ReactiveFormsDoc } from '@/app/pages/togglebutton/doc/reactiveforms-doc';
import { SizesDoc } from '@/app/pages/togglebutton/doc/sizes-doc';
import { TemplateDrivenFormsDoc } from '@/app/pages/togglebutton/doc/templatedrivenforms-doc';
import { FluidDoc } from '@/app/pages/togglebutton/doc/fluid-doc';
import { PTComponent } from '@/app/pages/togglebutton/doc/pt/PTComponent';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    template: `<app-doc
        docTitle="Angular ToggleButton Component"
        header="ToggleButton"
        description="Use the native pToggleButton directive to select a boolean value with a button. The legacy ToggleButton component is deprecated and remains available through v22."
        [docs]="docs"
        [apiDocs]="['ToggleButton']"
        [ptDocs]="ptComponent"
        themeDocs="togglebutton"
    ></app-doc>`,
    standalone: true,
    imports: [AppDoc]
})
export class ToggleButtonDemo {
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
            label: 'Native Button',
            component: NativeDoc
        },
        {
            id: 'customized',
            label: 'Customized',
            component: CustomizedDoc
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
