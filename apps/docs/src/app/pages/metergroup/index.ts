import { AccessibilityDoc } from '@/app/pages/metergroup/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/metergroup/doc/basic-doc';
import { IconDoc } from '@/app/pages/metergroup/doc/icon-doc';
import { ImportDoc } from '@/app/pages/metergroup/doc/import-doc';
import { LabelDoc } from '@/app/pages/metergroup/doc/label-doc';
import { MinMaxDoc } from '@/app/pages/metergroup/doc/minmax-doc';
import { MultipleDoc } from '@/app/pages/metergroup/doc/multiple-doc';
import { PTComponent } from '@/app/pages/metergroup/doc/pt/PTComponent';
import { TemplateDoc } from '@/app/pages/metergroup/doc/template-doc';
import { VerticalDoc } from '@/app/pages/metergroup/doc/vertical-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: ` <app-doc
        docTitle="Angular MeterGroup Component"
        header="MeterGroup"
        description="MeterGroup displays scalar measurements within a known range."
        [docs]="docs"
        [ptDocs]="ptComponent"
        [apiDocs]="['MeterGroup']"
        themeDocs="metergroup"
    ></app-doc>`
})
export class MeterGroupDemo {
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
            id: 'icon',
            label: 'Icon',
            component: IconDoc
        },
        {
            id: 'label',
            label: 'Label',
            component: LabelDoc
        },
        {
            id: 'vertical',
            label: 'Vertical',
            component: VerticalDoc
        },
        {
            id: 'minmax',
            label: 'Min Max',
            component: MinMaxDoc
        },
        {
            id: 'template',
            label: 'Template',
            component: TemplateDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
