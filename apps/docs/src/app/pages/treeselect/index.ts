import { AccessibilityDoc } from '@/app/pages/treeselect/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/treeselect/doc/basic-doc';
import { CheckboxDoc } from '@/app/pages/treeselect/doc/checkbox-doc';
import { DisabledDoc } from '@/app/pages/treeselect/doc/disabled-doc';
import { FilledDoc } from '@/app/pages/treeselect/doc/filled-doc';
import { FilterDoc } from '@/app/pages/treeselect/doc/filter-doc';
import { FloatLabelDoc } from '@/app/pages/treeselect/doc/floatlabel-doc';
import { IftaLabelDoc } from '@/app/pages/treeselect/doc/iftalabel-doc';
import { ImportDoc } from '@/app/pages/treeselect/doc/import-doc';
import { InvalidDoc } from '@/app/pages/treeselect/doc/invalid-doc';
import { LazyDoc } from '@/app/pages/treeselect/doc/lazy-doc';
import { MultipleDoc } from '@/app/pages/treeselect/doc/multiple-doc';
import { ReactiveFormsDoc } from '@/app/pages/treeselect/doc/reactiveforms-doc';
import { SizesDoc } from '@/app/pages/treeselect/doc/sizes-doc';
import { TemplateDoc } from '@/app/pages/treeselect/doc/template-doc';
import { TemplateDrivenFormsDoc } from '@/app/pages/treeselect/doc/templatedrivenforms-doc';
import { VirtualScrollDoc } from '@/app/pages/treeselect/doc/virtualscroll-doc';
import { FluidDoc } from '@/app/pages/treeselect/doc/fluid-doc';
import { ClearIconDoc } from '@/app/pages/treeselect/doc/clearicon-doc';
import { PTComponent } from '@/app/pages/treeselect/doc/pt/PTComponent';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    template: `<app-doc
        docTitle="Angular TreeSelect Component"
        header="TreeSelect"
        description="TreeSelect is a form component to choose from hierarchical data."
        [docs]="docs"
        [apiDocs]="['TreeSelect', 'TreeNode']"
        [ptDocs]="ptComponent"
        themeDocs="treeselect"
    ></app-doc>`,
    standalone: true,
    imports: [AppDoc]
})
export class TreeSelectDemo {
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
            id: 'multiple',
            label: 'Multiple',
            component: MultipleDoc
        },
        {
            id: 'checkbox',
            label: 'Checkbox',
            component: CheckboxDoc
        },
        {
            id: 'virtual-scroll-doc',
            label: 'Virtual Scroll',
            component: VirtualScrollDoc
        },
        {
            id: 'lazy',
            label: 'Lazy',
            component: LazyDoc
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
