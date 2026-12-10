import { AccessibilityDoc } from '@/app/pages/cascadeselect/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/cascadeselect/doc/basic-doc';
import { DisabledDoc } from '@/app/pages/cascadeselect/doc/disabled-doc';
import { FilledDoc } from '@/app/pages/cascadeselect/doc/filled-doc';
import { FloatLabelDoc } from '@/app/pages/cascadeselect/doc/floatlabel-doc';
import { IftaLabelDoc } from '@/app/pages/cascadeselect/doc/iftalabel-doc';
import { ImportDoc } from '@/app/pages/cascadeselect/doc/import-doc';
import { InvalidDoc } from '@/app/pages/cascadeselect/doc/invalid-doc';
import { LoadingDoc } from '@/app/pages/cascadeselect/doc/loading-doc';
import { ReactiveFormsDoc } from '@/app/pages/cascadeselect/doc/reactiveforms-doc';
import { SizesDoc } from '@/app/pages/cascadeselect/doc/sizes-doc';
import { TemplateDoc } from '@/app/pages/cascadeselect/doc/template-doc';
import { TemplateDrivenFormsDoc } from '@/app/pages/cascadeselect/doc/templatedrivenforms-doc';
import { FluidDoc } from '@/app/pages/cascadeselect/doc/fluid-doc';
import { ClearIconDoc } from '@/app/pages/cascadeselect/doc/clearicon-doc';
import { PTComponent } from '@/app/pages/cascadeselect/doc/pt/PTComponent';
import { AppDoc } from '@/app/shared/doc/app.doc';
import { Component } from '@angular/core';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: `
        <app-doc
            docTitle="Angular CascadeSelect Component"
            header="CascadeSelect"
            description="CascadeSelect displays a nested structure of options."
            [docs]="docs"
            [apiDocs]="['CascadeSelect']"
            [ptDocs]="ptComponent"
            themeDocs="CascadeSelect"
        ></app-doc>
    `
})
export class CascadeSelectDemo {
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
            id: 'template',
            label: 'Template',
            component: TemplateDoc
        },
        {
            id: 'loading',
            label: 'Loading State',
            component: LoadingDoc
        },
        {
            id: 'float-label',
            label: 'Float Label',
            component: FloatLabelDoc
        },
        {
            id: 'ifta-label',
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
