import { AppDoc } from '@/app/shared/doc/app.doc';
import { BasicDoc } from '@/app/pages/focustrap/doc/basic-doc';
import { ImportDoc } from '@/app/pages/focustrap/doc/import-doc';
import { Component } from '@angular/core';

@Component({
    template: ` <app-doc docTitle="Angular Focus Trap Component" header="Focus Trap" description="Focus Trap keeps focus within a certain DOM element while tabbing." [docs]="docs" [apiDocs]="['FocusTrap']"></app-doc> `,
    standalone: true,
    imports: [AppDoc]
})
export class FocusTrapDemo {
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
        }
    ];
}
