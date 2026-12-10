import { AppDoc } from '@/app/shared/doc/app.doc';
import { GlobalDoc } from '@/app/pages/guides/doc/passthrough/global-doc';
import { InstanceDoc } from '@/app/pages/guides/doc/passthrough/instance-doc';
import { IntroductionDoc } from '@/app/pages/guides/doc/passthrough/introduction-doc';
import { LifeCycleDoc } from '@/app/pages/guides/doc/passthrough/lifecycle-doc';
import { PcPrefixDoc } from '@/app/pages/guides/doc/passthrough/pcprefix-doc';
import { PTOptionsDoc } from '@/app/pages/guides/doc/passthrough/ptoptions-doc';
import { Component } from '@angular/core';

@Component({
    selector: 'app-passthrough',
    standalone: true,
    imports: [AppDoc],
    template: ` <app-doc docTitle="ngx-prime - Pass Through" header="Pass Through" description="The Pass Through attributes is an API to customize the internal DOM Structure of the components." [docs]="docs" docType="page"></app-doc> `
})
export class PassThroughDemoComponent {
    docs = [
        {
            id: 'introduction',
            label: 'Introduction',
            component: IntroductionDoc
        },
        {
            id: 'pc-prefix',
            label: 'PC Prefix',
            component: PcPrefixDoc
        },
        {
            id: 'instance',
            label: 'Instance',
            component: InstanceDoc
        },
        {
            id: 'life-cycle',
            label: 'Lifecycle',
            component: LifeCycleDoc
        },
        {
            id: 'global',
            label: 'Global',
            component: GlobalDoc
        },
        {
            id: 'ptoptions',
            label: 'PT Options',
            component: PTOptionsDoc
        }
    ];
}
