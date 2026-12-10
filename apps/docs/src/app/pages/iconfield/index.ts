import { AccessibilityDoc } from '@/app/pages/iconfield/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/iconfield/doc/basic-doc';
import { FloatLabelDoc } from '@/app/pages/iconfield/doc/floatlabel-doc';
import { IftaLabelDoc } from '@/app/pages/iconfield/doc/iftalabel-doc';
import { ImportDoc } from '@/app/pages/iconfield/doc/import-doc';
import { SizesDoc } from '@/app/pages/iconfield/doc/sizes-doc';
import { TemplateDoc } from '@/app/pages/iconfield/doc/template-doc';
import { PTComponent } from '@/app/pages/iconfield/doc/pt/PTComponent';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    template: ` <app-doc docTitle="Angular IconField Component" header="IconField" description="IconField wraps an input and an icon." [docs]="docs" [ptDocs]="ptComponent" [apiDocs]="['IconField', 'InputIcon']" themeDocs="iconfield"></app-doc>`,
    standalone: true,
    imports: [AppDoc]
})
export class IconFieldDemo {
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
            id: 'template',
            label: 'Template',
            component: TemplateDoc
        },
        {
            id: 'floatlabel',
            label: 'Float Label',
            component: FloatLabelDoc
        },
        {
            id: 'iftalabel',
            label: 'Ifta Label',
            component: IftaLabelDoc
        },
        {
            id: 'sizes',
            label: 'Sizes',
            component: SizesDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
