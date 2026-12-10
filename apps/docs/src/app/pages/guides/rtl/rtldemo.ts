import { ConfigurationDoc } from '@/app/pages/guides/doc/rtl/configuration-doc';
import { LimitationsDoc } from '@/app/pages/guides/doc/rtl/limitations-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    selector: 'app-rtl-demo',
    standalone: true,
    imports: [AppDoc],
    template: `<app-doc title="RTL Support" header="RTL Support" description="Right-to-left direction support of ngx-prime." [docs]="docs" docType="page"></app-doc>`
})
export class RTLDemoComponent {
    docs = [
        {
            id: 'configuration',
            label: 'Configuration',
            component: ConfigurationDoc
        },
        {
            id: 'limitations',
            label: 'Limitations',
            component: LimitationsDoc
        }
    ];
}
