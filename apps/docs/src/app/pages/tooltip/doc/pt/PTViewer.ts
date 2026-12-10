import { AppDocPtViewer } from '@/app/shared/doc/app.docptviewer';

import { Component } from '@angular/core';
import { ButtonModule } from '@wawjs/ngx-prime/button';
import { TooltipModule } from '@wawjs/ngx-prime/tooltip';

@Component({
    selector: 'app-tooltip-pt-viewer',
    standalone: true,
    imports: [AppDocPtViewer, ButtonModule, TooltipModule],
    template: `
        <app-docptviewer [docs]="docs">
            <p-button pTooltip="Confirm to proceed" [hideDelay]="300000" severity="secondary" label="Tooltip" />
        </app-docptviewer>
    `
})
export class PTViewer {
    docs = [
        {
            data: 'Tooltip',
            key: 'Tooltip'
        }
    ];
}
