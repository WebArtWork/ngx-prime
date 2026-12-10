import { AccessibilityDoc } from '@/app/pages/radiobutton/doc/accessibility-doc';
import { DisabledDoc } from '@/app/pages/radiobutton/doc/disabled-doc';
import { DynamicDoc } from '@/app/pages/radiobutton/doc/dynamic-doc';
import { FilledDoc } from '@/app/pages/radiobutton/doc/filled-doc';
import { GroupDoc } from '@/app/pages/radiobutton/doc/group-doc';
import { ImportDoc } from '@/app/pages/radiobutton/doc/import-doc';
import { InvalidDoc } from '@/app/pages/radiobutton/doc/invalid-doc';
import { NativeDoc } from '@/app/pages/radiobutton/doc/native-doc';
import { ReactiveFormsDoc } from '@/app/pages/radiobutton/doc/reactiveforms-doc';
import { SizesDoc } from '@/app/pages/radiobutton/doc/sizes-doc';
import { TemplateDrivenFormsDoc } from '@/app/pages/radiobutton/doc/templatedrivenforms-doc';
import { PTComponent } from '@/app/pages/radiobutton/doc/pt/PTComponent';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';
@Component({
    template: `<app-doc
        docTitle="Angular RadioButton Component"
        header="RadioButton"
        description="RadioButton is an extension to standard radio button element with theming."
        [docs]="docs"
        [apiDocs]="['RadioButton']"
        [ptDocs]="ptComponent"
        themeDocs="radiobutton"
    ></app-doc>`,
    standalone: true,
    imports: [AppDoc]
})
export class RadioButtonDemo {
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
            id: 'group',
            label: 'Group',
            component: GroupDoc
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
