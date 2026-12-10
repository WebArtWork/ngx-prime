import { Component } from '@angular/core';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { AppCode } from '@/app/shared/doc/app.code';
import { AvatarModule } from '@wawjs/ngx-prime/avatar';
import { AvatarGroupModule } from '@wawjs/ngx-prime/avatargroup';

@Component({
    selector: 'app-avatargroup-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCode, AvatarModule, AvatarGroupModule],
    template: `
        <app-docsectiontext>
            <p>Grouping is available by wrapping multiple Avatar components inside an <i>AvatarGroup</i>.</p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <p-avatar-group>
                <p-avatar image="/images/demo/avatar/amyelsner.svg" size="large" shape="circle" />
                <p-avatar image="/images/demo/avatar/asiyajavayant.svg" size="large" shape="circle" />
                <p-avatar image="/images/demo/avatar/onyamalimba.svg" size="large" shape="circle" />
                <p-avatar image="/images/demo/avatar/ionibowcher.svg" size="large" shape="circle" />
                <p-avatar image="/images/demo/avatar/xuxuefeng.svg" size="large" shape="circle" />
                <p-avatar label="+2" shape="circle" size="large" />
            </p-avatar-group>
        </div>
        <app-code></app-code>
    `
})
export class GroupDoc {}
