import { AccessibilityDoc } from '@/app/pages/multiselect/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/multiselect/doc/basic-doc';
import { ChipsDoc } from '@/app/pages/multiselect/doc/chips-doc';
import { DisabledDoc } from '@/app/pages/multiselect/doc/disabled-doc';
import { FilledDoc } from '@/app/pages/multiselect/doc/filled-doc';
import { FilterDoc } from '@/app/pages/multiselect/doc/filter-doc';
import { FloatLabelDoc } from '@/app/pages/multiselect/doc/floatlabel-doc';
import { GroupDoc } from '@/app/pages/multiselect/doc/group-doc';
import { IftaLabelDoc } from '@/app/pages/multiselect/doc/iftalabel-doc';
import { ImportDoc } from '@/app/pages/multiselect/doc/import-doc';
import { InvalidDoc } from '@/app/pages/multiselect/doc/invalid-doc';
import { LoadingStateDoc } from '@/app/pages/multiselect/doc/loadingstate-doc';
import { ReactiveFormsDoc } from '@/app/pages/multiselect/doc/reactiveforms-doc';
import { SizesDoc } from '@/app/pages/multiselect/doc/sizes-doc';
import { TemplateDoc } from '@/app/pages/multiselect/doc/template-doc';
import { TemplateDrivenFormsDoc } from '@/app/pages/multiselect/doc/templatedrivenforms-doc';
import { VirtualScrollDoc } from '@/app/pages/multiselect/doc/virtualscroll-doc';
import { ClearIconDoc } from '@/app/pages/multiselect/doc/clearicon-doc';
import { FluidDoc } from '@/app/pages/multiselect/doc/fluid-doc';
import { PTComponent } from '@/app/pages/multiselect/doc/pt/PTComponent';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    template: `<app-doc
        docTitle="Angular MultiSelect Component"
        header="MultiSelect"
        description="MultiSelect is used to select multiple items from a collection."
        [docs]="docs"
        [apiDocs]="['MultiSelect']"
        [ptDocs]="ptComponent"
        themeDocs="multiselect"
    ></app-doc> `,
    standalone: true,
    imports: [AppDoc]
})
export class MultiSelectDemo {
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
            id: 'chips',
            label: 'Chips',
            component: ChipsDoc
        },
        {
            id: 'group',
            label: 'Group',
            component: GroupDoc
        },
        {
            id: 'template',
            label: 'Template',
            component: TemplateDoc
        },
        {
            id: 'filter',
            label: 'Filter',
            component: FilterDoc
        },
        {
            id: 'loadingstate',
            label: 'Loading State',
            component: LoadingStateDoc
        },
        {
            id: 'virtualscroll',
            label: 'VirtualScroll',
            component: VirtualScrollDoc
        },
        {
            id: 'floatlabel',
            label: 'Float Label',
            component: FloatLabelDoc
        },
        {
            id: 'iftalabel',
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
