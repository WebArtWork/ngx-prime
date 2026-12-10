import { AppDoc } from '@/app/shared/doc/app.doc';
import { AccessibilityDoc } from '@/app/pages/speeddial/doc/accessibility-doc';
import { CircleDoc } from '@/app/pages/speeddial/doc/circle-doc';
import { ImportDoc } from '@/app/pages/speeddial/doc/import-doc';
import { LinearDoc } from '@/app/pages/speeddial/doc/linear-doc';
import { MaskDoc } from '@/app/pages/speeddial/doc/mask-doc';
import { PTComponent } from '@/app/pages/speeddial/doc/pt/PTComponent';
import { QuarterCircleDoc } from '@/app/pages/speeddial/doc/quartercircle-doc';
import { SemiCircleDoc } from '@/app/pages/speeddial/doc/semicircle-doc';
import { TemplateDoc } from '@/app/pages/speeddial/doc/template-doc';
import { TooltipDoc } from '@/app/pages/speeddial/doc/tooltip-doc';
import { Component } from '@angular/core';

@Component({
    template: `<app-doc docTitle="Angular Speed Dial Component" header="Speed Dial" description="SpeedDial is a floating button with a popup menu." [docs]="docs" [apiDocs]="['SpeedDial']" [ptDocs]="ptComponent" themeDocs="speeddial"></app-doc>`,
    standalone: true,
    imports: [AppDoc],
    styleUrl: './speeddialdemo.scss'
})
export class SpeedDialDemo {
    ptComponent = PTComponent;

    docs = [
        {
            id: 'import',
            label: 'Import',
            component: ImportDoc
        },
        {
            id: 'linear',
            label: 'Linear',
            component: LinearDoc
        },
        {
            id: 'circle',
            label: 'Circle',
            component: CircleDoc
        },
        {
            id: 'semicircle',
            label: 'Semi Circle',
            component: SemiCircleDoc
        },
        {
            id: 'quartercircle',
            label: 'Quarter Circle',
            component: QuarterCircleDoc
        },
        {
            id: 'tooltip',
            label: 'Tooltip',
            component: TooltipDoc
        },
        {
            id: 'mask',
            label: 'Mask',
            component: MaskDoc
        },
        {
            id: 'template',
            label: 'Template',
            component: TemplateDoc
        },

        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
