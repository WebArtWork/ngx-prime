import { AnimationsDoc } from '@/app/pages/tailwind/doc/animations-doc';
import { ColorPaletteDoc } from '@/app/pages/tailwind/doc/colorpalette-doc';
import { ExtensionsDoc } from '@/app/pages/tailwind/doc/extensions-doc';
import { FormDoc } from '@/app/pages/tailwind/doc/form-doc';
import { HeadlessDoc } from '@/app/pages/tailwind/doc/headless-doc';
import { OverrideDoc } from '@/app/pages/tailwind/doc/override-doc';
import { OverviewDoc } from '@/app/pages/tailwind/doc/overview-doc';
import { PluginDoc } from '@/app/pages/tailwind/doc/plugin-doc';
import { Component } from '@angular/core';
import { DarkModeDoc } from '@/app/pages/tailwind/doc/darkmode-doc';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    template: `<app-doc docTitle="Tailwind CSS - ngx-prime" header="Tailwind CSS" description="Integration between ngx-prime and Tailwind CSS." [docs]="docs" docType="page"></app-doc>`,
    standalone: true,
    imports: [AppDoc]
})
export class TailwindDemo {
    docs = [
        {
            id: 'overview',
            label: 'Overview',
            component: OverviewDoc
        },
        {
            id: 'plugin',
            label: 'Plugin',
            component: PluginDoc
        },
        {
            id: 'extensions',
            label: 'Extensions',
            component: ExtensionsDoc
        },
        {
            id: 'darkmode',
            label: 'Dark Mode',
            component: DarkModeDoc
        },
        {
            id: 'override',
            label: 'Override',
            component: OverrideDoc
        },
        {
            id: 'samples',
            label: 'Samples',
            description: 'Example uses cases with ngx-prime and Tailwind CSS.',
            children: [
                {
                    id: 'color-palette',
                    label: 'Color Palette',
                    component: ColorPaletteDoc
                },
                {
                    id: 'form',
                    label: 'Form',
                    component: FormDoc
                },
                {
                    id: 'headless',
                    label: 'Headless',
                    component: HeadlessDoc
                },
                {
                    id: 'animations',
                    label: 'Animations',
                    component: AnimationsDoc
                }
            ]
        }
    ];
}
