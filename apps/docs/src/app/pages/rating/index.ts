import { AccessibilityDoc } from '@/app/pages/rating/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/rating/doc/basic-doc';
import { DisabledDoc } from '@/app/pages/rating/doc/disabled-doc';
import { ImportDoc } from '@/app/pages/rating/doc/import-doc';
import { NumberOfStarsDoc } from '@/app/pages/rating/doc/numberofstars-doc';
import { ReactiveFormsDoc } from '@/app/pages/rating/doc/reactiveforms-doc';
import { ReadOnlyDoc } from '@/app/pages/rating/doc/readonly-doc';
import { TemplateDoc } from '@/app/pages/rating/doc/template-doc';
import { TemplateDrivenFormsDoc } from '@/app/pages/rating/doc/templatedrivenforms-doc';
import { PTComponent } from '@/app/pages/rating/doc/pt/PTComponent';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    template: `<app-doc docTitle="Angular Rating Component" header="Rating" description="Rating component is a star based selection input." [docs]="docs" [apiDocs]="['Rating']" [ptDocs]="ptComponent" themeDocs="rating"></app-doc>`,
    standalone: true,
    imports: [AppDoc]
})
export class RatingDemo {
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
            id: 'numberofstars',
            label: 'Number of Stars',
            component: NumberOfStarsDoc
        },
        {
            id: 'template',
            label: 'Template',
            component: TemplateDoc
        },
        {
            id: 'readonly',
            label: 'Readonly',
            component: ReadOnlyDoc
        },
        {
            id: 'disabled',
            label: 'Disabled',
            component: DisabledDoc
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
