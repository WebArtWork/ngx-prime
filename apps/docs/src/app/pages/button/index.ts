import { AccessibilityDoc } from '@/app/pages/button/doc/accessibility-doc';
import { BadgeDoc } from '@/app/pages/button/doc/badge-doc';
import { BasicDoc } from '@/app/pages/button/doc/basic-doc';
import { ButtonGroupDoc } from '@/app/pages/button/doc/buttongroup-doc';
import { DirectiveDoc } from '@/app/pages/button/doc/directive-doc';
import { DisabledDoc } from '@/app/pages/button/doc/disabled-doc';
import { IconsDoc } from '@/app/pages/button/doc/icons-doc';
import { IconOnlyDoc } from '@/app/pages/button/doc/iconsonly-doc';
import { ImportDoc } from '@/app/pages/button/doc/import-doc';
import { LinkDoc } from '@/app/pages/button/doc/link-doc';
import { LoadingDoc } from '@/app/pages/button/doc/loading-doc';
import { OutlinedDoc } from '@/app/pages/button/doc/outlined-doc';
import { RaisedDoc } from '@/app/pages/button/doc/raised-doc';
import { RaisedTextDoc } from '@/app/pages/button/doc/raisedtext-doc';
import { RoundedDoc } from '@/app/pages/button/doc/rounded-doc';
import { SeverityDoc } from '@/app/pages/button/doc/severity-doc';
import { SizesDoc } from '@/app/pages/button/doc/sizes-doc';
import { TemplateDoc } from '@/app/pages/button/doc/template-doc';
import { TextDoc } from '@/app/pages/button/doc/text-doc';
import { AppDoc } from '@/app/shared/doc/app.doc';
import { Component } from '@angular/core';
import { PTComponent } from '@/app/pages/button/doc/pt/PTComponent';
@Component({
    standalone: true,
    imports: [AppDoc],
    template: `
        <app-doc
            docTitle="Angular Button Component"
            header="Button"
            description="Button is an extension to standard button element with icons and theming."
            [docs]="docs"
            [apiDocs]="['Button', 'ButtonDirective']"
            themeDocs="button"
            [ptDocs]="ptComponent"
        ></app-doc>
    `
})
export class ButtonDemo {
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
            id: 'directive',
            label: 'Directive',
            component: DirectiveDoc
        },
        {
            id: 'link',
            label: 'Link',
            component: LinkDoc
        },
        {
            id: 'icons',
            label: 'Icons',
            component: IconsDoc
        },
        {
            id: 'loading',
            label: 'Loading',
            component: LoadingDoc
        },
        {
            id: 'severity',
            label: 'Severity',
            component: SeverityDoc
        },
        {
            id: 'disabled',
            label: 'Disabled',
            component: DisabledDoc
        },
        {
            id: 'raised',
            label: 'Raised',
            component: RaisedDoc
        },
        {
            id: 'rounded',
            label: 'Rounded',
            component: RoundedDoc
        },
        {
            id: 'text',
            label: 'Text',
            component: TextDoc
        },
        {
            id: 'raisedtext',
            label: 'Raised Text',
            component: RaisedTextDoc
        },
        {
            id: 'outlined',
            label: 'Outlined',
            component: OutlinedDoc
        },
        {
            id: 'icononly',
            label: 'Icon Only',
            component: IconOnlyDoc
        },
        {
            id: 'badge',
            label: 'Badge',
            component: BadgeDoc
        },
        {
            id: 'buttongroup',
            label: 'Button Group',
            component: ButtonGroupDoc
        },
        {
            id: 'sizes',
            label: 'Sizes',
            component: SizesDoc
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
