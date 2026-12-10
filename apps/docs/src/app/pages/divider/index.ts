import { AppDoc } from '@/app/shared/doc/app.doc';
import { AccessibilityDoc } from '@/app/pages/divider/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/divider/doc/basic-doc';
import { ContentDoc } from '@/app/pages/divider/doc/content-doc';
import { ImportDoc } from '@/app/pages/divider/doc/import-doc';
import { LoginDoc } from '@/app/pages/divider/doc/login-doc';
import { PTComponent } from '@/app/pages/divider/doc/pt/PTComponent';
import { TypeDoc } from '@/app/pages/divider/doc/type-doc';
import { VerticalDoc } from '@/app/pages/divider/doc/vertical-doc';
import { Component } from '@angular/core';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: ` <app-doc docTitle="Angular Divider Component" header="Divider" description="Divider is used to separate contents." [docs]="docs" [apiDocs]="['Divider']" themeDocs="divider" [ptDocs]="ptComponent"></app-doc> `
})
export class DividerDemo {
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
            id: 'type',
            label: 'Type',
            component: TypeDoc
        },
        {
            id: 'vertical',
            label: 'Vertical',
            component: VerticalDoc
        },
        {
            id: 'content',
            label: 'Content',
            component: ContentDoc
        },
        {
            id: 'login',
            label: 'Login',
            component: LoginDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];

    ptComponent = PTComponent;
}
