import { AppDoc } from '@/app/shared/doc/app.doc';
import { AccessibilityDoc } from '@/app/pages/drawer/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/drawer/doc/basic-doc';
import { FullScreenDoc } from '@/app/pages/drawer/doc/fullscreen-doc';
import { HeadlessDoc } from '@/app/pages/drawer/doc/headless-doc';
import { ImportDoc } from '@/app/pages/drawer/doc/import-doc';
import { PositionDoc } from '@/app/pages/drawer/doc/position-doc';
import { PTComponent } from '@/app/pages/drawer/doc/pt/PTComponent';
import { SizeDoc } from '@/app/pages/drawer/doc/size-doc';
import { TemplateDoc } from '@/app/pages/drawer/doc/template-doc';
import { Component } from '@angular/core';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: ` <app-doc docTitle="Angular Drawer Component" header="Drawer" description="Drawer is a container component displayed as an overlay." [docs]="docs" [apiDocs]="['Drawer']" [ptDocs]="ptComponent" componentName="drawer"></app-doc> `
})
export class DrawerDemo {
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
            id: 'position',
            label: 'Position',
            component: PositionDoc
        },
        {
            id: 'size',
            label: 'Size',
            component: SizeDoc
        },
        {
            id: 'fullscreen',
            label: 'Full Screen',
            component: FullScreenDoc
        },
        {
            id: 'template',
            label: 'Template',
            component: TemplateDoc
        },
        {
            id: 'headless',
            label: 'Headless',
            component: HeadlessDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
