import { AccessibilityDoc } from '@/app/pages/slider/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/slider/doc/basic-doc';
import { FilterDoc } from '@/app/pages/slider/doc/filter-doc';
import { ImportDoc } from '@/app/pages/slider/doc/import-doc';
import { InputDoc } from '@/app/pages/slider/doc/input-doc';
import { NativeDoc } from '@/app/pages/slider/doc/native-doc';
import { PTComponent } from '@/app/pages/slider/doc/pt/PTComponent';
import { RangeDoc } from '@/app/pages/slider/doc/range-doc';
import { ReactiveFormsDoc } from '@/app/pages/slider/doc/reactiveforms-doc';
import { StepDoc } from '@/app/pages/slider/doc/step-doc';
import { TemplateDrivenFormsDoc } from '@/app/pages/slider/doc/templatedrivenforms-doc';
import { VerticalDoc } from '@/app/pages/slider/doc/vertical-doc';
import { AppDoc } from '@/app/shared/doc/app.doc';
import { Component } from '@angular/core';

@Component({
    template: `<app-doc docTitle="Angular Slider Component" header="Slider" description="Slider is a component to provide input with a drag handle." [docs]="docs" [apiDocs]="['Slider']" themeDocs="slider" [ptDocs]="ptComponent"></app-doc>`,
    standalone: true,
    imports: [AppDoc]
})
export class SliderDemo {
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
            label: 'Native Input',
            component: NativeDoc
        },
        {
            id: 'input',
            label: 'Input',
            component: InputDoc
        },
        {
            id: 'step',
            label: 'Step',
            component: StepDoc
        },
        {
            id: 'range',
            label: 'Range',
            component: RangeDoc
        },
        {
            id: 'filter',
            label: 'Filter',
            component: FilterDoc
        },
        {
            id: 'vertical',
            label: 'Vertical',
            component: VerticalDoc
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
