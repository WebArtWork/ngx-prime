import { AccessibilityDoc } from '@/app/pages/tooltip/doc/accessibility-doc';
import { AutoHideDoc } from '@/app/pages/tooltip/doc/autohide-doc';
import { CustomDoc } from '@/app/pages/tooltip/doc/custom-doc';
import { DelayDoc } from '@/app/pages/tooltip/doc/delay-doc';
import { EventDoc } from '@/app/pages/tooltip/doc/event-doc';
import { ImportDoc } from '@/app/pages/tooltip/doc/import-doc';
import { OptionsDoc } from '@/app/pages/tooltip/doc/options-doc';
import { PositionDoc } from '@/app/pages/tooltip/doc/position-doc';
import { PTComponent } from '@/app/pages/tooltip/doc/pt/PTComponent';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    template: `<app-doc
        docTitle="Angular Tooltip Component"
        header="Tooltip"
        description="Tooltip directive provides advisory information for a component. Tooltip is integrated within various ngx-prime components."
        [docs]="docs"
        [apiDocs]="['Tooltip', 'TooltipOptions']"
        [ptDocs]="ptComponent"
        themeDocs="tooltip"
    ></app-doc>`,
    standalone: true,
    imports: [AppDoc]
})
export class TooltipDemo {
    docs = [
        {
            id: 'import',
            label: 'Import',
            component: ImportDoc
        },
        {
            id: 'position',
            label: 'Position',
            component: PositionDoc
        },
        {
            id: 'event',
            label: 'Event',
            component: EventDoc
        },
        {
            id: 'autohide',
            label: 'Auto Hide',
            component: AutoHideDoc
        },
        {
            id: 'delay',
            label: 'Delay',
            component: DelayDoc
        },
        {
            id: 'custom',
            label: 'Custom',
            component: CustomDoc
        },
        {
            id: 'options',
            label: 'Tooltip Options',
            component: OptionsDoc
        },

        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];

    ptComponent = PTComponent;
}
