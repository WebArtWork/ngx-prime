import { AppDoc } from '@/app/shared/doc/app.doc';
import { CloseDoc } from '@/app/pages/dynamicdialog/doc/close-doc';
import { CustomizationDoc } from '@/app/pages/dynamicdialog/doc/customization-doc';
import { ExampleDoc } from '@/app/pages/dynamicdialog/doc/example-doc';
import { ImportDoc } from '@/app/pages/dynamicdialog/doc/import-doc';
import { OpenDoc } from '@/app/pages/dynamicdialog/doc/open-doc';
import { PassingDataDoc } from '@/app/pages/dynamicdialog/doc/passingdata-doc';
import { PTComponent } from '@/app/pages/dynamicdialog/doc/pt/PTComponent';
import { UsageDoc } from '@/app/pages/dynamicdialog/doc/usage-doc';
import { Component } from '@angular/core';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: `
        <app-doc
            docTitle="Angular Dynamic Dialog Component"
            header="Dynamic Dialog"
            description="Dialogs can be created dynamically with any component as the content using a DialogService."
            [docs]="docs"
            [apiDocs]="['DynamicDialog-Ref', 'DynamicDialog-Config', 'DialogService']"
            [ptDocs]="ptComponent"
            themeDocs="dynamicdialog"
            [ptDocs]="ptComponent"
        ></app-doc>
    `
})
export class DynamicDialogDemo {
    ptComponent = PTComponent;

    docs = [
        {
            id: 'import',
            label: 'Import',
            component: ImportDoc
        },
        {
            id: 'usage',
            label: 'Usage',
            component: UsageDoc
        },
        {
            id: 'open',
            label: 'Opening a Dialog',
            component: OpenDoc
        },
        {
            id: 'customization',
            label: 'Customization',
            component: CustomizationDoc
        },
        {
            id: 'passingdata',
            label: 'Passing Data',
            component: PassingDataDoc
        },
        {
            id: 'close',
            label: 'Closing a Dialog',
            component: CloseDoc
        },
        {
            id: 'example',
            label: 'Example',
            component: ExampleDoc
        }
    ];
}
