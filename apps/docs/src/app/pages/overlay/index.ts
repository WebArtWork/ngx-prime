import { AppDoc } from '@/app/shared/doc/app.doc';
import { AccessibilityDoc } from '@/app/pages/overlay/doc/accessibility-doc';
import { AppendToDoc } from '@/app/pages/overlay/doc/appendto-doc';
import { AutoZIndexDoc } from '@/app/pages/overlay/doc/autozindex-doc';
import { BaseZIndexDoc } from '@/app/pages/overlay/doc/basezindex-doc';
import { OverlayBasicDemo } from '@/app/pages/overlay/doc/basic-doc';
import { EventsDoc } from '@/app/pages/overlay/doc/events-doc';
import { HideOnEscapeDoc } from '@/app/pages/overlay/doc/hideonescape-doc';
import { ImportDoc } from '@/app/pages/overlay/doc/import-doc';
import { ModeDoc } from '@/app/pages/overlay/doc/mode-doc';
import { PTComponent } from '@/app/pages/overlay/doc/pt/PTComponent';
import { ResponsiveDoc } from '@/app/pages/overlay/doc/responsive-doc';
import { TargetDoc } from '@/app/pages/overlay/doc/target-doc';
import { OverlayTemplateDemo } from '@/app/pages/overlay/doc/template-doc';
import { TransitionOptionsDoc } from '@/app/pages/overlay/doc/transitionoptions-doc';
import { Component } from '@angular/core';

@Component({
    template: `<app-doc
        docTitle="Overlay API - ngx-prime"
        header="Overlay API"
        description="This API allows overlay components to be controlled from the ngx-prime. In this way, all overlay components in the application can have the same behavior."
        [docs]="docs"
        [apiDocs]="['Overlay', 'OverlayOptions']"
        [ptDocs]="ptComponent"
        themeDocs="overlay"
    ></app-doc>`,
    standalone: true,
    imports: [AppDoc]
})
export class OverlayDemo {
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
            component: OverlayBasicDemo
        },
        {
            id: 'template',
            label: 'Template',
            component: OverlayTemplateDemo
        },
        {
            id: 'options',
            label: 'Options',
            children: [
                {
                    id: 'mode',
                    label: 'Mode',
                    component: ModeDoc
                },
                {
                    id: 'responsive',
                    label: 'Responsive',
                    component: ResponsiveDoc
                },
                {
                    id: 'append-to',
                    label: 'AppendTo',
                    component: AppendToDoc
                },
                {
                    id: 'target',
                    label: 'Target',
                    component: TargetDoc
                },
                {
                    id: 'base-z-index',
                    label: 'BaseZIndex',
                    component: BaseZIndexDoc
                },
                {
                    id: 'auto-z-index',
                    label: 'AutoZIndex',
                    component: AutoZIndexDoc
                },
                {
                    id: 'hide-on-escape',
                    label: 'HideOnEscape',
                    component: HideOnEscapeDoc
                },
                {
                    id: 'transition-options',
                    label: 'ShowTransitionOptions and HideTransitionOptions',
                    component: TransitionOptionsDoc
                },
                {
                    id: 'events',
                    label: 'Events',
                    component: EventsDoc
                }
            ]
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
