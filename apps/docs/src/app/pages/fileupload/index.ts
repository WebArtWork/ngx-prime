import { AccessibilityDoc } from '@/app/pages/fileupload/doc/accessibility-doc';
import { AdvancedDoc } from '@/app/pages/fileupload/doc/advanced-doc';
import { AutoDoc } from '@/app/pages/fileupload/doc/auto-doc';
import { BasicDoc } from '@/app/pages/fileupload/doc/basic-doc';
import { ImportDoc } from '@/app/pages/fileupload/doc/import-doc';
import { NativeDoc } from '@/app/pages/fileupload/doc/native-doc';
import { PTComponent } from '@/app/pages/fileupload/doc/pt/PTComponent';
import { TemplateDoc } from '@/app/pages/fileupload/doc/template-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: ` <app-doc
        docTitle="Angular FileUpload Component"
        header="FileUpload"
        description="Use the native file input directive for selection, or the FileUpload component for its advanced upload workflow."
        [docs]="docs"
        [apiDocs]="['FileUpload']"
        [ptDocs]="ptComponent"
        themeDocs="fileupload"
    ></app-doc>`
})
export class FileUploadDemo {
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
            id: 'native',
            label: 'Native Input',
            component: NativeDoc
        },
        {
            id: 'auto',
            label: 'Auto',
            component: AutoDoc
        },
        {
            id: 'advanced',
            label: 'Advanced',
            component: AdvancedDoc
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

    ptComponent = PTComponent;
}
