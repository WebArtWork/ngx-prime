import { AccessibilityDoc } from '@/app/pages/inputnumber/doc/accessibility-doc';
import { ButtonsDoc } from '@/app/pages/inputnumber/doc/buttons-doc';
import { ClearIconDoc } from '@/app/pages/inputnumber/doc/clearicon-doc';
import { CurrencyDoc } from '@/app/pages/inputnumber/doc/currency-doc';
import { DisabledDoc } from '@/app/pages/inputnumber/doc/disabled-doc';
import { FilledDoc } from '@/app/pages/inputnumber/doc/filled-doc';
import { FloatlabelDoc } from '@/app/pages/inputnumber/doc/floatlabel-doc';
import { FluidDoc } from '@/app/pages/inputnumber/doc/fluid-doc';
import { IftaLabelDoc } from '@/app/pages/inputnumber/doc/iftalabel-doc';
import { ImportDoc } from '@/app/pages/inputnumber/doc/import-doc';
import { InvalidDoc } from '@/app/pages/inputnumber/doc/invalid-doc';
import { LocaleDoc } from '@/app/pages/inputnumber/doc/locale-doc';
import { NumeralsDoc } from '@/app/pages/inputnumber/doc/numerals-doc';
import { NativeDoc } from '@/app/pages/inputnumber/doc/native-doc';
import { PrefixSuffixDoc } from '@/app/pages/inputnumber/doc/prefixsuffix-doc';
import { PTComponent } from '@/app/pages/inputnumber/doc/pt/PTComponent';
import { ReactiveFormsDoc } from '@/app/pages/inputnumber/doc/reactiveforms-doc';
import { SizesDoc } from '@/app/pages/inputnumber/doc/sizes-doc';
import { TemplateDrivenFormsDoc } from '@/app/pages/inputnumber/doc/templatedrivenforms-doc';
import { VerticalDoc } from '@/app/pages/inputnumber/doc/vertical-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    template: `<app-doc
        docTitle="Angular InputNumber Component"
        header="InputNumber"
        description="InputNumber is an input component to provide numerical input."
        [docs]="docs"
        [apiDocs]="['InputNumber']"
        themeDocs="inputnumber"
        [ptDocs]="ptComponent"
    ></app-doc> `,
    standalone: true,
    imports: [AppDoc]
})
export class InputNumberDemo {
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
            id: 'numerals',
            label: 'Numerals',
            component: NumeralsDoc
        },
        {
            id: 'locale',
            label: 'Locale',
            component: LocaleDoc
        },
        {
            id: 'currency',
            label: 'Currency',
            component: CurrencyDoc
        },
        {
            id: 'prefixsuffix',
            label: 'Prefix & Suffix',
            component: PrefixSuffixDoc
        },
        {
            id: 'buttons',
            label: 'Buttons',
            component: ButtonsDoc
        },
        {
            id: 'vertical',
            label: 'Vertical',
            component: VerticalDoc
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
            id: 'clearicon',
            label: 'Clear Icon',
            component: ClearIconDoc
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

    ptComponent = PTComponent;
}
