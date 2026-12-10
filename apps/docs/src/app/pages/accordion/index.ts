import { AccessibilityDoc } from '@/app/pages/accordion/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/accordion/doc/basic-doc';
import { ControlledDoc } from '@/app/pages/accordion/doc/controlled-doc';
import { DisabledDoc } from '@/app/pages/accordion/doc/disabled-doc';
import { DynamicDoc } from '@/app/pages/accordion/doc/dynamic-doc';
import { ImportDoc } from '@/app/pages/accordion/doc/import-doc';
import { MultipleDoc } from '@/app/pages/accordion/doc/multiple-doc';
import { TemplateDoc } from '@/app/pages/accordion/doc/template-doc';
import { PTComponent } from '@/app/pages/accordion/doc/pt/PTComponent';
import { AppDoc } from '@/app/shared/doc/app.doc';
import { Component } from '@angular/core';
import { AppDocService } from '@/app/shared/doc/app.doc.service';

@Component({
    template: `<app-doc
        docTitle="Angular Accordion Component"
        header="Accordion"
        description="Accordion groups a collection of contents in tabs."
        [docs]="docs"
        [apiDocs]="['Accordion', 'AccordionPanel', 'AccordionHeader']"
        [ptDocs]="ptComponent"
        themeDocs="accordion"
    ></app-doc>`,
    imports: [AppDoc],
    providers: [AppDocService],
    standalone: true
})
export class AccordionDemo {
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
            id: 'dynamic',
            label: 'Dynamic',
            component: DynamicDoc
        },
        {
            id: 'multiple',
            label: 'Multiple',
            component: MultipleDoc
        },
        {
            id: 'disabled',
            label: 'Disabled',
            component: DisabledDoc
        },
        {
            id: 'controlled',
            label: 'Controlled',
            component: ControlledDoc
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
