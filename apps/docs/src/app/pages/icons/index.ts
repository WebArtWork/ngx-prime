import { BasicDoc } from '@/app/pages/icons/doc/basic-doc';
import { ColorDoc } from '@/app/pages/icons/doc/color-doc';
import { ConstantsDoc } from '@/app/pages/icons/doc/constants-doc';
import { DownloadDoc } from '@/app/pages/icons/doc/download-doc';
import { FigmaDoc } from '@/app/pages/icons/doc/figma-doc';
import { ImportDoc } from '@/app/pages/icons/doc/import-doc';
import { ListDoc } from '@/app/pages/icons/doc/list-doc';
import { SizeDoc } from '@/app/pages/icons/doc/size-doc';
import { SpinDoc } from '@/app/pages/icons/doc/spin-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: `
        <app-doc
            title="Angular Icon Library - ngx-prime"
            header="Icons"
            description="PrimeIcons is the default icon library of ngx-prime with over 250 open source icons. PrimeIcons library is optional as ngx-prime components can use any icon with templating."
            [docs]="docs"
            docType="page"
        ></app-doc>
    `,
    styleUrls: ['./iconsdemo.component.scss']
})
export class IconsDemo {
    docs = [
        {
            id: 'download',
            label: 'Download',
            component: DownloadDoc
        },
        {
            id: 'import',
            label: 'Import',
            component: ImportDoc
        },
        {
            id: 'figma',
            label: 'Figma',
            component: FigmaDoc
        },
        {
            id: 'basic',
            label: 'Basic',
            component: BasicDoc
        },
        {
            id: 'size',
            label: 'Size',
            component: SizeDoc
        },
        {
            id: 'color',
            label: 'Color',
            component: ColorDoc
        },
        {
            id: 'spin',
            label: 'Spin',
            component: SpinDoc
        },
        {
            id: 'constants',
            label: 'Constants',
            component: ConstantsDoc
        },
        {
            id: 'list',
            label: 'List',
            component: ListDoc
        }
    ];
}
