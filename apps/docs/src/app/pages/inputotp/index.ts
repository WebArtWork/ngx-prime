import { AccessibilityDoc } from '@/app/pages/inputotp/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/inputotp/doc/basic-doc';
import { ImportDoc } from '@/app/pages/inputotp/doc/import-doc';
import { IntegerOnlyDoc } from '@/app/pages/inputotp/doc/integeronly-doc';
import { MaskDoc } from '@/app/pages/inputotp/doc/mask-doc';
import { ReactiveFormsDoc } from '@/app/pages/inputotp/doc/reactiveforms-doc';
import { SampleDoc } from '@/app/pages/inputotp/doc/sample-doc';
import { SizesDoc } from '@/app/pages/inputotp/doc/sizes-doc';
import { TemplateDoc } from '@/app/pages/inputotp/doc/template-doc';
import { TemplateDrivenFormsDoc } from '@/app/pages/inputotp/doc/templatedrivenforms-doc';
import { PTComponent } from '@/app/pages/inputotp/doc/pt/PTComponent';
import { Component, ViewEncapsulation } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: ` <app-doc docTitle="Angular Otp Input Component" header="InputOtp" description="Input Otp is used to enter one time passwords." [docs]="docs" [ptDocs]="ptComponent" [apiDocs]="['InputOtp']" themeDocs="inputotp"></app-doc> `,
    encapsulation: ViewEncapsulation.None
})
export class InputOtpDemo {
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
            id: 'mask',
            label: 'Mask',
            component: MaskDoc
        },
        {
            id: 'integeronly',
            label: 'Integer Only',
            component: IntegerOnlyDoc
        },
        {
            id: 'sizes',
            label: 'Sizes',
            component: SizesDoc
        },
        {
            id: 'template',
            label: 'Template',
            component: TemplateDoc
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
            id: 'sample',
            label: 'Sample',
            component: SampleDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
