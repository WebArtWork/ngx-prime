import { IntroductionDoc } from '@/app/pages/guides/doc/animations/introduction-doc';
import { AnchoredOverlaysDoc } from '@/app/pages/guides/doc/animations/anchoredoverlays-doc';
import { CollapsiblesDoc } from '@/app/pages/guides/doc/animations/collapsibles-doc';
import { DialogDoc } from '@/app/pages/guides/doc/animations/dialog-doc';
import { DisableDoc } from '@/app/pages/guides/doc/animations/disable-doc';
import { ReferenceDoc } from '@/app/pages/guides/doc/animations/reference-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    selector: 'app-animations',
    standalone: true,
    imports: [AppDoc],
    template: `<app-doc
        docTitle="Animations - ngx-prime"
        header="Animations"
        description="Various ngx-prime Components utilize native CSS animations to provide an enhanced user experience. The default animations are based on the best practices recommended by the usability experts. In case you need to customize the default animations, this documentation covers the entire set of built-in animations."
        [docs]="docs"
        docType="page"
    ></app-doc>`
})
export class AnimationsDemoComponent {
    docs = [
        {
            id: 'introduction',
            label: 'Introduction',
            component: IntroductionDoc
        },
        {
            id: 'anchoredoverlays',
            label: 'Anchored Overlays',
            component: AnchoredOverlaysDoc
        },
        {
            id: 'collapsibles',
            label: 'Collapsibles',
            component: CollapsiblesDoc
        },
        {
            id: 'dialog',
            label: 'Dialog',
            component: DialogDoc
        },
        {
            id: 'disable',
            label: 'Disable',
            component: DisableDoc
        },
        {
            id: 'reference',
            label: 'Reference',
            component: ReferenceDoc
        }
    ];
}
