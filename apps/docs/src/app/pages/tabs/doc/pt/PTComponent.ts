import { AppDocPtTable } from '@/app/shared/doc/app.docpttable';
import { AppDocSection } from '@/app/shared/doc/app.docsection';

import { Component } from '@angular/core';
import { PTViewer } from './PTViewer';

@Component({
    selector: 'app-tabs-pt-component',
    standalone: true,
    imports: [AppDocSection],
    template: `<div class="doc-main">
        <div class="doc-intro">
            <h1>Tabs Pass Through</h1>
        </div>
        <app-docsection [docs]="docs" />
    </div>`
})
export class PTComponent {
    docs = [
        {
            id: 'pt.viewer',
            label: 'Viewer',
            component: PTViewer
        },
        {
            id: 'pt.doc.tabs',
            label: 'Tabs PT Options',
            component: AppDocPtTable,
            data: 'Tabs'
        },
        {
            id: 'pt.doc.tablist',
            label: 'TabList PT Options',
            component: AppDocPtTable,
            data: 'TabList'
        },
        {
            id: 'pt.doc.tab',
            label: 'Tab PT Options',
            component: AppDocPtTable,
            data: 'Tab'
        },
        {
            id: 'pt.doc.tabpanels',
            label: 'TabPanels PT Options',
            component: AppDocPtTable,
            data: 'TabPanels'
        },
        {
            id: 'pt.doc.tabpanel',
            label: 'TabPanel PT Options',
            component: AppDocPtTable,
            data: 'TabPanel'
        }
    ];
}
