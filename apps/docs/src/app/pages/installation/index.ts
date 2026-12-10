import { DownloadDoc } from '@/app/pages/installation/doc/download-doc';
import { ExamplesDoc } from '@/app/pages/installation/doc/examples-doc';
import { NextStepsDoc } from '@/app/pages/installation/doc/nextsteps-doc';
import { ProviderDoc } from '@/app/pages/installation/doc/provider-doc';
import { VerifyDoc } from '@/app/pages/installation/doc/verify-doc';

import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: `<app-doc docTitle="Getting Started - ngx-prime" header="Installation" description="Setting up ngx-prime in an Angular CLI project." [docs]="docs" docType="page"></app-doc>`
})
export class InstallationDemo {
    docs = [
        {
            id: 'download',
            label: 'Download',
            component: DownloadDoc
        },
        {
            id: 'provider',
            label: 'Provider',
            component: ProviderDoc
        },
        {
            id: 'verify',
            label: 'Verify',
            component: VerifyDoc
        },
        {
            id: 'examples',
            label: 'Example',
            component: ExamplesDoc
        },
        {
            id: 'nextsteps',
            label: 'Next Steps',
            component: NextStepsDoc
        } /*,
        {
            id: 'videos',
            label: 'Videos',
            component: VideosDoc,
        },*/
    ];
}
