import { AppDoc } from '@/app/shared/doc/app.doc';
import { ArchitectureDoc } from '@/app/pages/theming/doc/unstyled/architecture-doc';
import { ExampleDoc } from '@/app/pages/theming/doc/unstyled/example-doc';
import { GlobalDoc } from '@/app/pages/theming/doc/unstyled/global-doc';
import { SetupDoc } from '@/app/pages/theming/doc/unstyled/setup-doc';
import { Component } from '@angular/core';

@Component({
    template: `<app-doc docTitle="Unstyled Mode" header="Unstyled" description="Theming ngx-prime with alternative styling approaches." [docs]="docs" docType="page"></app-doc>`,
    imports: [AppDoc],
    standalone: true
})
export class ThemingUnstyledDemo {
    docs = [
        {
            id: 'architecture',
            label: 'Architecture',
            component: ArchitectureDoc
        },
        {
            id: 'setup',
            label: 'Setup',
            component: SetupDoc
        },
        {
            id: 'example',
            label: 'Example',
            component: ExampleDoc
        },
        {
            id: 'global',
            label: 'Global',
            component: GlobalDoc
        }
    ];
}
