import { AccessibilityDoc } from '@/app/pages/password/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/password/doc/basic-doc';
import { DisabledDoc } from '@/app/pages/password/doc/disabled-doc';
import { FilledDoc } from '@/app/pages/password/doc/filled-doc';
import { FloatLabelDoc } from '@/app/pages/password/doc/floatlabel-doc';
import { IftaLabelDoc } from '@/app/pages/password/doc/iftalabel-doc';
import { ImportDoc } from '@/app/pages/password/doc/import-doc';
import { InvalidDoc } from '@/app/pages/password/doc/invalid-doc';
import { LocaleDoc } from '@/app/pages/password/doc/locale-doc';
import { MeterDoc } from '@/app/pages/password/doc/meter-doc';
import { NativeDoc } from '@/app/pages/password/doc/native-doc';
import { ReactiveFormsDoc } from '@/app/pages/password/doc/reactiveforms-doc';
import { SizesDoc } from '@/app/pages/password/doc/sizes-doc';
import { TemplateDoc } from '@/app/pages/password/doc/template-doc';
import { TemplateDrivenFormsDoc } from '@/app/pages/password/doc/templatedrivenforms-doc';
import { ToggleMaskDoc } from '@/app/pages/password/doc/togglemask-doc';
import { FluidDoc } from '@/app/pages/password/doc/fluid-doc';
import { ClearIconDoc } from '@/app/pages/password/doc/clearicon-doc';
import { PTComponent } from '@/app/pages/password/doc/pt/PTComponent';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    template: `<app-doc
        docTitle="Angular Password Component"
        header="Password"
        description="Password displays strength indicator for password fields."
        [docs]="docs"
        [apiDocs]="['Password', 'PasswordDirective']"
        [ptDocs]="ptComponent"
        themeDocs="password"
    ></app-doc>`,
    standalone: true,
    imports: [AppDoc]
})
export class PasswordDemo {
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
            id: 'meter',
            label: 'Meter',
            component: MeterDoc
        },
        {
            id: 'locale',
            label: 'Locale',
            component: LocaleDoc
        },
        {
            id: 'togglemask',
            label: 'Toggle Mask',
            component: ToggleMaskDoc
        },
        {
            id: 'template',
            label: 'Template',
            component: TemplateDoc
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
}
