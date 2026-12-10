import { AppDoc } from '@/app/shared/doc/app.doc';
import { AccessibilityDoc } from '@/app/pages/inputgroup/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/inputgroup/doc/basic-doc';
import { ButtonDoc } from '@/app/pages/inputgroup/doc/button-doc';
import { CheckboxDoc } from '@/app/pages/inputgroup/doc/checkbox-doc';
import { FloatLabelDoc } from '@/app/pages/inputgroup/doc/floatlabel-doc';
import { IftaLabelDoc } from '@/app/pages/inputgroup/doc/iftalabel-doc';
import { ImportDoc } from '@/app/pages/inputgroup/doc/import-doc';
import { MultipleDoc } from '@/app/pages/inputgroup/doc/multiple-doc';
import { PTComponent } from '@/app/pages/inputgroup/doc/pt/PTComponent';
import { Component } from '@angular/core';

@Component({
    template: `<app-doc docTitle="Angular InputGroup Component" header="InputGroup" description="Text, icon, buttons and other content can be grouped next to an input." [docs]="docs" [ptDocs]="ptComponent" themeDocs="inputgroup"></app-doc> `,
    standalone: true,
    imports: [AppDoc]
})
export class InputGroupDemo {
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
            id: 'multiple',
            label: 'Multiple',
            component: MultipleDoc
        },
        {
            id: 'button',
            label: 'Button',
            component: ButtonDoc
        },
        {
            id: 'checkbox',
            label: 'Checkbox & Radio',
            component: CheckboxDoc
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
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
