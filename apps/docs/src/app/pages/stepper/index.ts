import { AppDoc } from '@/app/shared/doc/app.doc';
import { AccessibilityDoc } from '@/app/pages/stepper/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/stepper/doc/basic-doc';
import { ImportDoc } from '@/app/pages/stepper/doc/import-doc';
import { LinearDoc } from '@/app/pages/stepper/doc/linear-doc';
import { PTComponent } from '@/app/pages/stepper/doc/pt/PTComponent';
import { StepsOnlyDoc } from '@/app/pages/stepper/doc/stepsonly';
import { TemplateDoc } from '@/app/pages/stepper/doc/template-doc';
import { VerticalDoc } from '@/app/pages/stepper/doc/vertical-doc';
import { Component } from '@angular/core';

@Component({
    template: `<app-doc
        docTitle="Angular Stepper Component"
        header="Stepper"
        description="The Stepper component displays a wizard-like workflow by guiding users through the multi-step progression."
        [docs]="docs"
        [apiDocs]="['Stepper']"
        themeDocs="stepper"
        [ptDocs]="ptComponent"
    ></app-doc>`,
    standalone: true,
    imports: [AppDoc]
})
export class StepperDemo {
    docs = [
        {
            id: 'import',
            label: 'Import',
            component: ImportDoc
        },
        {
            id: 'horizontal',
            label: 'Horizontal',
            component: BasicDoc
        },
        {
            id: 'vertical',
            label: 'Vertical',
            component: VerticalDoc
        },
        {
            id: 'linear',
            label: 'Linear',
            component: LinearDoc
        },
        {
            id: 'steps-only',
            label: 'Steps Only',
            component: StepsOnlyDoc
        },
        {
            id: 'template',
            label: 'Template',
            component: TemplateDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];

    ptComponent = PTComponent;
}
