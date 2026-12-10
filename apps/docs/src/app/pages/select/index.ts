import { AccessibilityDoc } from '@/app/pages/select/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/select/doc/basic-doc';
import { CheckmarkDoc } from '@/app/pages/select/doc/checkmark-doc';
import { ClearIconDoc } from '@/app/pages/select/doc/clearicon-doc';
import { DisabledDoc } from '@/app/pages/select/doc/disabled-doc';
import { EditableDoc } from '@/app/pages/select/doc/editable-doc';
import { FilledDoc } from '@/app/pages/select/doc/filled-doc';
import { FilterDoc } from '@/app/pages/select/doc/filter-doc';
import { FloatLabelDoc } from '@/app/pages/select/doc/floatlabel-doc';
import { FluidDoc } from '@/app/pages/select/doc/fluid-doc';
import { GroupDoc } from '@/app/pages/select/doc/group-doc';
import { IftaLabelDoc } from '@/app/pages/select/doc/iftalabel-doc';
import { ImportDoc } from '@/app/pages/select/doc/import-doc';
import { InvalidDoc } from '@/app/pages/select/doc/invalid-doc';
import { LazyVirtualScrollDoc } from '@/app/pages/select/doc/lazyvirtualscroll-doc';
import { LoadingStateDoc } from '@/app/pages/select/doc/loadingstate-doc';
import { PTComponent } from '@/app/pages/select/doc/pt/PTComponent';
import { ReactiveFormsDoc } from '@/app/pages/select/doc/reactiveforms-doc';
import { SizesDoc } from '@/app/pages/select/doc/sizes-doc';
import { TemplateDoc } from '@/app/pages/select/doc/template-doc';
import { TemplateDrivenFormsDoc } from '@/app/pages/select/doc/templatedrivenforms-doc';
import { VirtualScrollDoc } from '@/app/pages/select/doc/virtualscroll-doc';
import { AppDoc } from '@/app/shared/doc/app.doc';
import { Component } from '@angular/core';

@Component({
    template: `<app-doc docTitle="Angular Select Component" header="Select" description="Select is used to choose an item from a collection of options." [docs]="docs" [apiDocs]="['Select']" [ptDocs]="ptComponent" themeDocs="select"></app-doc> `,
    standalone: true,
    imports: [AppDoc],
    styleUrl: './selectdemo.scss'
})
export class SelectDemo {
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
            id: 'checkmark',
            label: 'Checkmark',
            component: CheckmarkDoc
        },
        {
            id: 'editable',
            label: 'Editable',
            component: EditableDoc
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
            label: 'Virtual Scroll',
            component: VirtualScrollDoc
        },
        {
            id: 'lazyvirtualscroll',
            label: 'Lazy Virtual Scroll',
            component: LazyVirtualScrollDoc
        },
        {
            id: 'filled',
            label: 'Filled',
            component: FilledDoc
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
