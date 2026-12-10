import { AccessibilityDoc } from '@/app/pages/colorpicker/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/colorpicker/doc/basic-doc';
import { DisabledDoc } from '@/app/pages/colorpicker/doc/disabled-doc';
import { FormatDoc } from '@/app/pages/colorpicker/doc/format-doc';
import { ImportDoc } from '@/app/pages/colorpicker/doc/import-doc';
import { InlineDoc } from '@/app/pages/colorpicker/doc/inline-doc';
import { NativeDoc } from '@/app/pages/colorpicker/doc/native-doc';
import { PTComponent } from '@/app/pages/colorpicker/doc/pt/PTComponent';
import { ReactiveFormsDoc } from '@/app/pages/colorpicker/doc/reactiveforms-doc';
import { TemplateDrivenFormsDoc } from '@/app/pages/colorpicker/doc/templatedrivenforms-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: ` <app-doc
        docTitle="Angular ColorPicker Component"
        header="ColorPicker"
        description="ColorPicker is an input component to select a color."
        [docs]="docs"
        [apiDocs]="['ColorPicker']"
        themeDocs="colorpicker"
        [ptDocs]="ptComponent"
    ></app-doc>`
})
export class ColorPickerDemo {
    docs = [
        {
            id: 'import',
            label: 'Import',
            component: ImportDoc
        },
        { id: 'native', label: 'Native Input', component: NativeDoc },
        {
            id: 'basic',
            label: 'Basic',
            component: BasicDoc
        },
        {
            id: 'inline',
            label: 'Inline',
            component: InlineDoc
        },
        {
            id: 'format',
            label: 'Format',
            component: FormatDoc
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
