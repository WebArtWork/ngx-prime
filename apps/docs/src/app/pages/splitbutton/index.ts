import { AccessibilityDoc } from '@/app/pages/splitbutton/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/splitbutton/doc/basic-doc';
import { DisabledDoc } from '@/app/pages/splitbutton/doc/disabled-doc';
import { IconsDoc } from '@/app/pages/splitbutton/doc/icons-doc';
import { ImportDoc } from '@/app/pages/splitbutton/doc/import-doc';
import { NestedDoc } from '@/app/pages/splitbutton/doc/nested-doc';
import { OutlinedDoc } from '@/app/pages/splitbutton/doc/outlined-doc';
import { RaisedDoc } from '@/app/pages/splitbutton/doc/raised-doc';
import { RaisedTextDoc } from '@/app/pages/splitbutton/doc/raisedtext-doc';
import { RoundedDoc } from '@/app/pages/splitbutton/doc/rounded-doc';
import { SeverityDoc } from '@/app/pages/splitbutton/doc/severity-doc';
import { SizesDoc } from '@/app/pages/splitbutton/doc/sizes-doc';
import { TemplateDoc } from '@/app/pages/splitbutton/doc/template-doc';
import { TextDoc } from '@/app/pages/splitbutton/doc/text-doc';
import { PTComponent } from '@/app/pages/splitbutton/doc/pt/PTComponent';
import { AppDoc } from '@/app/shared/doc/app.doc';
import { Component } from '@angular/core';

@Component({
    template: `<app-doc
        docTitle="Angular SplitButton Component"
        header="SplitButton"
        description="SplitButton groups a set of commands in an overlay with a default action item."
        [docs]="docs"
        [apiDocs]="['SplitButton']"
        [ptDocs]="ptComponent"
        themeDocs="splitbutton"
    ></app-doc>`,
    standalone: true,
    imports: [AppDoc]
})
export class SplitButtonDemo {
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
            id: 'icons',
            label: 'Icons',
            component: IconsDoc
        },
        {
            id: 'nested',
            label: 'Nested',
            component: NestedDoc
        },
        {
            id: 'severity',
            label: 'Severity',
            component: SeverityDoc
        },
        {
            id: 'disabled',
            label: 'Disabled',
            component: DisabledDoc
        },
        {
            id: 'raised',
            label: 'Raised',
            component: RaisedDoc
        },
        {
            id: 'rounded',
            label: 'Rounded',
            component: RoundedDoc
        },
        {
            id: 'text',
            label: 'Text',
            component: TextDoc
        },
        {
            id: 'raisedtext',
            label: 'Raised Text',
            component: RaisedTextDoc
        },
        {
            id: 'outlined',
            label: 'Outlined',
            component: OutlinedDoc
        },
        {
            id: 'sizes',
            label: 'Sizes',
            component: SizesDoc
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
