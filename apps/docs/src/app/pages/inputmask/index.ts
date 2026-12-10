import { AccessibilityDoc } from '@/app/pages/inputmask/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/inputmask/doc/basic-doc';
import { DisabledDoc } from '@/app/pages/inputmask/doc/disabled-doc';
import { FilledDoc } from '@/app/pages/inputmask/doc/filled-doc';
import { FloatlabelDoc } from '@/app/pages/inputmask/doc/floatlabel-doc';
import { IftaLabelDoc } from '@/app/pages/inputmask/doc/iftalabel-doc';
import { ImportDoc } from '@/app/pages/inputmask/doc/import-doc';
import { InvalidDoc } from '@/app/pages/inputmask/doc/invalid-doc';
import { MaskDoc } from '@/app/pages/inputmask/doc/mask-doc';
import { NativeDoc } from '@/app/pages/inputmask/doc/native-doc';
import { OptionalDoc } from '@/app/pages/inputmask/doc/optional-doc';
import { ReactiveFormsDoc } from '@/app/pages/inputmask/doc/reactiveforms-doc';
import { SizesDoc } from '@/app/pages/inputmask/doc/sizes-doc';
import { SlotCharDoc } from '@/app/pages/inputmask/doc/slotchar-doc';
import { TemplateDrivenFormsDoc } from '@/app/pages/inputmask/doc/templatedrivenforms-doc';
import { FluidDoc } from '@/app/pages/inputmask/doc/fluid-doc';
import { PTComponent } from '@/app/pages/inputmask/doc/pt/PTComponent';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    template: `<app-doc
        docTitle="Angular InputMask Component"
        header="InputMask"
        description="InputMask component is used to enter input in a certain format such as numeric, date, currency and phone."
        [docs]="docs"
        [ptDocs]="ptComponent"
        [apiDocs]="['InputMask']"
        themeDocs="inputmask"
    ></app-doc> `,
    standalone: true,
    imports: [AppDoc]
})
export class InputMaskDemo {
    ptComponent = PTComponent;

    docs = [
        {
            id: 'import',
            label: 'Import',
            component: ImportDoc
        },
        {
            id: 'native',
            label: 'Native Input',
            component: NativeDoc
        },
        {
            id: 'basic',
            label: 'Basic',
            component: BasicDoc
        },
        {
            id: 'mask',
            label: 'Mask',
            component: MaskDoc
        },
        {
            id: 'optional',
            label: 'Optional',
            component: OptionalDoc
        },
        {
            id: 'slotchar',
            label: 'SlotChar',
            component: SlotCharDoc
        },
        {
            id: 'filled',
            label: 'Filled',
            component: FilledDoc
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
