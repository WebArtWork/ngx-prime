import { AccessibilityDoc } from '@/app/pages/datepicker/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/datepicker/doc/basic-doc';
import { ButtonBarDoc } from '@/app/pages/datepicker/doc/buttonbar-doc';
import { DateTemplateDoc } from '@/app/pages/datepicker/doc/datetemplate-doc';
import { DisabledDoc } from '@/app/pages/datepicker/doc/disabled-doc';
import { FilledDoc } from '@/app/pages/datepicker/doc/filled-doc';
import { FloatLabelDoc } from '@/app/pages/datepicker/doc/floatlabel-doc';
import { FormatDoc } from '@/app/pages/datepicker/doc/format-doc';
import { IconDoc } from '@/app/pages/datepicker/doc/icon-doc';
import { IftaLabelDoc } from '@/app/pages/datepicker/doc/iftalabel-doc';
import { ImportDoc } from '@/app/pages/datepicker/doc/import-doc';
import { InlineDoc } from '@/app/pages/datepicker/doc/inline-doc';
import { InvalidDoc } from '@/app/pages/datepicker/doc/invalid-doc';
import { LocaleDoc } from '@/app/pages/datepicker/doc/locale-doc';
import { MaskDoc } from '@/app/pages/datepicker/doc/mask-doc';
import { MinMaxDoc } from '@/app/pages/datepicker/doc/minmax-doc';
import { MonthDoc } from '@/app/pages/datepicker/doc/month-doc';
import { MultipleDoc } from '@/app/pages/datepicker/doc/multiple-doc';
import { MultipleMonthDoc } from '@/app/pages/datepicker/doc/multiplemonths-doc';
import { RangeDoc } from '@/app/pages/datepicker/doc/range-doc';
import { ReactiveFormsDoc } from '@/app/pages/datepicker/doc/reactiveforms-doc';
import { SizesDoc } from '@/app/pages/datepicker/doc/sizes-doc';
import { TemplateDrivenFormsDoc } from '@/app/pages/datepicker/doc/templatedrivenforms-doc';
import { TimeDoc } from '@/app/pages/datepicker/doc/time-doc';
import { YearDoc } from '@/app/pages/datepicker/doc/year-doc';
import { FluidDoc } from '@/app/pages/datepicker/doc/fluid-doc';
import { ClearIconDoc } from '@/app/pages/datepicker/doc/clearicon-doc';
import { PTComponent } from '@/app/pages/datepicker/doc/pt/PTComponent';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: ` <app-doc docTitle="Angular DatePicker Component" header="DatePicker" description="DatePicker is an input component to select a date." [docs]="docs" [apiDocs]="['DatePicker']" [ptDocs]="ptComponent" themeDocs="datepicker"></app-doc> `
})
export class DatePickerDemo {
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
            id: 'format',
            label: 'Format',
            component: FormatDoc
        },
        {
            id: 'mask',
            label: 'Mask',
            component: MaskDoc
        },
        {
            id: 'locale',
            label: 'Locale',
            component: LocaleDoc
        },
        {
            id: 'icon',
            label: 'Icon',
            component: IconDoc
        },
        {
            id: 'minmax',
            label: 'Min / Max',
            component: MinMaxDoc
        },
        {
            id: 'multiple',
            label: 'Multiple',
            component: MultipleDoc
        },
        {
            id: 'range',
            label: 'Range',
            component: RangeDoc
        },
        {
            id: 'buttonbar',
            label: 'Button Bar',
            component: ButtonBarDoc
        },
        {
            id: 'time',
            label: 'Time',
            component: TimeDoc
        },
        {
            id: 'monthpicker',
            label: 'Month Picker',
            component: MonthDoc
        },
        {
            id: 'yearpicker',
            label: 'Year Picker',
            component: YearDoc
        },
        {
            id: 'multiplemonths',
            label: 'Multiple Months',
            component: MultipleMonthDoc
        },
        {
            id: 'datetemplate',
            label: 'Date Template',
            component: DateTemplateDoc
        },
        {
            id: 'inline',
            label: 'Inline',
            component: InlineDoc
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
