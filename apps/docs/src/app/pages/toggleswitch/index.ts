import { AccessibilityDoc } from '@/app/pages/toggleswitch/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/toggleswitch/doc/basic-doc';
import { DisabledDoc } from '@/app/pages/toggleswitch/doc/disabled-doc';
import { ImportDoc } from '@/app/pages/toggleswitch/doc/import-doc';
import { InvalidDoc } from '@/app/pages/toggleswitch/doc/invalid-doc';
import { NativeDoc } from '@/app/pages/toggleswitch/doc/native-doc';
import { PreselectionDoc } from '@/app/pages/toggleswitch/doc/preselection-doc';
import { ReactiveFormsDoc } from '@/app/pages/toggleswitch/doc/reactiveforms-doc';
import { TemplateDoc } from '@/app/pages/toggleswitch/doc/template-doc';
import { TemplateDrivenFormsDoc } from '@/app/pages/toggleswitch/doc/templatedrivenforms-doc';
import { PTComponent } from '@/app/pages/toggleswitch/doc/pt/PTComponent';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    template: `<app-doc
        docTitle="Angular ToggleSwitch Component"
        header="ToggleSwitch"
        description="ToggleSwitch is used to select a boolean value."
        [docs]="docs"
        [apiDocs]="['ToggleSwitch']"
        [ptDocs]="ptComponent"
        themeDocs="toggleswitch"
    ></app-doc>`,
    standalone: true,
    imports: [AppDoc]
})
export class ToggleSwitchDemo {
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
            id: 'preselection',
            label: 'Preselection',
            component: PreselectionDoc
        },
        {
            id: 'template',
            label: 'Template',
            component: TemplateDoc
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
