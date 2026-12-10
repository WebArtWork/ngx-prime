import { AppDoc } from '@/app/shared/doc/app.doc';
import { AccessibilityDoc } from '@/app/pages/tabs/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/tabs/doc/basic-doc';
import { ControlledDoc } from '@/app/pages/tabs/doc/controlled-doc';
import { TemplateDoc } from '@/app/pages/tabs/doc/customtemplate-doc';
import { DisabledDoc } from '@/app/pages/tabs/doc/disabled-doc';
import { DynamicDoc } from '@/app/pages/tabs/doc/dynamic-doc';
import { ImportDoc } from '@/app/pages/tabs/doc/import-doc';
import { LazyDoc } from '@/app/pages/tabs/doc/lazy-doc';
import { PTComponent } from '@/app/pages/tabs/doc/pt/PTComponent';
import { ScrollableDoc } from '@/app/pages/tabs/doc/scrollable-doc';
import { TabmenuDoc } from '@/app/pages/tabs/doc/tabmenu-doc';
import { Component } from '@angular/core';

@Component({
    template: `<app-doc docTitle="Angular Tabs Component" header="Tabs" description="Tabs is a container component to group content with tabs." [docs]="docs" [apiDocs]="['Tabs']" [ptDocs]="ptComponent" themeDocs="tabs"></app-doc>`,
    imports: [AppDoc],
    standalone: true
})
export class TabsDemo {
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
            id: 'controlled',
            label: 'Controlled',
            component: ControlledDoc
        },
        {
            id: 'scrollable',
            label: 'Scrollable',
            component: ScrollableDoc
        },
        {
            id: 'lazy',
            label: 'Lazy',
            component: LazyDoc
        },
        {
            id: 'disabled',
            label: 'Disabled',
            component: DisabledDoc
        },
        {
            id: 'template',
            label: 'Template',
            component: TemplateDoc
        },
        {
            id: 'tabmenu',
            label: 'Tab Menu',
            component: TabmenuDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
