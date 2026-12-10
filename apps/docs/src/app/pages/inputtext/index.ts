import { AccessibilityDoc } from '@/app/pages/inputtext/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/inputtext/doc/basic-doc';
import { DisabledDoc } from '@/app/pages/inputtext/doc/disabled-doc';
import { FilledDoc } from '@/app/pages/inputtext/doc/filled-doc';
import { FloatLabelDoc } from '@/app/pages/inputtext/doc/floatlabel-doc';
import { HelpTextDoc } from '@/app/pages/inputtext/doc/helptext-doc';
import { IftaLabelDoc } from '@/app/pages/inputtext/doc/iftalabel-doc';
import { ImportDoc } from '@/app/pages/inputtext/doc/import-doc';
import { InvalidDoc } from '@/app/pages/inputtext/doc/invalid-doc';
import { PTComponent } from '@/app/pages/inputtext/doc/pt/PTComponent';
import { ReactiveFormsDoc } from '@/app/pages/inputtext/doc/reactiveforms-doc';
import { SizesDoc } from '@/app/pages/inputtext/doc/sizes-doc';
import { TemplateDrivenFormsDoc } from '@/app/pages/inputtext/doc/templatedrivenforms-doc';
import { FluidDoc } from '@/app/pages/inputtext/doc/fluid-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: `<app-doc
        docTitle="Angular InputText Component"
        header="InputText"
        description="InputText is an extension to standard input element with theming and keyfiltering."
        [apiDocs]="['InputText']"
        [docs]="docs"
        [ptDocs]="ptComponent"
        themeDocs="inputtext"
    ></app-doc> `
})
export class InputTextDemo {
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
            id: 'floatlabel',
            label: 'Float Label',
            component: FloatLabelDoc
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
            id: 'helptext',
            label: 'Help Text',
            component: HelpTextDoc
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
