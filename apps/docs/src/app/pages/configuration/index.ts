import { CspDoc } from '@/app/pages/configuration/doc/csp-doc';
import { DynamicDoc } from '@/app/pages/configuration/doc/dynamic-doc';
import { FilterModeDoc } from '@/app/pages/configuration/doc/filtermode-doc';
import { InputVariantDoc } from '@/app/pages/configuration/doc/inputvariant-doc';
import { ApiDoc } from '@/app/pages/configuration/doc/locale/apidoc';
import { RepositoryDoc } from '@/app/pages/configuration/doc/locale/repositorydoc';
import { RuntimeDoc } from '@/app/pages/configuration/doc/locale/runtimedoc';
import { TranslationDoc } from '@/app/pages/configuration/doc/locale/translationdoc';
import { ProviderDoc } from '@/app/pages/configuration/doc/provider-doc';
import { RippleDoc } from '@/app/pages/configuration/doc/ripple-doc';
import { OverlayAppendToDoc } from '@/app/pages/configuration/doc/overlayappendto-doc';
import { ThemeDoc } from '@/app/pages/configuration/doc/theme-doc';
import { ZIndexDoc } from '@/app/pages/configuration/doc/zindex-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    selector: 'app-configuration',
    standalone: true,
    imports: [AppDoc],
    template: `<app-doc docTitle="Configuration - ngx-prime" header="Configuration" description="Application wide configuration for ngx-prime." [docs]="docs" docType="page"></app-doc>`
})
export class ConfigurationDemo {
    docs = [
        {
            id: 'provider',
            label: 'Provider',
            component: ProviderDoc
        },
        {
            id: 'dynamic',
            label: 'Dynamic',
            component: DynamicDoc
        },
        {
            id: 'theme',
            label: 'Theme',
            component: ThemeDoc
        },
        {
            id: 'ripple',
            label: 'Ripple',
            component: RippleDoc
        },
        {
            id: 'inputvariant',
            label: 'InputVariant',
            component: InputVariantDoc
        },
        {
            id: 'overlayappendto',
            label: 'OverlayAppendTo',
            component: OverlayAppendToDoc
        },
        {
            id: 'zIndex',
            label: 'ZIndex',
            component: ZIndexDoc
        },
        {
            id: 'csp',
            label: 'CSP',
            children: [
                {
                    id: 'csp-nonce',
                    label: 'Nonce',
                    component: CspDoc
                }
            ]
        },
        {
            id: 'filter-mode',
            label: 'Filter Mode',
            component: FilterModeDoc
        },
        {
            id: 'locale',
            label: 'Locale',
            children: [
                {
                    id: 'translation',
                    label: 'Translation',
                    component: TranslationDoc
                },
                {
                    id: 'Runtime',
                    label: 'Runtime',
                    component: RuntimeDoc
                },
                {
                    id: 'repository',
                    label: 'Repository',
                    component: RepositoryDoc
                },
                {
                    id: 'api',
                    label: 'API',
                    component: ApiDoc
                }
            ]
        }
    ];
}
