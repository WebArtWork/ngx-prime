import { AccessibilityDoc } from '@/app/pages/avatar/doc/accessibility-doc';
import { GroupDoc } from '@/app/pages/avatar/doc/avatargroup-doc';
import { BadgeDoc } from '@/app/pages/avatar/doc/badge-doc';
import { IconDoc } from '@/app/pages/avatar/doc/icon-doc';
import { ImageDoc } from '@/app/pages/avatar/doc/image-doc';
import { ImportDoc } from '@/app/pages/avatar/doc/import-doc';
import { LabelDoc } from '@/app/pages/avatar/doc/label-doc';
import { ShapeDoc } from '@/app/pages/avatar/doc/shape-doc';
import { SizeDoc } from '@/app/pages/avatar/doc/size-doc';
import { TemplateDoc } from '@/app/pages/avatar/doc/template-doc';
import { PTComponent } from '@/app/pages/avatar/doc/pt/PTComponent';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: ` <app-doc
        docTitle="Angular Avatar Component"
        header="Avatar"
        description="Avatar represents people using icons, labels and images."
        [docs]="docs"
        [apiDocs]="['Avatar', 'AvatarGroup']"
        [ptDocs]="ptComponent"
        [themeDocs]="'Avatar'"
    ></app-doc>`
})
export class AvatarDemo {
    ptComponent = PTComponent;
    docs = [
        {
            id: 'import',
            label: 'Import',
            component: ImportDoc
        },
        {
            id: 'label',
            label: 'Label',
            component: LabelDoc
        },
        {
            id: 'icon',
            label: 'Icon',
            component: IconDoc
        },
        {
            id: 'image',
            label: 'Image',
            component: ImageDoc
        },
        {
            id: 'avatargroup',
            label: 'AvatarGroup',
            component: GroupDoc
        },
        {
            id: 'size',
            label: 'Size',
            component: SizeDoc
        },
        {
            id: 'shape',
            label: 'Shape',
            component: ShapeDoc
        },
        {
            id: 'badge',
            label: 'Badge',
            component: BadgeDoc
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
