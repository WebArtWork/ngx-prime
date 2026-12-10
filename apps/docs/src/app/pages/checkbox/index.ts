import { AccessibilityDoc } from '@/app/pages/checkbox/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/checkbox/doc/basic-doc';
import { DisabledDoc } from '@/app/pages/checkbox/doc/disabled-doc';
import { DynamicDoc } from '@/app/pages/checkbox/doc/dynamic-doc';
import { FilledDoc } from '@/app/pages/checkbox/doc/filled-doc';
import { ImportDoc } from '@/app/pages/checkbox/doc/import-doc';
import { IndeterminateDoc } from '@/app/pages/checkbox/doc/indeterminate-doc';
import { InvalidDoc } from '@/app/pages/checkbox/doc/invalid-doc';
import { MultipleDoc } from '@/app/pages/checkbox/doc/multiple-doc';
import { PTComponent } from '@/app/pages/checkbox/doc/pt/PTComponent';
import { ReactiveFormsDoc } from '@/app/pages/checkbox/doc/reactiveforms-doc';
import { SizesDoc } from '@/app/pages/checkbox/doc/sizes-doc';
import { TemplateDrivenFormsDoc } from '@/app/pages/checkbox/doc/templatedrivenforms-doc';
import { AppDoc } from '@/app/shared/doc/app.doc';
import { Component } from '@angular/core';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: `
        <app-doc docTitle="Angular Checkbox Component" header="Checkbox" description="Checkbox is an extension to standard checkbox element with theming." [docs]="docs" [apiDocs]="['Checkbox']" [ptDocs]="ptComponent" themeDocs="checkbox"></app-doc>
    `
})
export class CheckboxDemo {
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
            id: 'indeterminate',
            label: 'Indeterminate',
            component: IndeterminateDoc
        },
        {
            id: 'group',
            label: 'Group',
            component: MultipleDoc
        },
        {
            id: 'dynamic',
            label: 'Dynamic',
            component: DynamicDoc
        },
        {
            id: 'filled',
            label: 'Filled',
            component: FilledDoc
        },
        {
            id: 'sizes',
            label: 'Sizes',
            component: SizesDoc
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
