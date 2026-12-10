import { Component } from '@angular/core';
import { IntroductionDoc } from '@/app/pages/contribution/doc/introduction-doc';
import { HelpNeededDoc } from '@/app/pages/contribution/doc/helpneeded-doc';
import { KeyPointsDoc } from '@/app/pages/contribution/doc/keypoints-doc';
import { CommunicationDoc } from '@/app/pages/contribution/doc/communication-doc';
import { AppDoc } from '@/app/shared/doc/app.doc';

@Component({
    standalone: true,
    imports: [AppDoc],
    template: ` <app-doc docTitle="Contribution - ngx-prime" header="Contribution Guide" description="Welcome to the ngx-prime Contribution Guide and thank you for considering contributing." [docs]="docs"></app-doc> `
})
export class ContributionDemo {
    docs = [
        {
            id: 'introduction',
            label: 'Introduction',
            component: IntroductionDoc
        },
        {
            id: 'helpneeded',
            label: 'Help Needed',
            component: HelpNeededDoc
        },
        {
            id: 'keypoints',
            label: 'Key Points',
            component: KeyPointsDoc
        },
        {
            id: 'communication',
            label: 'Communication',
            component: CommunicationDoc
        }
    ];
}
