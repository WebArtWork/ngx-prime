import { AccessibilityDoc } from '@/app/pages/scroller/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/scroller/doc/basic-doc';
import { DelayDoc } from '@/app/pages/scroller/doc/delay-doc';
import { GridDoc } from '@/app/pages/scroller/doc/grid-doc';
import { HorizontalDoc } from '@/app/pages/scroller/doc/horizontal-doc';
import { ImportDoc } from '@/app/pages/scroller/doc/import-doc';
import { LazyLoadDoc } from '@/app/pages/scroller/doc/lazyload-doc';
import { LoaderDoc } from '@/app/pages/scroller/doc/loader-doc';
import { PTComponent } from '@/app/pages/scroller/doc/pt/PTComponent';
import { ProgrammaticDoc } from '@/app/pages/scroller/doc/programmatic-doc';
import { ScrollOptionsDoc } from '@/app/pages/scroller/doc/scrolloptions-doc';
import { TemplateDoc } from '@/app/pages/scroller/doc/template-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    template: `<app-doc
        docTitle="Angular Virtual Scroller Component"
        header="Scroller"
        description="VirtualScroller is a performance-approach to handle huge data efficiently."
        [docs]="docs"
        [apiDocs]="['Scroller']"
        [ptDocs]="ptComponent"
        themeDocs="scroller"
    ></app-doc>`,
    standalone: true,
    imports: [AppDoc],
    styleUrl: './scrollerdemo.scss'
})
export class VirtualScrollerDemo {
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
            id: 'horizontal',
            label: 'Horizontal',
            component: HorizontalDoc
        },
        {
            id: 'grid',
            label: 'Grid',
            component: GridDoc
        },
        {
            id: 'delay',
            label: 'Delay',
            component: DelayDoc
        },
        {
            id: 'loading',
            label: 'Loading',
            component: LoaderDoc
        },
        {
            id: 'lazy',
            label: 'Lazy',
            component: LazyLoadDoc
        },
        {
            id: 'programmatic',
            label: 'Programmatic',
            component: ProgrammaticDoc
        },
        {
            id: 'template',
            label: 'Template',
            component: TemplateDoc
        },
        {
            id: 'scrolloptions',
            label: 'Scroll Options',
            component: ScrollOptionsDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
