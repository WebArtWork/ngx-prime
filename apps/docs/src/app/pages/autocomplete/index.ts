import { AppDoc } from '@/app/shared/doc/app.doc';
import { AccessibilityDoc } from '@/app/pages/autocomplete/doc/accessibility-doc';
import { AdvancedChipsDoc } from '@/app/pages/autocomplete/doc/advanced-chips-doc';
import { BasicChipsDoc } from '@/app/pages/autocomplete/doc/basic-chips-doc';
import { BasicDoc } from '@/app/pages/autocomplete/doc/basic-doc';
import { ClearIconDoc } from '@/app/pages/autocomplete/doc/clear-icon-doc';
import { DisabledDoc } from '@/app/pages/autocomplete/doc/disabled-doc';
import { DropdownDoc } from '@/app/pages/autocomplete/doc/dropdown-doc';
import { FilledDoc } from '@/app/pages/autocomplete/doc/filled-doc';
import { FloatLabelDoc } from '@/app/pages/autocomplete/doc/float-label-doc';
import { FluidDoc } from '@/app/pages/autocomplete/doc/fluid-doc';
import { ForceSelectionDoc } from '@/app/pages/autocomplete/doc/force-selection-doc';
import { GroupDoc } from '@/app/pages/autocomplete/doc/group-doc';
import { IftaLabelDoc } from '@/app/pages/autocomplete/doc/ifta-label-doc';
import { ImportDoc } from '@/app/pages/autocomplete/doc/import-doc';
import { InvalidDoc } from '@/app/pages/autocomplete/doc/invalid-doc';
import { MultipleDoc } from '@/app/pages/autocomplete/doc/multiple-doc';
import { ObjectsDoc } from '@/app/pages/autocomplete/doc/objects-doc';
import { PTComponent } from '@/app/pages/autocomplete/doc/pt/PTComponent';
import { ReactiveFormsDoc } from '@/app/pages/autocomplete/doc/reactive-forms-doc';
import { SizesDoc } from '@/app/pages/autocomplete/doc/sizes-doc';
import { TemplateDoc } from '@/app/pages/autocomplete/doc/template-doc';
import { TemplateDrivenFormsDoc } from '@/app/pages/autocomplete/doc/template-driven-forms-doc';
import { VirtualScrollDoc } from '@/app/pages/autocomplete/doc/virtual-scroll-doc';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
    template: `<app-doc
        docTitle="Angular AutoComplete Component"
        header="AutoComplete"
        description="AutoComplete is an input component that provides real-time suggestions when being typed."
        [docs]="docs"
        [apiDocs]="['AutoComplete']"
        [ptDocs]="ptComponent"
        themeDocs="AutoComplete"
    ></app-doc>`,
    standalone: true,
    imports: [AppDoc],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AutoCompleteDemo {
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
            id: 'dropdown',
            label: 'Dropdown',
            component: DropdownDoc
        },
        {
            id: 'objects',
            label: 'Objects',
            component: ObjectsDoc
        },
        {
            id: 'template',
            label: 'Template',
            component: TemplateDoc
        },
        {
            id: 'group',
            label: 'Group',
            component: GroupDoc
        },
        {
            id: 'forceselection',
            label: 'Force Selection',
            component: ForceSelectionDoc
        },
        {
            id: 'virtualscroll',
            label: 'Virtual Scroll',
            component: VirtualScrollDoc
        },
        {
            id: 'multiple',
            label: 'Multiple',
            component: MultipleDoc
        },
        {
            id: 'chips',
            label: 'Chips',
            children: [
                {
                    id: 'basicchips',
                    label: 'Basic',
                    component: BasicChipsDoc
                },
                {
                    id: 'advancedchips',
                    label: 'Advanced',
                    component: AdvancedChipsDoc
                }
            ]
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
