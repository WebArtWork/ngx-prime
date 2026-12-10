import { AccessibilityDoc } from '@/app/pages/knob/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/knob/doc/basic-doc';
import { ColorDoc } from '@/app/pages/knob/doc/color-doc';
import { DisabledDoc } from '@/app/pages/knob/doc/disabled-doc';
import { ImportDoc } from '@/app/pages/knob/doc/import-doc';
import { MinMaxDoc } from '@/app/pages/knob/doc/minmax-doc';
import { PTComponent } from '@/app/pages/knob/doc/pt/PTComponent';
import { ReactiveDoc } from '@/app/pages/knob/doc/reactive-doc';
import { ReactiveFormsDoc } from '@/app/pages/knob/doc/reactiveforms-doc';
import { ReadonlyDoc } from '@/app/pages/knob/doc/readonly-doc';
import { SizeDoc } from '@/app/pages/knob/doc/size-doc';
import { StepDoc } from '@/app/pages/knob/doc/step-doc';
import { StrokeDoc } from '@/app/pages/knob/doc/stroke-doc';
import { TemplateDoc } from '@/app/pages/knob/doc/template-doc';
import { TemplateDrivenFormsDoc } from '@/app/pages/knob/doc/templatedrivenforms-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    template: `<app-doc docTitle="Angular Knob Component" header="Knob" description="Knob is a form component to define number inputs with a dial." [docs]="docs" [apiDocs]="['Knob']" themeDocs="knob" [ptDocs]="ptComponent"></app-doc> `,
    standalone: true,
    imports: [AppDoc]
})
export class KnobDemo {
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
            id: 'minmax',
            label: 'Min/Max',
            component: MinMaxDoc
        },
        {
            id: 'step',
            label: 'Step',
            component: StepDoc
        },
        {
            id: 'template',
            label: 'Template',
            component: TemplateDoc
        },
        {
            id: 'stroke',
            label: 'Stroke',
            component: StrokeDoc
        },
        {
            id: 'size',
            label: 'Size',
            component: SizeDoc
        },
        {
            id: 'color',
            label: 'Color',
            component: ColorDoc
        },
        {
            id: 'reactive',
            label: 'Reactive',
            component: ReactiveDoc
        },
        {
            id: 'readonly',
            label: 'ReadOnly',
            component: ReadonlyDoc
        },
        {
            id: 'forms',
            label: 'Forms',
            children: [
                { id: 'templatedriven', label: 'Template Driven', component: TemplateDrivenFormsDoc },
                { id: 'reactiveforms', label: 'Reactive Forms', component: ReactiveFormsDoc }
            ]
        },
        {
            id: 'disabled',
            label: 'Disabled',
            component: DisabledDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];

    ptComponent = PTComponent;
}
