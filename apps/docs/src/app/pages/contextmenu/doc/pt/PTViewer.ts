import { AppDocPtViewer } from '@/app/shared/doc/app.docptviewer';

import { Component } from '@angular/core';
import { ContextMenuModule } from '@wawjs/ngx-prime/contextmenu';

@Component({
    selector: 'app-contextmenu-pt-viewer',
    standalone: true,
    imports: [AppDocPtViewer, ContextMenuModule],
    template: `
        <app-docptviewer [docs]="docs">
            <img #image src="/images/demo/nature/nature2.svg" alt="Logo" aria-haspopup="true" class="w-full md:w-80 rounded shadow-lg" (contextmenu)="cm.show($event)" />
            <p-contextMenu #cm [target]="image" [model]="items" />
        </app-docptviewer>
    `
})
export class PTViewer {
    items = [
        {
            label: 'Copy',
            icon: 'pi pi-copy'
        },
        {
            label: 'Rename',
            icon: 'pi pi-file-edit'
        },
        {
            separator: true
        },
        {
            label: 'Share',
            icon: 'pi pi-share-alt',
            items: [
                {
                    label: 'Facebook',
                    icon: 'pi pi-facebook'
                },
                {
                    label: 'Twitter',
                    icon: 'pi pi-twitter'
                }
            ]
        }
    ];

    docs = [
        {
            data: 'ContextMenu',
            key: 'ContextMenu'
        }
    ];
}
