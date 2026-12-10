import { ApiDoc } from '@/app/pages/filterservice/doc/api-doc';
import { BuiltInConstraintsDoc } from '@/app/pages/filterservice/doc/builtinconstraints-doc';
import { CustomConstraintsDoc } from '@/app/pages/filterservice/doc/customconstraints-doc';
import { ImportDoc } from '@/app/pages/filterservice/doc/import-doc';
import { TableIntegrationDoc } from '@/app/pages/filterservice/doc/tableintegration-doc';
import { UsageDoc } from '@/app/pages/filterservice/doc/usage-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: ` <app-doc docTitle="FilterService - ngx-prime" header="FilterService" description="FilterService is a helper utility to filter collections against constraints." [docs]="docs"></app-doc>`
})
export class FilterServiceDemo {
    docs = [
        {
            id: 'import',
            label: 'Import',
            component: ImportDoc
        },
        {
            id: 'usage',
            label: 'Usage',
            component: UsageDoc
        },
        {
            id: 'builtinconstraints',
            label: 'Built-in Constraints',
            component: BuiltInConstraintsDoc
        },
        {
            id: 'customconstraints',
            label: 'Custom Constraints',
            component: CustomConstraintsDoc
        },
        {
            id: 'table-integration',
            label: 'Table Integration',
            component: TableIntegrationDoc
        },
        {
            id: 'api',
            label: 'FilterService API',
            component: ApiDoc
        }
    ];
}
