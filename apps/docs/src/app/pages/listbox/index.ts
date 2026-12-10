import { AppDoc } from '@/app/shared/doc/app.doc';
import { AccessibilityDoc } from '@/app/pages/listbox/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/listbox/doc/basic-doc';
import { CheckboxDoc } from '@/app/pages/listbox/doc/checkbox-doc';
import { CheckmarkDoc } from '@/app/pages/listbox/doc/checkmark-doc';
import { DisabledDoc } from '@/app/pages/listbox/doc/disabled-doc';
import { DragDropDoc } from '@/app/pages/listbox/doc/dragdrop-doc';
import { FilterDoc } from '@/app/pages/listbox/doc/filter-doc';
import { GroupDoc } from '@/app/pages/listbox/doc/group-doc';
import { ImportDoc } from '@/app/pages/listbox/doc/import-doc';
import { InvalidDoc } from '@/app/pages/listbox/doc/invalid-doc';
import { MultipleDoc } from '@/app/pages/listbox/doc/multiple-doc';
import { PTComponent } from '@/app/pages/listbox/doc/pt/PTComponent';
import { ReactiveFormsDoc } from '@/app/pages/listbox/doc/reactiveforms-doc';
import { TemplateDoc } from '@/app/pages/listbox/doc/template-doc';
import { TemplateDrivenFormsDoc } from '@/app/pages/listbox/doc/templatedrivenforms-doc';
import { VirtualScrollDoc } from '@/app/pages/listbox/doc/virtualscroll-doc';
import { Component } from '@angular/core';

@Component({
    template: `<app-doc
        docTitle="Angular Listbox Component"
        header="Listbox"
        description="Listbox is used to select one or more values from a list of items."
        [docs]="docs"
        [apiDocs]="['Listbox']"
        themeDocs="listbox"
        [ptDocs]="ptComponent"
    ></app-doc> `,
    standalone: true,
    imports: [AppDoc]
})
export class ListboxDemo {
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
            id: 'checkmark',
            label: 'Checkmark',
            component: CheckmarkDoc
        },
        {
            id: 'checkbox',
            label: 'Checkbox',
            component: CheckboxDoc
        },
        {
            id: 'multiple',
            label: 'Multiple',
            component: MultipleDoc
        },
        {
            id: 'group',
            label: 'Group',
            component: GroupDoc
        },
        {
            id: 'filter',
            label: 'Filter',
            component: FilterDoc
        },
        {
            id: 'template',
            label: 'Template',
            component: TemplateDoc
        },
        {
            id: 'virtualscroll',
            label: 'Virtual Scroll',
            component: VirtualScrollDoc
        },
        {
            id: 'drag-drop',
            label: 'Drag & Drop',
            component: DragDropDoc
        },
        {
            id: 'invalid',
            label: 'Invalid',
            component: InvalidDoc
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

    ptComponent = PTComponent;
}
