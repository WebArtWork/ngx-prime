import { AppDoc } from '@/app/shared/doc/app.doc';
import { AccessibilityDoc } from '@/app/pages/galleria/doc/accessibility-doc';
import { AdvancedDoc } from '@/app/pages/galleria/doc/advanced-doc';
import { AutoPlayDoc } from '@/app/pages/galleria/doc/autoplay-doc';
import { BasicDoc } from '@/app/pages/galleria/doc/basic-doc';
import { CaptionDoc } from '@/app/pages/galleria/doc/caption-doc';
import { ControlledDoc } from '@/app/pages/galleria/doc/controlled-doc';
import { CustomContentDoc } from '@/app/pages/galleria/doc/fullscreen/customcontent-doc';
import { WithoutThumbnailsDoc } from '@/app/pages/galleria/doc/fullscreen/withoutthumbnails-doc';
import { WithThumbnailsDoc } from '@/app/pages/galleria/doc/fullscreen/withthumbnails-doc';
import { ImportDoc } from '@/app/pages/galleria/doc/import-doc';
import { ClickEventDoc } from '@/app/pages/galleria/doc/indicator/clickevent-doc';
import { HoverEventDoc } from '@/app/pages/galleria/doc/indicator/hoverevent-doc';
import { PositionedDoc } from '@/app/pages/galleria/doc/indicator/positioned-doc';
import { TemplateDoc } from '@/app/pages/galleria/doc/indicator/template-doc';
import { HoverDoc } from '@/app/pages/galleria/doc/navigator/hover-doc';
import { IndicatorsDoc } from '@/app/pages/galleria/doc/navigator/indicators-doc';
import { ItemThumbnailsDoc } from '@/app/pages/galleria/doc/navigator/itemthumbnails-doc';
import { ItemWithoutThumbnailsDoc } from '@/app/pages/galleria/doc/navigator/itemwithoutthumbnails-doc';
import { PTComponent } from '@/app/pages/galleria/doc/pt/PTComponent';
import { ResponsiveDoc } from '@/app/pages/galleria/doc/responsive-doc';
import { ThumbnailDoc } from '@/app/pages/galleria/doc/thumbnail-doc';
import { Component } from '@angular/core';

@Component({
    template: ` <app-doc docTitle="Angular Gallery Component" header="Galleria" description="Galleria is an advanced content gallery component." [docs]="docs" [apiDocs]="['Galleria']" [ptDocs]="ptComponent" componentName="Galleria"></app-doc>`,
    standalone: true,
    imports: [AppDoc],
    styleUrl: './galleriademo.scss'
})
export class GalleriaDemo {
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
            id: 'controlled',
            label: 'Controlled',
            component: ControlledDoc
        },
        {
            id: 'indicator',
            label: 'Indicator',
            children: [
                {
                    id: 'clickevent',
                    label: 'Click Event',
                    component: ClickEventDoc
                },
                {
                    id: 'hoverevent',
                    label: 'Hover Event',
                    component: HoverEventDoc
                },
                {
                    id: 'position',
                    label: 'Position',
                    component: PositionedDoc
                },
                {
                    id: 'template',
                    label: 'Template',
                    component: TemplateDoc
                }
            ]
        },
        {
            id: 'thumbnail',
            label: 'Thumbnail',
            component: ThumbnailDoc
        },
        {
            id: 'responsive',
            label: 'Responsive',
            component: ResponsiveDoc
        },
        {
            id: 'fullscreen',
            label: 'Full Screen',
            children: [
                {
                    id: 'withthumbnails',
                    label: 'With Thumbnails',
                    component: WithThumbnailsDoc
                },
                {
                    id: 'withtouthumbnails',
                    label: 'Without Thumbnails',
                    component: WithoutThumbnailsDoc
                },
                {
                    id: 'customcontent',
                    label: 'Custom Content',
                    component: CustomContentDoc
                }
            ]
        },
        {
            id: 'navigator',
            label: 'Navigator',
            children: [
                {
                    id: 'itemwiththumbnails',
                    label: 'With Thumbnails',
                    component: ItemThumbnailsDoc
                },
                {
                    id: 'itemwithtouthumbnails',
                    label: 'Without Thumbnails',
                    component: ItemWithoutThumbnailsDoc
                },
                {
                    id: 'hover',
                    label: 'Display on Hover',
                    component: HoverDoc
                },
                {
                    id: 'withindicators',
                    label: 'With Indicators',
                    component: IndicatorsDoc
                }
            ]
        },
        {
            id: 'autoplay',
            label: 'AutoPlay',
            component: AutoPlayDoc
        },
        {
            id: 'caption',
            label: 'Caption',
            component: CaptionDoc
        },
        {
            id: 'advanced',
            label: 'Advanced',
            component: AdvancedDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
